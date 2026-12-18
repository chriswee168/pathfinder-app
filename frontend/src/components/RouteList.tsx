import { useEffect, useState } from "react";
import { RouteEntry } from "./RouteEntry";

/**
 * Store and display route entries.
 */
export function RouteList()
{  
  const [routeEntries, setRouteEntries] = useState<React.JSX.Element[]>([]);
  const noRoutesText = <p className="absolute flex text-white 
    text-4xl text-center top-1/2 -translate-y-1/2">
    No Routes
  </p>;
  
  useEffect(
    () => {
      let newRouteEntries: React.JSX.Element[] = [];

      for (let i = 0; i < 10; i++)
      {
        newRouteEntries.push(<RouteEntry key={i}/>);
      }
      setRouteEntries(newRouteEntries);
    }, []
  );

  return (
    <div className="absolute flex flex-col pt-3 pb-3 gap-3 bg-black/10 
    h-[calc(100vh-5rem-0.75rem)] w-75 top-20 items-center rounded-[15px] overflow-y-scroll 
    scrollbar-none max-h-none">
      {routeEntries.length === 0 ? noRoutesText : routeEntries}
    </div>
  )
}