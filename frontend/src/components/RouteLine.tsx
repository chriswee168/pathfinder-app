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
            key={index}
            idStr={`${routeDetails.title}-${index}`} 
            colour={routeDetails.colourHex} 
            coordinates={coords} 
          />
        })
      }

      {
        srcCoord !== undefined && 
        <Marker latitude={srcCoord[0]} longitude={srcCoord[1]}>
          <Circle className="w-5 h-5" fill="#ad46ff" color="transparent"/>
        </Marker>      
      }
      {
        dstCoord !== undefined &&
        <Marker latitude={dstCoord[0]} longitude={dstCoord[1]}>
          <Circle className="w-5 h-5" fill="#fd9a00" color="transparent"/>
        </Marker>
      }
    </>
  );  
}