import { ArrowDown, ArrowRight, Circle } from "lucide-react";
import { useState } from "react";
import { RouteSegment, type RouteSegmentDetails } from "./RouteSegment";

// Contains route entry properties.
export type RouteDetails = {
  srcName: string;
  dstName: string;
  totalDistStr: string;
  totalTimeStr: string;
  red: string, green: string, blue: string;
  routeSegmentDetails: RouteSegmentDetails[];
}

/**
 * Entry for storing all route details.
 */
export function RouteEntry(routeDetails: RouteDetails)
{
  const [expand, setExpand] = useState<boolean>(false);

  return (
    <div className={`shrink-0 w-70 bg-white
    duration-500 rounded-[15px] p-2 select-none overflow-hidden
    ${expand ? "h-fill" : "h-26"} `}>
      <div className="flex flex-col ring-2 ring-white hover:ring-gray-300 h-fit
      rounded-[10px] duration-500 cursor-pointer" onClick={() => setExpand(!expand)}>
        <div className="relative flex flex-row p-1 mt-1">
          <Circle fill={
            `rgb(${routeDetails.red},${routeDetails.green},${routeDetails.blue})`} 
            color="transparent" 
          />
          <div className="ml-1.5 mr-1 w-25 h-6 rounded ring-2 ring-gray-300 overflow-y-scroll scrollbar-none">
            <p className="w-max pl-1 pr-1">{routeDetails.srcName}</p>
          </div>
          <ArrowRight strokeLinecap="butt" strokeLinejoin="miter"/>
          <div className="ml-1 w-25 h-fit rounded ring-2 ring-gray-300 overflow-y-scroll scrollbar-none">
            <p className="w-max pl-1 pr-1">{routeDetails.dstName}</p>
          </div>
        </div>
        <table className="ml-2 mb-1 text-left">
          <colgroup>
            <col className="w-20" />
            <col className="w-33" />
          </colgroup>
          <tbody>
            <tr>
              <th>Distance</th>
              <td>{routeDetails.totalDistStr}</td>
            </tr>
            <tr>
              <th>Travel Time</th>
              <td>{routeDetails.totalTimeStr}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="flex flex-col gap-1 mt-2">
        {
          // Generate RouteSegment components from path entry types.
          routeDetails.routeSegmentDetails.map((entry, index) => (
            <>
              <RouteSegment
                streetName={entry.streetName}
                startLat={entry.startLat}
                startLong={entry.startLong}
                stopLat={entry.stopLat}
                stopLong={entry.stopLong}
                mean_speed_kph={entry.mean_speed_kph}
                total_dist_m={entry.total_dist_m}
                travel_time_sec={entry.travel_time_sec}
              />
              <ArrowDown key={index} strokeLinecap="butt" strokeLinejoin="miter"/>
            </>)
          )
        }
      </div>

    </div>
  )
}