import type { RouteDetails } from "./RouteEntry";
import { SegmentLine } from "./SegmentLine";

/** Route line component to store route segments. */
export function RouteLine({routeDetails}: {routeDetails: RouteDetails})
{
  const routeLinesCoords = routeDetails.routeSegmentDetails.map(
    segment => segment.lat_long_coords
  );

  return (
    <>
      {
        routeLinesCoords.map((coords, index) => 
          <SegmentLine 
            key={index}
            idStr={`${routeDetails.title}-${index}`} 
            colour={routeDetails.colourHex} 
            coordinates={coords} 
          />
        )
      }
    </>
  );  
}