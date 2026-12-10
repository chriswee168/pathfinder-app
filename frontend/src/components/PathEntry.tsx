import { useState } from "react";

/**
 * Interface to contain all path properties.
 */
interface PathDetails
{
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
export function PathEntry()
{
  const [showDetails, setShowDetails] = useState<boolean>(false);
  const tableDataStyle = "text-[13px] pr-1";

  const testDetails: PathDetails = {
    startLat: -32.11,
    startLong: 113.44,
    stopLat: -32.22,
    stopLong: 113.33,
    mean_speed_kph: 60,
    travel_time_sec: 130.2,
    total_dist_m: 100
  };
  
  return (
    <div className={`relative w-full bg-gray-white hover:bg-gray-100 rounded-[15px] 
    pt-1.5 pl-2 pr-2 duration-500 overflow-hidden cursor-pointer ring-2 ring-gray-100
    ${showDetails ? "h-fit" : "h-10"}`} 
    onClick={(e) => {
      e.stopPropagation();
      setShowDetails(!showDetails)
    }}>
      <span>Street name 123</span>
      <hr className="mt-3"/>
      <div className="mt-1 mb-2">
        <table>
          <tbody>
            {Object.entries(testDetails).map((entry, index) => 
              <tr key={index}>
                <th className={`${tableDataStyle} border-r pr-2 text-right`}>{entry[0]}</th>
                <td className={`${tableDataStyle} pl-2 text-left`}>{entry[1]}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}