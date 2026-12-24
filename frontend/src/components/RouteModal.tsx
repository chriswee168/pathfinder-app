import { ArrowRight, Circle, X } from "lucide-react";
import { useState, type ChangeEvent, type Dispatch, type SetStateAction } from "react";
import { apiCalcRoute } from "../api/apiCalcRoute";
import { convertMetresStr } from "../utils/convertMetresStr";
import { convertSecsStr } from "../utils/convertSecsStr";
import { createStrFormData } from "../utils/createStrFormData";
import { useRouteCollectStore } from "../utils/RouteCollectStore";
import type { GeoCoord } from "./MapBox";
import type { RouteSegmentDetails } from "./RouteSegment";

export type SrcDstCoords = {
  src: GeoCoord;
  dst: GeoCoord;
}

type RouteModalType = {
  modalMsg: string;
  showModal: boolean;
  setShowModal: Dispatch<SetStateAction<boolean>>;
  handleClose: () => void;
  srcDstCoords: SrcDstCoords;
}

type ModalFormType = {
  srcDstCoords: SrcDstCoords;
  red: number;
  green: number;
  blue: number;
  showModalSetter: Dispatch<SetStateAction<boolean>>;
  redSetter: Dispatch<SetStateAction<number>>;
  greenSetter: Dispatch<SetStateAction<number>>;
  blueSetter: Dispatch<SetStateAction<number>>;
  handleClose: () => void;
}

type ModalNumberInputType = {
  numValue: number;
  name: string;
  width?: string;
  onChangeFn?: (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) => void;
  /** Contains lowest and highest possible number values inclusive. [low, highest] */
  numRange: [number, number];
}

type ModalStringInputType = {
  valid: boolean;
  setValid: Dispatch<SetStateAction<boolean>>;
  name: string;
  placeholder: string;
}

/**
 * Modal window to add a new route entry or configure an existing one.
 */
export function RouteModal(params: RouteModalType)
{
  // Used for displaying user selected colour.
  const [red, setRed] = useState<number>(0);
  const [green, setGreen] = useState<number>(0);
  const [blue, setBlue] = useState<number>(0);
  return (
    <>
      {
      params.showModal &&
        <div className="absolute w-screen h-screen bg-black/50 z-20">
          <div className="absolute w-120 h-112 top-1/2 left-1/2 -translate-1/2 bg-white rounded-[15px]">
            <div className="flex flex-row-reverse">
              <X className="absolute w-10 h-10 m-1 text-gray-700 hover:text-red-500 rounded-tr-[15px] 
              rounded-bl-[15px] cursor-pointer" strokeLinecap="butt" strokeLinejoin="miter" 
              onClick={() => {
                params.setShowModal(!params.showModal);
                params.handleClose();
                setRed(0);
                setGreen(0);
                setBlue(0);
              }} />
            </div>
            <div className="flex flex-col pl-3 mb-2">
              <h1 className="text-3xl font-bold text-gray-700 pt-2">{params.modalMsg}</h1>
            </div>
            
            <div className="flex flex-col items-center">
              <ModalForm 
                showModalSetter={params.setShowModal}
                srcDstCoords={params.srcDstCoords}
                red={red} green={green} blue={blue} 
                redSetter={setRed} greenSetter={setGreen} blueSetter={setBlue}
                handleClose={params.handleClose}
               />
            </div>
          </div>
        </div>
      }
    </>
  )
}

/**
 * Displays editable latitude and longtitude coordinates for route source
 * and destination.
 */
function ModalForm(params: ModalFormType)
{
  const addRouteDataEntry = useRouteCollectStore(state => state.addRouteDataEntry);

  const [titleValid, setTitleValid] = useState<boolean>(true);
  const [srcValid, setSrcValid] = useState<boolean>(true);
  const [dstValid, setDstValid] = useState<boolean>(true);

  const strInputNames = ["title", "srcName", "dstName"];
  const strInputSetters = [setTitleValid, setSrcValid, setDstValid];

  // Change state of string inputs that are empty.
  const checkStrValidity = (formDataStr: Record<string, string>) => {
    let allValid: boolean = true;
    
    for (let i = 0; i < 3; i++)
    {
      if (formDataStr[strInputNames[i]] === "")
      {
        strInputSetters[i](false);
        allValid = false;
      }
    }

    return allValid;
  }

  // Add new route entry to route collection.
  const addNewRoute = (
    formDataStr: Record<string, string>, 
    totalTimeStr: string,
    totalDistStr: string,
    routeSegmentDetails: RouteSegmentDetails[]) => 
  {
    // Add route data entry.
    addRouteDataEntry(
      `${formDataStr["srcName"]}_${formDataStr["dstName"]}`,
      {
        title: formDataStr["title"],
        srcName: formDataStr["srcName"],
        dstName: formDataStr["dstName"],
        red: formDataStr["red"], 
        green: formDataStr["green"], 
        blue: formDataStr["blue"],
        totalDistStr,
        totalTimeStr,
        routeSegmentDetails
      }
    );
  }

  // Main handler for form onSubmit.
  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) =>
  {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    // Convert all form data values to string.
    let formDataStr: Record<string, string> = createStrFormData(formData);

    // Ensure all string inputs from form is valid (not empty/not filled out).
    const strInputsValid = checkStrValidity(formDataStr);

    if (strInputsValid)
    {
      // Send HTTP POST request to perform A* search and return route segments.
      apiCalcRoute(
        {
          lat: Number(formDataStr["srcLat"]), 
          long: Number(formDataStr["srcLong"]),
        },
        {
          lat: Number(formDataStr["dstLat"]), 
          long: Number(formDataStr["dstLong"]),
        }
      )
      .then(response => {
        if (!response.ok) throw new Error(`Error: ${response.status} ${response.statusText}`);
        return response.json();
      })
      .then((routeSegments: RouteSegmentDetails[]) => {
        let totalDistM: number = 0, totalSecs: number = 0;
        for (const segment of routeSegments)
        {
          totalDistM += segment.length_m;
          totalSecs += segment.travel_time_s;
        }

        const totalTimeStr = convertSecsStr(totalSecs);
        const totalDistStr = convertMetresStr(totalDistM);
        console.log(totalTimeStr, totalDistStr);
        addNewRoute(formDataStr, totalTimeStr, totalDistStr, routeSegments);
        params.showModalSetter(false);
        params.handleClose(); // Clear user selected source and destination markers.

        // Reset RGB values.
        params.redSetter(0);
        params.greenSetter(0);
        params.blueSetter(0);
      })
      .catch(error => console.error(error));
    }
  }

  return (
    <form className="w-114 mt-1" onSubmit={handleSubmit}>
      <table className="text-left w-full table-fixed">
        <colgroup>
          <col className="w-31" />
          <col className="w-55" />
        </colgroup>
        <tbody>
          <tr>
            <td>
              <div className="flex flex-row w-114 h-10 mb-2">
                <ModalStringInput name="title" placeholder="Route Name" 
                valid={titleValid} setValid={setTitleValid} />
              </div>
            </td>
          </tr>
          <tr>
            <td>
              <div className="flex flex-row w-114 h-10 items-center mb-1">
                <ModalStringInput name="srcName" placeholder="Source Name"
                valid={srcValid} setValid={setSrcValid} />
                <ArrowRight className="text-gray-700 w-20 h-20" strokeLinecap="butt" strokeLinejoin="miter" />
                <ModalStringInput name="dstName" placeholder="Destination Name"
                valid={dstValid} setValid={setDstValid}/>
              </div>
            </td>
          </tr>
          <tr>
            <th className="font-normal text-gray-700">Source Lat</th>
            <td className="h-12 p-1">
              <ModalNumberInput name="srcLat" numValue={params.srcDstCoords.src.lat} 
              numRange={[-90, 90]}/>
            </td>
            <td><span className="text-2xl text-gray-700">&deg;</span></td>
          </tr>
          <tr>
            <th className="font-normal text-gray-700">Source Long</th>
            <td className="h-12 p-1">
              <ModalNumberInput name="srcLong" numValue={params.srcDstCoords.src.long} 
              numRange={[-180, 180]}/>
            </td>
            <td><span className="text-2xl text-gray-700">&deg;</span></td>
          </tr>
          <tr>
            <th className="font-normal text-gray-700">Destination Lat</th>
            <td className="h-12 p-1">
              <ModalNumberInput name="dstLat" numValue={params.srcDstCoords.dst.lat} 
              numRange={[-90, 90]}/>
            </td>
            <td><span className="text-2xl text-gray-700">&deg;</span></td>
          </tr>
          <tr>
            <th className="font-normal text-gray-700">Destination Long</th>
            <td className="h-12 p-1">
              <ModalNumberInput name="dstLong" numValue={params.srcDstCoords.dst.long} 
              numRange={[-180, 180]}/>
            </td>
            <td><span className="text-2xl text-gray-700">&deg;</span></td>
          </tr>
          <tr>
            <th className="font-normal text-gray-700">Route RGB</th>
            <td className="h-12 p-1">
              <div className="flex gap-2 ">
                <Circle className="h-10 w-10" fill={`rgb(${params.red},${params.green},${params.blue})`} color="transparent" /> 
                <ModalNumberInput name="red" numValue={params.red} numRange={[0, 255]}
                onChangeFn={e => params.redSetter(Number(e.currentTarget.value))} width="w-12"/>
                <ModalNumberInput name="green" numValue={params.green} numRange={[0, 255]}
                onChangeFn={e => params.greenSetter(Number(e.currentTarget.value))} width="w-12"/>
                <ModalNumberInput name="blue" numValue={params.blue} numRange={[0, 255]}
                onChangeFn={e => params.blueSetter(Number(e.currentTarget.value))} width="w-12"/>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <div className="flex flex-row-reverse">
        <button className="rounded-4xl bg-gray-700 text-white hover:bg-black 
        cursor-pointer w-25 h-12 text-2xl pb-1" type="submit">Apply</button>
      </div>
    </form>
  )
}

/**
 * Custom component for numerical inputs (RGB inputs and geo coordinates).
 */
function ModalNumberInput(
  params: ModalNumberInputType
)
{
  return (
    <input type="number" name={params.name} defaultValue={params.numValue}
    className={`[appearance:textfield] 
    [&::-webkit-outer-spin-button]:appearance-none 
    [&::-webkit-inner-spin-button]:appearance-none
    h-full ${params.width === undefined ? "w-full" : params.width} text-gray-700 
    p-2 rounded-[15px] bg-gray-50 focus:outline-gray-200 focus:bg-gray-100`}
    step="any" onWheel={e => e.currentTarget.blur()} 
    onChange={params.onChangeFn}
    onBlur={e => {
      const numValue: number = Number(e.currentTarget.value);
      // Set value to zero if user didn't give a numerical input.
      if (e.currentTarget.value == "")
      {
        e.currentTarget.value = "0";
      }
      // Ensure user input value is between low and high range inclusively.
      else if (numValue < params.numRange[0])
      {
        e.currentTarget.value = String(params.numRange[0]);
      }
      else if (numValue > params.numRange[1])
      {
        e.currentTarget.value = String(params.numRange[1]);
      }
    }}
    />
  )
}

/**
 * Custom component for source and destination inputs in modal.
 */
function ModalStringInput(params: ModalStringInputType)
{
  return (
    <input name={params.name} type="string" 
      placeholder={params.valid ? params.placeholder : params.placeholder + " Required"}
      className={`flex w-full h-full rounded-[15px] pl-2 pr-2 text-gray-700 placeholder:text-black/30
      ${params.valid ? "bg-gray-50" : "bg-red-200"} 
      ${params.valid ? "focus:bg-gray-100" : "focus:bg-red-300"} 
      ${params.valid ? "focus:outline-gray-200" : "focus:outline-red-400"}`}
      onChange={() => params.setValid(true)}/>
  )
}