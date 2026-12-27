/** Get GeoJSON data of route line. */
export function getRouteGeoJSON(
    longLatCoords: [number, number][]
)
{
    const routeGeoJSON = {
        type: 'Feature',
        geometry: {
            type: 'LineString',
            coordinates: longLatCoords,
        },
    };

    return routeGeoJSON;
}