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
    <div className="absolute h-full w-80 flex flex-row-reverse">
      <RouteTab showList={showList} setShowList={setShowList} />
      <div className={`absolute bg-black/10 h-full w-full backdrop-blur-lg duration-500 z-10
        ${showList ? 'translate-x-0' : '-translate-x-80'}`}
        >
          <h1 className="absolute text-[30px] text-gray-800 left-1/2 -translate-x-1/2 font-serif">PATHFINDER</h1>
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
    <div className={`absolute flex bg-black/10 rounded-br-[15px] rounded-tr-[15px] backdrop-blur-lg
      h-full w-10 -right-10 [writing-mode:vertical-rl] items-center justify-center select-none
      text-[20px] hover:bg-white/20 z-1 duration-500 border-r-3 border-l border-black/20 cursor-pointer
      ${showList ? 'translate-x-0' : '-translate-x-80'}`}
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