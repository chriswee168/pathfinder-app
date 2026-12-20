import { useState } from "react";

/**
 * Contains all route segment properties.
 */
export type RouteSegmentDetails = {
  streetName: string;
  startLat: number;
  startLong: number;
  stopLat: number;
  stopLong: number;
  travel_time_sec: number;
  mean_speed_kph: number;
  total_dist_m: number;
}

/**
 * Contains all details of the path.
 */
export function RouteSegment(routeSegmentDetails: RouteSegmentDetails)
{
  const [showDetails, setShowDetails] = useState<boolean>(false);
  const tableDataStyle = "text-[13px] pr-1";

  return (
    <div key={routeSegmentDetails.streetName} className={`relative w-full bg-gray-white ring-2 ring-white hover:ring-gray-300 
    rounded-xl pl-2 pr-2 duration-500 overflow-hidden cursor-pointer
    ${showDetails ? "h-fit" : "h-6"}`} 
    onClick={(e) => {
      e.stopPropagation();
      setShowDetails(!showDetails)
    }}>
      <span>{routeSegmentDetails.streetName}</span>
      <div className="mt-1 mb-2">
        <table>
          <tbody>
            {
              Object.entries(routeSegmentDetails).map((entry, index) => {
                if (entry[0] !== "streetName")
                {
                  return <tr key={index}>
                    <th className={`${tableDataStyle} pr-2 text-left`}>{entry[0]}</th>
                    <td className={`${tableDataStyle} pl-2 text-left`}>{entry[1]}</td>
                  </tr>
                }
              })
            }
          </tbody>
        </table>
      </div>
    </div>
  )
}