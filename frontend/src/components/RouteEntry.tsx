import { ArrowDown, ArrowRight, Circle } from "lucide-react";
import { useState } from "react";
import { RouteSegment, type RouteSegmentDetails } from "./RouteSegment";

// Contains route entry properties.
type RouteDetails = {
  srcName: string;
  dstName: string;
  totalDistStr: string;
  totalTimeStr: string;
  routeSegmentDetails: RouteSegmentDetails[];
}

/**
 * Entry for storing all route details.
 */
export function RouteEntry()
{
  const [expand, setExpand] = useState<boolean>(false);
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
    <div className={`shrink-0 w-70 bg-white
    duration-500 rounded-[15px] p-2 select-none overflow-hidden
    ${expand ? "h-fill" : "h-25"} `}>
      <div className="flex flex-col ring-2 ring-white hover:ring-gray-300 h-fit
      rounded-[10px] duration-500 cursor-pointer" onClick={() => setExpand(!expand)}>
        <div className="flex flex-row p-1">
          <Circle fill="red" color="transparent" />
          <p className="pl-1.5 pr-1">Source</p>
          <ArrowRight strokeLinecap="butt" strokeLinejoin="miter"/>
          <p className="pl-1">Destination</p>
        </div>
        <table className="ml-2 mb-1 text-left">
          <colgroup>
            <col className="w-20" />
            <col className="w-33" />
          </colgroup>
          <tbody>
            <tr>
              <th>Distance</th>
              <td>100km</td>
            </tr>
            <tr>
              <th>Travel Time</th>
              <td>100mins</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="flex flex-col gap-1 mt-2">
        {pathEntries}
      </div>

    </div>
  )
}