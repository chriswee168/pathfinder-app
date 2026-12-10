import { ArrowRight, Circle } from "lucide-react";
import { useState } from "react";

export type RouteEntryType = React.JSX.Element;

/**
 * Entry for storing all route details.
 */
export function RouteEntry()
{
  const [expand, setExpand] = useState<boolean>(true);

  return (
    <div className={`relative shrink-0 w-70 bg-white hover:bg-gray-100 
    duration-500 rounded-[15px] p-2 select-none
    ${expand ? "h-100" : "h-10"} `}
    onClick={() => setExpand(!expand)}>
      <div className="flex flex-row">
        <Circle fill="red" color="transparent" />
        <p className="pl-2 pr-1">Source</p>
        <ArrowRight strokeLinecap="butt" strokeLinejoin="miter"/>
        <p className="pl-1">Destination</p>
      </div>
    </div>
  )
}