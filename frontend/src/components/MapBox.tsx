import 'maplibre-gl/dist/maplibre-gl.css';
import { useState } from 'react';
import Map, { Layer, Marker, NavigationControl, Source, type LayerProps, type MapLayerMouseEvent } from 'react-map-gl/maplibre';
import { RouteModal } from './RouteModal';

// Type for single geo coordinate.
export type GeoCoord = {
  lat: number, 
  long: number
}

export function MapBox()
{
  const routeData = {
    type: 'Feature',
    geometry: {
      type: 'LineString',
      coordinates: [
        [115.937158, -32.035516], // Start (e.g., Perth CBD)
        [115.936373, -32.036310], // Waypoint
        [115.935428, -32.035618], // End (e.g., Ferndale area)
      ],
    },
  };

  const routeStyle: LayerProps = {
    id: 'my-route-source',
    type: "line",
    paint: {
      'line-color': '#10b981',
      'line-opacity': 1,
      'line-width': 5
    },
    layout: {
      "line-join": 'round',
      'line-cap': 'round',
    }
  };

  const [showModal, setShowModal] = useState<boolean>(true);
  const [allMarkers, setAllMarkers] = useState<React.JSX.Element[]>([]);
  const [srcMarker, setSrcMarker] = useState<React.JSX.Element | null>(null);
  const [dstMarker, setDstMarker] = useState<React.JSX.Element | null>(null);

  // Variables to store selected latitude and longtitudes of source and destination coordinates.
  const srcLat = useRef(0);
  const srcLong = useRef(0);
  const dstLat = useRef(0);
  const dstLong = useRef(0);

  // Remove all selected markers if modal is closed by user.
  const handleModalClose = () => {
    setSrcMarker(null);
    setDstMarker(null);
  }

  // Display route modal when user clicks two points on map.
  const handleMapMarker = (e: MapLayerMouseEvent) => {
    const lat = e.lngLat.lat;
    const long = e.lngLat.lng;
    const marker: React.JSX.Element = <Marker latitude={lat} longitude={long} color='black'/>;

    // Display route modal when source and destination points are selected.
    if (srcMarker == null)
    {
      setSrcMarker(marker);
      srcLat.current = lat;
      srcLong.current = long;
    }
    else
    {
      setDstMarker(marker);
      dstLat.current = lat;
      dstLong.current = long;
      setShowModal(true);
    }
  }

  return (
    <div>
      <div className='absolute'>
        <Map initialViewState={{
            longitude: 115.8613,
            latitude: -31.9523,
            zoom: 10.5
          }} 
          style={{ height: '100vh', width: '100vw' }}
          mapStyle="https://tiles.openfreemap.org/styles/liberty"
          onClick={handleMapMarker}
        >
          <NavigationControl position="top-right"/>
          <Source id="my-route-source" type="geojson" data={routeData}>
            <Layer {...routeStyle} />
          </Source>
          {srcMarker}
          {dstMarker}
        </Map>
      </div>
      <RouteModal modalMsg="Create New Route" showModal={showModal} 
      setShowModal={setShowModal} 
      srcDstCoords={{
        srcLat: srcLat.current, srcLong: srcLong.current, 
        dstLat: dstLat.current, dstLong: dstLong.current
      }} 
      handleClose={handleModalClose}/>
    </div>
  )
}