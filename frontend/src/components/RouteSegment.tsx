import { useState } from "react";

/**
 * Contains all route segment properties.
 */
export type RouteSegmentDetails = {
  /** Segment starting latitude and longitude coordinates. */
  src_coord: [number, number],
  /** Segment ending latitude and longitude coordinates. */
  dst_coord: [number, number],
  /** Street name. */
  street_name: string,
  /** Average speed of segment in km/h. */
  speed_kph: number,
  /** Total travel time of segment in seconds. */
  travel_time_s: number,
  /** Total length of segment in metres. */
  length_m: number,
  /** List of all latitude and longitude coordinates that make up the segment. */
  lat_long_coords?: [number, number][]
}

/**
 * Route segment component.
 */
export function RouteSegment(routeSegmentDetails: RouteSegmentDetails)
{
  const [showDetails, setShowDetails] = useState<boolean>(false);
  const tableDataStyle = "text-[13px] pr-1";

  return (
    <div key={routeSegmentDetails.street_name} className={`relative w-full bg-gray-white ring-2 ring-white hover:ring-gray-300 
    rounded-xl pl-2 pr-2 duration-500 overflow-hidden cursor-pointer
    ${showDetails ? "h-fit" : "h-6"}`} 
    onClick={(e) => {
      e.stopPropagation();
      setShowDetails(!showDetails)
    }}>
      <span>{routeSegmentDetails.street_name}</span>
      <div className="mt-1 mb-2">
        <table>
          <tbody>
            {
              Object.entries(routeSegmentDetails).map((entry, index) => {
                if (entry[0] !== "street_name")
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