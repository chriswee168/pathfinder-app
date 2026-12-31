import { Layer, Marker, Source } from "react-map-gl/maplibre";
import { getRouteGeoJSON } from "../utils/getRouteGeoJSON";
import { getRouteStyle } from "../utils/getRouteStyle";
import { joinSegmentCoords } from "../utils/joinSegmentCoords";
import { useRouteCollectStore } from "../utils/RouteCollectStore";
import { MarkerCircle } from "./marker-components/MarkerCircle";
import { MarkerLabel } from "./marker-components/MarkerLabel";
import type { RouteDetails } from "./RouteEntry";

/** Route line component to store route segments. */
export function RouteLine({routeDetails}: {routeDetails: RouteDetails})
{
  const joinedSegmentCoords: number[][] = joinSegmentCoords(routeDetails.routeSegmentDetails);
  const longLatCoords: number[][] = joinedSegmentCoords.map(coord => coord.toReversed());
  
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
    focused, showLabel
  );

  return (
    <>
      <Source type="geojson" data={routeGeoJSON}>
        <Layer {...lineBorderStyle} />
        <Layer {...lineStyle} />
      </Source>
      
      {
        srcCoord !== undefined && 
        <Marker longitude={srcCoord[0]} latitude={srcCoord[1]} anchor="left">
          <div className="flex gap-3 items-center -translate-x-2.5">
            <MarkerCircle markerColour="src-text-colour" ringColour="src-ring-colour" focused={focused} />
            {
              showLabel && 
              <MarkerLabel text={routeDetails.srcName} textColour="src-text-colour" bgColour="src-bg-colour"/>
            }
          </div>
        </Marker>
      }
      {
        dstCoord !== undefined &&
        <Marker longitude={dstCoord[0]} latitude={dstCoord[1]} anchor="left">
          <div className="flex gap-3 items-center -translate-x-2.5">
            <MarkerCircle markerColour="dst-text-colour" ringColour="dst-ring-colour" focused={focused} />
            {
              showLabel && 
              <MarkerLabel text={routeDetails.dstName} textColour="dst-text-colour" bgColour="dst-bg-colour"/>
            }
          </div>
        </Marker>
      }
    </>
  );  
}