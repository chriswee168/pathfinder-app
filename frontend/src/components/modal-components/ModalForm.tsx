import { ArrowRight } from "lucide-react";
import { useState, type Dispatch, type SetStateAction } from "react";
import { apiCalcRoute } from "../../api/apiCalcRoute";
import { addNoteHelper, addPathfindNote } from "../../utils/addNotes";
import { convertMetresStr } from "../../utils/convertMetresStr";
import { convertSecsStr } from "../../utils/convertSecsStr";
import { createStrFormData } from "../../utils/createStrFormData";
import { HttpError } from "../../utils/errorClasses";
import { useNoteStore } from "../../utils/NotificationsStore";
import { useRouteCollectStore } from "../../utils/RouteCollectStore";
import { ErrorIcon } from "../notes-components/NotesIcons";
import type { SrcDstCoords } from "../RouteModal";
import type { RouteSegmentDetails } from "../RouteSegment";
import { ModalNumberInput, ModalStringInput } from "./ModalInputs";

type ModalFormType = {
  /** Source and destination GeoCoords. */
  srcDstCoords: SrcDstCoords;
  /** Control whether modal is shown or not. */
  showModalSetter: Dispatch<SetStateAction<boolean>>;
  /** Function to call when user closes modal. */
  handleClose: () => void;
}

/**
 * Displays editable latitude and longtitude coordinates for route source
 * and destination.
 */
export function ModalForm(params: ModalFormType)
{
  const addRouteDataEntry = useRouteCollectStore(state => state.addRouteDataEntry);
  
  // Required to manage pathfinding notification.
  const startCountdown = useNoteStore(state => state.startCountdown);
  const updateNoteStatus = useNoteStore(state => state.updateNoteStatus);
  const deleteNote = useNoteStore(state => state.deleteNote);
  const pathfindNoteName: string = "pathfindNote";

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
      formDataStr["title"],
      {
        title: formDataStr["title"],
        srcName: formDataStr["srcName"],
        dstName: formDataStr["dstName"],
        colourHex: formDataStr["colourHex"], 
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
      // Add pathfinding note to indicate pathfinding has started.
      // Default status is pending.
      addPathfindNote(pathfindNoteName);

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
        if (!response.ok) throw new HttpError(response.status, response.statusText);
        return response.json();
      })
      .then((routeSegments: RouteSegmentDetails[]) => {
        if (routeSegments == null)
        {
          // Set pathfinding completed status.
          updateNoteStatus(pathfindNoteName, 2);
        }
        else
        {
          // Get total distance and travel time of route.
          let totalDistM: number = 0, totalSecs: number = 0;
          for (const segment of routeSegments)
          {
            totalDistM += segment.length_m;
            totalSecs += segment.travel_time_s;
          }
          const totalTimeStr = convertSecsStr(totalSecs);
          const totalDistStr = convertMetresStr(totalDistM);

          // Add new route, close modal and remove original source and destination markers.
          addNewRoute(formDataStr, totalTimeStr, totalDistStr, routeSegments);
          params.showModalSetter(false);
          params.handleClose(); // Clear user selected source and destination markers.
          
          // Set pathfinding completed status.
          updateNoteStatus(pathfindNoteName, 1);
        }

        // Close the notification.
        startCountdown(pathfindNoteName);
      })
      .catch(error => {
        console.error(error)

        // If backend API connection fails.
        if (error instanceof TypeError)
        {
          // Set pathfinding error status.
          updateNoteStatus(pathfindNoteName, 3);
          startCountdown(pathfindNoteName);
        }
        // If received HTTP code other than 200 OK.
        else if (error instanceof HttpError)
        {
          deleteNote(pathfindNoteName);
          addNoteHelper("httpError", `Received HTTP code ${error.errorCode}: ${error.message}`, <ErrorIcon/>);
          startCountdown("httpError");
        }
      });
    }
  }

  return (
    <form className="w-114 mt-1" onSubmit={handleSubmit}>
      <table className="text-left w-full table-fixed">
        <colgroup>
          <col className="w-35" />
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
            <th className="font-normal text-gray-700">Route Colour</th>
            <td className="h-12 p-1">
              <div className="flex gap-2 ">
                <input name="colourHex" type="color" className="colour-picker-style" />
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <div className="flex flex-row-reverse">
        <button className="rounded-4xl bg-gray-700 text-white hover:bg-black 
        cursor-pointer w-35 h-12 text-2xl" type="submit">Get Route</button>
      </div>
    </form>
  )
}