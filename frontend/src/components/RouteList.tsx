import { useEffect, useState } from "react";
import { RouteEntry, type RouteEntryType } from "./RouteEntry";

/**
 * Store and display route entries.
 */
export function RouteList()
{  
  const [routeEntries, setRouteEntries] = useState<RouteEntryType[]>([]);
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
    <div className="absolute flex flex-col pt-3 pb-3 gap-3 bg-white/60 
    h-[79%] w-75 left-1/2 -translate-x-1/2 items-center
    top-[20%] rounded-[15px] overflow-y-scroll scrollbar-none max-h-none">
      {...routeEntries}
    </div>
  )
}