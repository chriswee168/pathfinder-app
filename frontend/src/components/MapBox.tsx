import 'maplibre-gl/dist/maplibre-gl.css';
import { useRef, useState } from 'react';
import Map, { Layer, Marker, NavigationControl, Source, type LayerProps, type MapLayerMouseEvent } from 'react-map-gl/maplibre';
import { RouteModal } from './RouteModal';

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
  const selectedMarkers = useRef<React.JSX.Element[]>([]);

  const [,setCount] = useState<number>(0);

  // Remove all selected markers if modal is closed by user.
  const handleModalClose = () => {
    selectedMarkers.current.length = 0;
  }

  // Display route modal when user clicks two points on map.
  const handleMapMarker = (e: MapLayerMouseEvent) => {
    const lat = e.lngLat.lat;
    const long = e.lngLat.lng;
    selectedMarkers.current.push(<Marker latitude={lat} longitude={long} color='black'/>);
    
    // Start and end markers selected.
    if (selectedMarkers.current.length == 2)
    {
      setShowModal(true);
    }
    setCount((e) => e + 1);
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
          {...selectedMarkers.current}
        </Map>
      </div>
      <RouteModal modalMsg="Create New Route" showModal={showModal} 
      setShowModal={setShowModal} handleClose={handleModalClose}/>
    </div>
  )
}