import { useRouteCollectStore } from "../utils/RouteCollectStore";
import { RouteEntry } from "./RouteEntry";

/**
 * Store and display route entries.
 */
export function RouteList()
{
  const routeDataEntries = useRouteCollectStore(state => state.routeDataEntries);

  return (
    <div className="absolute flex flex-col pt-3 pb-3 gap-3
    h-[calc(100vh-1.5rem)] w-75 top-3 items-center rounded-[15px] overflow-y-scroll 
    scrollbar-none max-h-none ring-2 ring-black/10">
      {
        Object.keys(routeDataEntries).length === 0 ? 
        <p className="absolute flex flex-col text-black/30
        top-1/2 -translate-y-1/2 font-bold text-center">
          <span className="text-4xl">No Routes</span><br/>
          Select source and destination on <br/> the map to create a new route.
        </p> : 
        Object.entries(routeDataEntries).map(([_, routeData]) => 
          <RouteEntry 
            key={routeData.title}
            title={routeData.title}
            srcName={routeData.srcName}
            dstName={routeData.dstName}
            totalDistStr={routeData.totalDistStr}
            totalTimeStr={routeData.totalTimeStr}
            colourHex={routeData.colourHex}
            routeSegmentDetails={routeData.routeSegmentDetails} 
          />
        )
      }
    </div>
  )
}