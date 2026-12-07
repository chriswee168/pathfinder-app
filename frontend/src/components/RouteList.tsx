import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, type Dispatch, type SetStateAction } from "react";

/**
 * Main component for storing and displaying list of routes for user.
 */
export function RouteList()
{
  const [showList, setShowList] = useState<boolean>(false);

  return (
    <div className={`absolute bg-white/10 rounded-br-[15px] rounded-tr-[15px] 
      h-full w-80 z-1 border-gray-300/80 duration-500 backdrop-blur-xs flex flex-row-reverse
      ${showList ? 'translate-x-0' : '-translate-x-70'}`}
      >
        <h1 className="absolute text-[30px] text-gray-800 left-10 font-serif">PATHFINDER</h1>
        <RouteTab showList={showList} setShowList={setShowList} />
    </div>
  )
}

/**
 * Tab to expand and hide list of routes.
 */
function RouteTab({showList, setShowList} : {showList: boolean, setShowList: Dispatch<SetStateAction<boolean>>})
{
  return (
    <div className="absolute flex bg-white/80 rounded-br-[15px] rounded-tr-[15px] 
      h-full w-10 [writing-mode:vertical-rl] items-center justify-center select-none
      text-[20px] hover:bg-gray-100/80"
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