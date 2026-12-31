import { ArrowDown, ChevronDown, Circle, X } from "lucide-react";
import { useState } from "react";
import { useRouteCollectStore } from "../utils/RouteCollectStore";
import { RouteSegment, type RouteSegmentDetails } from "./RouteSegment";

// Contains route entry properties.
export type RouteDetails = {
  title: string;
  srcName: string;
  dstName: string;
  totalDistStr: string;
  totalTimeStr: string;
  colourHex: string;
  routeSegmentDetails: RouteSegmentDetails[];
}

/**
 * Entry for storing all route details.
 */
export function RouteEntry(routeDetails: RouteDetails)
{
  const [expand, setExpand] = useState<boolean>(false);
  const srcDstNameStyle: string = "mt-2 w-fit pl-2 pr-2 pb-1 pt-1 rounded-2xl";
  const deleteRouteEntry = useRouteCollectStore(state => state.deleteRouteDataEntry);

  // Controls whether route line is emphasised on map.
  const selectedRouteNames = useRouteCollectStore(state => state.selectedRouteNames);
  const addSelectedRouteName = useRouteCollectStore(state => state.addSelectedRouteName);
  const deleteSelectedRouteName = useRouteCollectStore(state => state.deleteSelectedRouteName);

  /** Delete route entry and also its name in selected routes if it exists. */
  const handleDeletion = () => {
    deleteRouteEntry(routeDetails.title);
    if (Object.hasOwn(selectedRouteNames, routeDetails.title))
    {
      deleteSelectedRouteName(routeDetails.title);
    }
  }

  /** Add or delete route entry name from selected routes depending on expand state. */
  const handleSelected = () => {
    if (!expand)
    {
      addSelectedRouteName(routeDetails.title);
    }
    else
    {
      deleteSelectedRouteName(routeDetails.title);
    }

    setExpand(!expand);
  }

  return (
    <div className={`shrink-0 w-70 bg-white ring-2 ring-black/10
    duration-500 rounded-[15px] p-2 select-none overflow-hidden h-fill shadow-xl`}>
      <X className="absolute right-4 cursor-pointer text-gray-700 hover:text-red-500" 
        strokeLinecap="butt" strokeLinejoin="miter" strokeWidth={1.5} 
        onClick={handleDeletion}/>
      <div className="flex flex-col h-fit rounded-[10px] duration-500">
        <div className="flex flex-row p-1 mt-1">
          <Circle fill={routeDetails.colourHex} 
            color="#0000001A" strokeWidth={4}
          />
          <div className={`ml-1.5 mr-1 max-w-52 rounded text-gray-700 font-bold
          overflow-y-scroll scrollbar-none duration-500 h-fill wrap-break-word`}>
            <p className="pl-1 pr-1">{routeDetails.title}</p>
          </div>
        </div>
        <table className="ml-2 mb-1 text-left text-gray-700">
          <colgroup>
            <col className="w-25" />
            <col className="w-33" />
          </colgroup>
          <tbody>
            <tr>
              <th className="font-normal">Est. Distance</th>
              <td>{routeDetails.totalDistStr}</td>
            </tr>
            <tr>
              <th className="font-normal">Est. Time</th>
              <td>{routeDetails.totalTimeStr}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className={`overflow-hidden duration-500 ${expand ? "h-fill" : "h-0"}`}>
        <p className={`min-w-[10ch] pb-1.5 src-bg-colour src-text-colour ${srcDstNameStyle}`}>{routeDetails.srcName}</p>
        <ArrowDown className="mt-1 -mb-2 ml-1 w-8 h-7 text-gray-700" strokeLinecap="butt" strokeLinejoin="miter"/>
        <div className="flex flex-col gap-1 mt-2">
          {
            // Generate RouteSegment components from path entry types.
            routeDetails.routeSegmentDetails.map((entry, index) => (
              <div key={index}>
                <RouteSegment
                  street_name={entry.street_name}
                  src_coord={entry.src_coord}
                  dst_coord={entry.dst_coord}
                  speed_kph={entry.speed_kph}
                  length_m={entry.length_m}
                  travel_time_s={entry.travel_time_s}
                />
                <ArrowDown className="-mb-1 ml-1 w-8 h-7 text-gray-700" strokeLinecap="butt" strokeLinejoin="miter"/>
              </div>
            ))
          }
        </div>
        <p className={`min-w-[10ch] pb-1.5 dst-bg-colour dst-text-colour ${srcDstNameStyle}`}>{routeDetails.dstName}</p>
      </div>
      <div className="flex mt-2 h-6 items-center justify-center rounded-2xl
      hover:bg-black/10 cursor-pointer duration-500"
      onClick={() => {
        handleSelected();
      }}>
        <ChevronDown className={`text-gray-700 w-10 h-10 transition-transform duration-500 
        ${expand ? "-scale-y-100" : "scale-y-100" }`} strokeLinecap="butt" strokeLinejoin="miter"/>
      </div>
    </div>
  )
}