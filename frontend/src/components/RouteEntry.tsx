import { ArrowDown, Circle } from "lucide-react";
import { useState } from "react";
import { RouteSegment, type RouteSegmentDetails } from "./RouteSegment";

// Contains route entry properties.
export type RouteDetails = {
  title: string;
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
  const srcDstNameStyle: string = "mt-2 w-fit pl-2 pr-2 pb-1 pt-1 rounded-[16px]";

  return (
    <div className={`shrink-0 w-70 bg-white ring-2 ring-black/10
    duration-500 rounded-[15px] p-2 select-none overflow-hidden h-fill`}>
      <div className="flex flex-col ring-2 ring-white hover:ring-black/10 h-fit
      rounded-[10px] duration-500 cursor-pointer" onClick={() => setExpand(!expand)}>
        <div className="flex flex-row p-1 mt-1">
          <Circle fill={
            `rgb(${routeDetails.red},${routeDetails.green},${routeDetails.blue})`} 
            color="transparent" 
          />
          <div className={`ml-1.5 mr-1 max-w-55.5 rounded text-gray-700 font-bold
          overflow-y-scroll scrollbar-none duration-500 h-fill`}
          onClick={() => setExpand(!expand)}>
            <p className="pl-1 pr-1">{routeDetails.title}</p>
          </div>
        </div>
        <table className="ml-2 mb-1 text-left text-gray-700">
          <colgroup>
            <col className="w-25" />
            <col className="w-33" />
          </colgroup>
          <tbody>
            <tr>
              <th className="font-normal">Est. Distance</th>
              <td>{routeDetails.totalDistStr}</td>
            </tr>
            <tr>
              <th className="font-normal">Est. Time</th>
              <td>{routeDetails.totalTimeStr}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className={`overflow-hidden duration-500 ${expand ? "h-fill p-1" : "h-0"}`}>
        <p className={`bg-purple-100 text-purple-500 ${srcDstNameStyle}`}>{routeDetails.srcName}</p>
        <ArrowDown className="mt-1 -mb-2 ml-1 w-8 h-7 text-gray-700" strokeLinecap="butt" strokeLinejoin="miter"/>
        <div className="flex flex-col gap-1 mt-2">
          {
            // Generate RouteSegment components from path entry types.
            routeDetails.routeSegmentDetails.map((entry, index) => (
              <div key={index}>
                <RouteSegment
                  street_name={entry.street_name}
                  src_coord={entry.src_coord}
                  dst_coord={entry.dst_coord}
                  speed_kph={entry.speed_kph}
                  length_m={entry.length_m}
                  travel_time_s={entry.travel_time_s}
                />
                <ArrowDown className="-mb-1 ml-1 w-8 h-7 text-gray-700" strokeLinecap="butt" strokeLinejoin="miter"/>
              </div>
            ))
          }
        </div>
        <p className={`bg-orange-100 text-orange-500 ${srcDstNameStyle}`}>{routeDetails.dstName}</p>
      </div>
    </div>
  )
}