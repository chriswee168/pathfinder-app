import { X } from "lucide-react";
import { useState } from "react";

/**
 * Modal window to add a new route entry or configure an existing one.
 */
export function RouteModal({modalMsg}: {modalMsg: string})
{
  const [showModal, setShowModal] = useState(true);

  return (
    <>
      {
      showModal &&
        <div className="absolute w-screen h-screen bg-black/50 z-20">
          <div className="absolute w-120 h-70 top-1/2 left-1/2 -translate-1/2 bg-white rounded-[15px]">
            <div className="flex flex-row-reverse">
              <X className="absolute w-10 h-10 text-gray-800 hover:text-red-500 rounded-tr-[15px] 
              rounded-bl-[15px] cursor-pointer" strokeLinecap="butt" strokeLinejoin="miter" 
              onClick={() => setShowModal(!showModal)} />
            </div>
            <div className="flex flex-row">
              <h1 className="absolute text-3xl pl-1.5 text-gray-800">{modalMsg}</h1>
            </div>
            
          </div>
        </div>
      }
    </>
  )
}