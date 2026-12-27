import { Circle } from "lucide-react";
import { Layer, Marker, Source } from "react-map-gl/maplibre";
import { getRouteGeoJSON } from "../utils/getRouteGeoJSON";
import { getRouteStyle } from "../utils/getRouteStyle";
import { joinSegmentCoords } from "../utils/joinSegmentCoords";
import { useRouteCollectStore } from "../utils/RouteCollectStore";
import type { RouteDetails } from "./RouteEntry";

/** Route line component to store route segments. */
export function RouteLine({routeDetails}: {routeDetails: RouteDetails})
{
  const joinedSegmentCoords: number[][] = joinSegmentCoords(routeDetails.routeSegmentDetails);
  const longLatCoords: number[][] = joinedSegmentCoords.map(coord => coord.reverse());
  
  // Get the source and destination coordinates.
  const srcCoord = longLatCoords.at(0); // Very first pair.
  const dstCoord = longLatCoords.at(-1); // Very last pair.

  const selectedRouteNames = useRouteCollectStore(state => state.selectedRouteNames)
  const selectedNamesList = Object.entries(selectedRouteNames);
  let focused: boolean;
  let showLabel: boolean;
  if (selectedNamesList.length == 0)
  {
    focused = true;
    showLabel = false;
  }
  else
  {
    if (Object.hasOwn(selectedRouteNames, routeDetails.title))
    {
      focused = true;
      showLabel = true;
    }
    else
    {
      focused = false;
      showLabel = false;
    }
  }

  // Get route GeoJSON and route line styles.
  const routeGeoJSON = getRouteGeoJSON(longLatCoords);
  const [lineStyle, lineBorderStyle] = getRouteStyle(
    routeDetails.title, 
    routeDetails.colourHex,
    focused
  );

  return (
    <>
      {
        routeLinesCoords.map((coords, index) => {
          return <SegmentLine 
            key={`${routeDetails.title}-${index}`}
            idStr={`${routeDetails.title}-${index}`} 
            colour={routeDetails.colourHex} 
            coordinates={coords} 
            focused={focused}
          />
        })
      }

      {
        srcCoord !== undefined && 
        <Marker latitude={srcCoord[0]} longitude={srcCoord[1]} anchor="left">
          <div className="flex items-center">
            <MarkerCircle markerColour="text-blue-400" focused={focused} />
            {
              showLabel && 
              <MarkerLabel text={routeDetails.srcName} textColour="text-blue-400" bgColour="bg-blue-100"/>
            }
          </div>
        </Marker>
      }
      {
        dstCoord !== undefined &&
        <Marker latitude={dstCoord[0]} longitude={dstCoord[1]} anchor="left">
          <div className="flex items-center">
            <MarkerCircle markerColour="text-orange-400" focused={focused} />
            {
              showLabel && 
              <MarkerLabel text={routeDetails.dstName} textColour="text-orange-400" bgColour="bg-orange-100"/>
            }
          </div>
        </Marker>
      }
    </>
  );  
}

/** Custom styled markers for route lines. */
export function MarkerCircle(
  {markerColour, focused}: {markerColour: string, focused: boolean}
)
{
  return (
    <Circle className={`w-5 h-5 ${markerColour} fill-current -translate-x-1/2 
    ring-4 ring-black/10 rounded-full ${!focused && "opacity-25" }`} />
  )
}

/** Used to display the source and destination names on route markers. */
function MarkerLabel(
  {text, textColour, bgColour}: {text: string, textColour: string, bgColour: string}
)
{
  return (
    <div className={`font-bold min-w-[10ch] max-w-30 ${textColour} ${bgColour} 
    rounded-2xl p-1 ring-2 ring-black/10`}>
      {text}
    </div>
  )
}