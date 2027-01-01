import { setWorkerUrl } from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import 'maplibre-gl/dist/maplibre-gl.css';
import { useState } from 'react';
import Map, { Marker, NavigationControl, type MapLayerMouseEvent } from 'react-map-gl/maplibre';
import { addNoteHelper } from '../utils/addNotes';
import { useRouteCollectStore } from '../utils/RouteCollectStore';
import { MarkerCircle } from './marker-components/MarkerCircle';
import type { RouteDetails } from './RouteEntry';
import { RouteLine } from './RouteLine';
import { RouteModal } from './RouteModal';

// For npm run preview.
setWorkerUrl(workerUrl);

// Type for single geo coordinate.
export type GeoCoord = {
  lat: number, 
  long: number
}

export function MapBox()
{
  const [showModal, setShowModal] = useState<boolean>(false);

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
      
      addNoteHelper(
        "srcMarkerNote",
        "Selected source",
        <MarkerCircle markerColour="src-text-colour" 
        ringColour="src-ring-colour" focused={true} />,
      );
    }
    else
    {
      setDstMarker(marker);
      setDstChosen(true);
      setShowModal(true);
      
      addNoteHelper(
        "dstMarkerNote",
        "Selected destination",
        <MarkerCircle markerColour="dst-text-colour" 
        ringColour="dst-ring-colour" focused={true} />,
      );
    }
  }

  // Get route data entries record to draw all route lines on map.
  const routeDataEntries: Record<string, RouteDetails> = 
    useRouteCollectStore(state => state.routeDataEntries)
  
  return (
    <div>
      <div className='absolute'>
        <Map initialViewState={{
            longitude: 115.8613,
            latitude: -31.9523,
            zoom: 10.5
          }} 
          style={{ height: '100vh', width: '100vw' }}
          mapStyle="https://tiles.openfreemap.org/styles/bright"
          onClick={handleMapMarker}
        >
          <NavigationControl position="top-right"/>
          {
            Object.entries(routeDataEntries).map(([name, routeDetails]) => 
              <RouteLine key={name} routeDetails={routeDetails} />
            )
          }
          {
            srcChosen &&
            <Marker latitude={srcMarker.lat} longitude={srcMarker.long}>
              <MarkerCircle markerColour="src-text-colour" ringColour="src-ring-colour" focused={true} />
            </Marker>
          }
          {
            dstChosen &&
            <Marker latitude={dstMarker.lat} longitude={dstMarker.long}>
              <MarkerCircle markerColour="dst-text-colour" ringColour="dst-ring-colour" focused={true} />
            </Marker>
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

