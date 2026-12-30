import { X } from "lucide-react";
import { type Dispatch, type SetStateAction } from "react";
import type { GeoCoord } from "./MapBox";
import { ModalForm } from "./modal-components/ModalForm";

export type SrcDstCoords = {
  src: GeoCoord;
  dst: GeoCoord;
}

type RouteModalType = {
  /** Title of modal. */
  modalMsg: string;
  showModal: boolean;
  setShowModal: Dispatch<SetStateAction<boolean>>;
  handleClose: () => void;
  /** Source and destination GeoCoords. */
  srcDstCoords: SrcDstCoords;
}

/**
 * Modal window to add a new route entry or configure an existing one.
 */
export function RouteModal(params: RouteModalType)
{
  return (
    <>
      {
      params.showModal &&
        <div className="absolute w-screen h-screen bg-black/50 z-20">
          <div className="absolute w-120 h-112 top-1/2 left-1/2 -translate-1/2 bg-white rounded-[15px]">
            <div className="flex flex-row-reverse">
              <X className="absolute w-10 h-10 m-1 text-gray-700 hover:text-red-500 rounded-tr-[15px] 
              rounded-bl-[15px] cursor-pointer" strokeLinecap="butt" strokeLinejoin="miter" strokeWidth={1}
              onClick={() => {
                params.setShowModal(!params.showModal);
                params.handleClose();
              }} />
            </div>
            <div className="flex flex-col pl-3 mb-2">
              <h1 className="text-3xl font-bold text-gray-700 pt-2">{params.modalMsg}</h1>
            </div>
            
            <div className="flex flex-col items-center">
              <ModalForm
                showModalSetter={params.setShowModal}
                srcDstCoords={params.srcDstCoords}
                handleClose={params.handleClose}
               />
            </div>
          </div>
        </div>
      }
    </>
  )
}