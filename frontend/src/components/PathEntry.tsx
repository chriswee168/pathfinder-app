import { useState } from "react";

/**
 * Contains all path properties.
 */
export type PathDetails = {
  startLat: number,
  startLong: number,
  stopLat: number, 
  stopLong: number,
  travel_time_sec: number, 
  mean_speed_kph: number
  total_dist_m: number
}

/**
 * Contains all details in path.
 */
export function PathEntry(pathDetails: PathDetails)
{
  const [showDetails, setShowDetails] = useState<boolean>(false);
  const tableDataStyle = "text-[13px] pr-1";

  return (
    <div className={`relative w-full bg-gray-white ring-2 ring-white hover:ring-gray-300 
    rounded-xl pl-2 pr-2 duration-500 overflow-hidden cursor-pointer
    ${showDetails ? "h-fit" : "h-6"}`} 
    onClick={(e) => {
      e.stopPropagation();
      setShowDetails(!showDetails)
    }}>
      <span>Street name 123</span>
      <div className="mt-1 mb-2">
        <table>
          <tbody>
            {Object.entries(pathDetails).map((entry, index) => 
              <tr key={index}>
                <th className={`${tableDataStyle} pr-2 text-left`}>{entry[0]}</th>
                <td className={`${tableDataStyle} pl-2 text-left`}>{entry[1]}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}