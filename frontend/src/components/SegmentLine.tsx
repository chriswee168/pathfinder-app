import { Layer, Source, type LayerProps } from "react-map-gl/maplibre";

type SegmentLineType = {
  idStr: string;
  coordinates?: [number, number][];
  colour: string;
}

/** Defines route data and style of line segment to plot on map. */
export function SegmentLine({idStr, coordinates, colour}: SegmentLineType)
{
  // Reverse lat/long coordinates to long/lat.
  const longLatCoords = coordinates?.map(coord => [coord[1], coord[0]])
  
  // Store segment longitude and latitudes in GeoJSON.
  const routeData = {
    type: 'Feature',
    geometry: {
      type: 'LineString',
      coordinates: longLatCoords,
    },
  };
  
  // Define style of segment line.
  const routeStyle: LayerProps = {
    id: idStr,
    type: "line",
    paint: {
      'line-color': colour,
      'line-opacity': 0.75,
      'line-width': 5
    },
    layout: {
      "line-join": 'round',
      'line-cap': 'round',
    }
  };
  
  return (
    <Source id={idStr} type="geojson" data={routeData}>
      <Layer {...routeStyle} />
    </Source>
  );  
}