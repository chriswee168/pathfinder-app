import { useRouteCollectStore } from "../utils/RouteCollectStore";
import { RouteEntry } from "./RouteEntry";

/**
 * Store and display route entries.
 */
export function RouteList()
{
  const routeDataEntries = useRouteCollectStore(state => state.routeDataEntries);
  const noRoutesText = 
    <p className="absolute flex flex-col text-black/20
    top-1/2 -translate-y-1/2 font-bold text-center">
      <span className="text-4xl">No Routes</span><br/>
      Select two locations on the map <br/> to create a new route.
    </p>;

  return (
    <div className="absolute flex flex-col pt-3 pb-3 gap-3
    h-[calc(100vh-5rem-0.75rem)] w-75 top-20 items-center rounded-[15px] overflow-y-scroll 
    scrollbar-none max-h-none ring-2 ring-black/10">
      {
        routeDataEntries.size === 0 ? noRoutesText : 
        Array.from(routeDataEntries, ([_, routeData]) => 
          <RouteEntry 
            key={`${routeData.srcName}_${routeData.dstName}`}
            title={routeData.title}
            srcName={routeData.srcName}
            dstName={routeData.dstName}
            totalDistStr={routeData.totalDistStr}
            totalTimeStr={routeData.totalTimeStr}
            red={routeData.red}
            green={routeData.green}
            blue={routeData.blue}
            routeSegmentDetails={routeData.routeSegmentDetails} 
          />
        )
      }
    </div>
  )
}