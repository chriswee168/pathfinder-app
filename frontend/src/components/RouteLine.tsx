import { Circle } from "lucide-react";
import { Marker } from "react-map-gl/maplibre";
import type { RouteDetails } from "./RouteEntry";
import { SegmentLine } from "./SegmentLine";

/** Route line component to store route segments. */
export function RouteLine({routeDetails}: {routeDetails: RouteDetails})
{
  const routeLinesCoords = routeDetails.routeSegmentDetails.map(
    segment => segment.lat_long_coords
  );
  
  // Get the source and destination coordinates.
  const srcCoord = routeLinesCoords.at(0)?.at(0); // Very first pair.
  const dstCoord = routeLinesCoords.at(-1)?.at(-1); // Very last pair.

  return (
    <>
      {
        routeLinesCoords.map((coords, index) => {
          return <SegmentLine 
            key={`${routeDetails.title}-${index}`}
            idStr={`${routeDetails.title}-${index}`} 
            colour={routeDetails.colourHex} 
            coordinates={coords} 
          />
        })
      }

      {
        srcCoord !== undefined && 
        <Marker latitude={srcCoord[0]} longitude={srcCoord[1]} anchor="left">
          <div className="flex items-center">
            <MarkerCircle markerColour="text-blue-400" />
            <MarkerLabel text={routeDetails.srcName} textColour="text-blue-400" bgColour="bg-blue-100"/>
          </div>
        </Marker>
      }
      {
        dstCoord !== undefined &&
        <Marker latitude={dstCoord[0]} longitude={dstCoord[1]} anchor="left">
          <div className="flex items-center">
            <MarkerCircle markerColour="text-orange-400" />
            <MarkerLabel text={routeDetails.dstName} textColour="text-orange-400" bgColour="bg-orange-100"/>
          </div>
        </Marker>
      }
    </>
  );  
}

/** Custom styled markers for route lines. */
function MarkerCircle(
  {markerColour}: {markerColour: string}
)
{
  return (
    <Circle className={`w-5 h-5 ${markerColour} fill-current -translate-x-1/2 
    ring-4 ring-black/10 rounded-full`} />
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