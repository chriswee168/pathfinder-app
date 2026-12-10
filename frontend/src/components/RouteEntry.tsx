import { ArrowDown, ArrowRight, Circle } from "lucide-react";
import { useEffect, useState } from "react";
import { PathEntry } from "./PathEntry";

/**
 * Entry for storing all route details.
 */
export function RouteEntry()
{
  const [expand, setExpand] = useState<boolean>(true);
  const [pathEntries, setPathEntries] = useState<React.JSX.Element[]>([]);

  useEffect(
      () => {
        let newPathEntries: React.JSX.Element[] = [];
        
        for (let i = 0; i < 5 * 2; i += 2)
        {
          newPathEntries.push(<PathEntry key={i}/>);
          if (i < 5 * 2 - 2)
          {
            newPathEntries.push(<ArrowDown key={i + 1} strokeLinecap="butt" strokeLinejoin="miter"/>)
          }
        }
        setPathEntries(newPathEntries);
      }, []
    );

  return (
    <div className={`relative shrink-0 w-70 bg-white
    duration-500 rounded-[15px] p-2 select-none overflow-hidden
    ${expand ? "h-fill" : "h-10"} `}>
      <div className="flex flex-row ring-2 ring-white hover:ring-gray-300
      rounded-[15px] duration-500 cursor-pointer" onClick={() => setExpand(!expand)}>
        <Circle fill="red" color="transparent" />
        <p className="pl-1.5 pr-1">Source</p>
        <ArrowRight strokeLinecap="butt" strokeLinejoin="miter"/>
        <p className="pl-1">Destination</p>
      </div>
      <div className="flex flex-col gap-1 mt-3">
        {pathEntries}
      </div>

    </div>
  )
}