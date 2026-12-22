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

  // States required to display markers selected by user.
  const [srcMarker, setSrcMarker] = useState<GeoCoord>({lat: 0, long: 0});
  const [dstMarker, setDstMarker] = useState<GeoCoord>({lat: 0, long: 0});
  const [srcChosen, setSrcChosen] = useState<boolean>(false);
  const [dstChosen, setDstChosen] = useState<boolean>(false);

  // Remove all selected markers if modal is closed by user.
  const handleModalClose = () => {
    setSrcChosen(false);
    setDstChosen(false);
  }

  // Display route modal when user clicks two points on map.
  const handleMapMarker = (e: MapLayerMouseEvent) => {
    const lat = e.lngLat.lat;
    const long = e.lngLat.lng;
    const marker: GeoCoord = {lat, long};

    // Display route modal when source and destination points are selected.
    if (!srcChosen)
    {
      setSrcMarker(marker);
      setSrcChosen(true);
    }
    else
    {
      setDstMarker(marker);
      setDstChosen(true);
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
          {
            srcChosen &&
            <Marker latitude={srcMarker.lat} longitude={srcMarker.long} color='black'/>
          }
          {
            dstChosen &&
            <Marker latitude={dstMarker.lat} longitude={dstMarker.long} color='black'/>
          }
        </Map>
      </div>
      <RouteModal modalMsg="Create New Route" showModal={showModal} 
      setShowModal={setShowModal} 
      srcDstCoords={{
        src: {lat: srcMarker.lat, long: srcMarker.long},
        dst: {lat: dstMarker.lat, long: dstMarker.long}
      }} 
      handleClose={handleModalClose}/>
    </div>
  )
}