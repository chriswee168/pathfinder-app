import { useEffect, useState } from "react";
import { RouteEntry, type RouteEntryType } from "./RouteEntry";

/**
 * Store and display route entries.
 */
export function RouteList()
{  
  const [routeEntries, setRouteEntries] = useState<RouteEntryType[]>([]);
  const noRoutesText = <p className="absolute flex text-white 
    text-4xl text-center top-1/2 -translate-y-1/2">
    No Routes
  </p>;
  
  useEffect(
    () => {
      let newRouteEntries: RouteEntryType[] = [];

      for (let i = 0; i < 10; i++)
      {
        newRouteEntries.push(<RouteEntry key={i}/>);
      }
      setRouteEntries(newRouteEntries);
    }, []
  );

  return (
    <div className="absolute flex flex-col pt-3 pb-3 gap-3 bg-white/10 
    h-[79%] w-75 left-1/2 -translate-x-1/2 items-center
    top-[20%] rounded-[15px] overflow-y-scroll scrollbar-none max-h-none">
      {routeEntries.length === 0 ? noRoutesText : routeEntries}
    </div>
  )
}