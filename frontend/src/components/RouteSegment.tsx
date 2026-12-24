import { useState } from "react";
import { convertMetresStr } from "../utils/convertMetresStr";
import { convertSecsStr } from "../utils/convertSecsStr";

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
    <div className={`w-full ring-2 ring-white hover:ring-black/10 
    rounded-xl pl-2 pr-2 duration-500 overflow-hidden cursor-pointer 
    text-left text-gray-700
    ${showDetails ? "h-fit" : "h-6"}`} 
    onClick={(e) => {
      e.stopPropagation();
      setShowDetails(!showDetails)
    }}>
      <span>{routeSegmentDetails.street_name}</span>
      <div className="mt-1 mb-2">
        <table>
          <tbody>
            <tr>
              <th className={tableDataStyle}>Start Lat:</th>
              <td className={tableDataStyle}>{routeSegmentDetails.src_coord[0]}</td>
            </tr>
            <tr>
              <th className={tableDataStyle}>Start Long:</th>
              <td className={tableDataStyle}>{routeSegmentDetails.src_coord[1]}</td>
            </tr>
            <tr>
              <th className={tableDataStyle}>Stop Lat:</th>
              <td className={tableDataStyle}>{routeSegmentDetails.dst_coord[0]}</td>
            </tr>
            <tr>
              <th className={tableDataStyle}>Stop Long:</th>
              <td className={tableDataStyle}>{routeSegmentDetails.dst_coord[1]}</td>
            </tr>
            <tr>
              <th className={tableDataStyle}>Speed (KM/H):</th>
              <td className={tableDataStyle}>{routeSegmentDetails.speed_kph}</td>
            </tr>
            <tr>
              <th className={tableDataStyle}>Travel Time:</th>
              <td className={tableDataStyle}>{convertSecsStr(routeSegmentDetails.travel_time_s)}</td>
            </tr>
            <tr>
              <th className={tableDataStyle}>Length:</th>
              <td className={tableDataStyle}>{convertMetresStr(routeSegmentDetails.length_m)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}