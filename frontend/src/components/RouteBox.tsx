import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, type Dispatch, type SetStateAction } from "react";
import { RouteList } from "./RouteList";

type ShowListState = {
  showList: boolean;
  setShowList: Dispatch<SetStateAction<boolean>>;
}

/**
 * Main component for storing all route related components.
 */
export function RouteBox()
{
  const [showList, setShowList] = useState<boolean>(false);

  return (
    <div className={`absolute h-full w-90 flex flex-row-reverse bg-white/10 backdrop-blur-lg z-10 
    rounded-br-[15px] rounded-tr-[15px] duration-500 shadow-2xl ${showList ? 'translate-x-0' : '-translate-x-80'}`}>
      <RouteTab showList={showList} setShowList={setShowList} />
      <div className="h-full w-80 duration-500 flex justify-center">
        <h1 className="absolute text-[30px] text-gray-800 font-serif">PATHFINDER</h1>
        <RouteList />
      </div>
    </div>
  )
}

/**
 * Tab to expand and hide list of routes.
 */
function RouteTab({showList, setShowList}: ShowListState)
{
  return (
    <div className={`flex rounded-br-[15px] rounded-tr-[15px]
      h-full w-10 [writing-mode:vertical-rl] items-center justify-center select-none
      text-[20px] hover:bg-black/10 z-1 duration-500 border-r-3 border-black/10 cursor-pointer
      `}
      onClick={() => setShowList(!showList)}>
        <RouteTabIcon showList={showList} />
    </div>
  )
}
/**
 * Manage route list tab icon.
 */
function RouteTabIcon({showList} : {showList: boolean})
{
  const arrowStyling: string = "absolute h-15 w-15 text-gray-800";
  return (
    <>
      {showList ? 
        <ChevronLeft className={arrowStyling} strokeLinecap="butt" strokeLinejoin="miter"/> : 
        <ChevronRight className={arrowStyling} strokeLinecap="butt" strokeLinejoin="miter"/>
      }
    </>
  )
}