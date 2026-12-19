import { useRouteListStore } from "../utils/useRouteListStore";

/**
 * Store and display route entries.
 */
export function RouteList()
{
  const routeList = useRouteListStore(state => state.routeList);
  const noRoutesText = <p className="absolute flex text-white 
    text-4xl text-center top-1/2 -translate-y-1/2">
    No Routes
  </p>;

  return (
    <div className="absolute flex flex-col pt-3 pb-3 gap-3
    h-[calc(100vh-5rem-0.75rem)] w-75 top-20 items-center rounded-[15px] overflow-y-scroll 
    scrollbar-none max-h-none ring-2 ring-black/10">
      {routeList.length === 0 ? noRoutesText : routeList}
    </div>
  )
}