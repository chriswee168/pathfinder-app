import type { GeoCoord } from "../components/MapBox";
import type { SrcDstCoords } from "../components/RouteModal";
import { API_ENDPOINTS, BASE_URL } from "./apiConfig";

export type RouteSegmentType = {
    /** Segment starting latitude and longitude coordinates. */
    src_coord: [number, number],
    /** Segment ending latitude and longitude coordinates. */
    dst_coord: [number, number],
    /** Street name. */
    street_name: string,
    /** Average speed of segment in km/h. */
    speed_kph: number,
    /** Total travel time of segment in seconds. */
    travel_time_s: string,
    /** Total length of segment in metres. */
    length_m: number,
    /** List of all latitude and longitude coordinates that make up the segment. */
    lat_long_coords: [number, number][]
}

// Function to send POST request to perform pathfinding on backend using A* star search
// and return list of RouteSegmentType.
export function apiCalcRoute(srcCoords: GeoCoord, dstCoords: GeoCoord)
{
    const jsonObj: SrcDstCoords = {
        "src": {
            "lat": srcCoords.lat,
            "long": srcCoords.long
        },
        "dst": {
            "lat": dstCoords.lat,
            "long": dstCoords.long
        }
    }

    const response = fetch(
        BASE_URL + API_ENDPOINTS.calc_route_v1,
        {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(jsonObj)
        }
    );

    return response;
}