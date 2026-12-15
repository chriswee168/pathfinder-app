import { Circle, X } from "lucide-react";
import { useState, type Dispatch, type SetStateAction } from "react";

type ModalFormType = {
  srcLat: number,
  srcLong: number,
  dstLat: number,
  dstLong: number,
  red: number,
  green: number,
  blue: number
}

/**
 * Modal window to add a new route entry or configure an existing one.
 */
export function RouteModal({modalMsg}: {modalMsg: string})
{
  const [showModal, setShowModal] = useState<boolean>(true);

  return (
    <>
      {
      showModal &&
        <div className="absolute w-screen h-screen bg-black/50 z-20">
          <div className="absolute w-117 h-87 top-1/2 left-1/2 -translate-1/2 bg-white rounded-[15px]">
            <div className="flex flex-row-reverse">
              <X className="absolute w-10 h-10 text-gray-800 hover:text-red-500 rounded-tr-[15px] 
              rounded-bl-[15px] cursor-pointer" strokeLinecap="butt" strokeLinejoin="miter" 
              onClick={() => setShowModal(!showModal)} />
            </div>
            <div className="flex flex-col pl-3 mb-2">
              <h1 className="text-3xl text-gray-800 pt-2">{modalMsg}</h1>
            </div>
            <div className="flex flex-col items-center gap-2">
              <ModalForm setModalShow={setShowModal} states={{
                srcLat: -31.23, srcLong: 115.23, dstLat: -31.33, dstLong: 115.2,
                red: 0, blue: 0, green: 0
              }} />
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
function ModalForm(
  {setModalShow, states}: {setModalShow:Dispatch<SetStateAction<boolean>>, states: ModalFormType}
)
{
  return (
    <form className="w-110" onSubmit={(event) => {
      event.preventDefault();
      const formData = new FormData(event.currentTarget);
      const data = Object.fromEntries(formData.entries())

      setModalShow(false);
    }}>
      <table className="text-left w-full table-fixed">
        <colgroup>
          <col className="w-30" />
        </colgroup>
        <tbody>
          <tr>
            <th className="font-normal">Start Latitude</th>
            <td className="h-12 p-1"><ModalFormInput name="srcLat" geoValue={states.srcLat}/></td>
            <td><span className="text-2xl">&deg;</span></td>
          </tr>
          <tr>
            <th className="font-normal">Start Longitude</th>
            <td className="h-12 p-1"><ModalFormInput name="srcLong" geoValue={states.srcLong}/></td>
            <td><span className="text-2xl">&deg;</span></td>
          </tr>
          <tr>
            <th className="font-normal">Stop Latitude</th>
            <td className="h-12 p-1"><ModalFormInput name="dstLat" geoValue={states.dstLat}/></td>
            <td><span className="text-2xl">&deg;</span></td>
          </tr>
          <tr>
            <th className="font-normal">Stop Longitude</th>
            <td className="h-12 p-1"><ModalFormInput name="dstLong" geoValue={states.dstLong}/></td>
            <td><span className="text-2xl">&deg;</span></td>
          </tr>
        </tbody>
      </table>
      <div className="flex flex-row gap-7 mt-1 items-center">
        <h1 className="">Route Colour</h1>
        <div className="flex items-center gap-2">
          <Circle className="h-10 w-10" fill="rgb(0, 0, 0)" color="transparent" />
          <ModalFormInput name="Red" geoValue={states.red} width="w-12"/>
          <ModalFormInput name="Green" geoValue={states.green} width="w-12"/>
          <ModalFormInput name="Blue" geoValue={states.blue} width="w-12"/>
        </div>
      </div>
      <div className="flex flex-row-reverse">
        <button className="rounded-4xl bg-gray-800 text-white hover:bg-black 
        cursor-pointer w-25 h-12 text-2xl pb-1" type="submit">Apply</button>
      </div>
    </form>
  )
}

/**
 * Custom component for modal table inputs.
 */
function ModalFormInput(
  {geoValue, name, width = "w-full"}: {geoValue: number, name: string, width?: string}
)
{
  return (
    <input type="number" name={name} defaultValue={geoValue}
    className={`[appearance:textfield] 
    [&::-webkit-outer-spin-button]:appearance-none 
    [&::-webkit-inner-spin-button]:appearance-none
    h-full ${width} p-2 rounded-[15px] bg-gray-50
    focus:outline-none focus:bg-gray-100`}
    onWheel={(e) => e.currentTarget.blur()} />
  )
}