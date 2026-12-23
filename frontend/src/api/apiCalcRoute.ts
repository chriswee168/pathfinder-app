import type { GeoCoord } from "../components/MapBox";
import type { SrcDstCoords } from "../components/RouteModal";
import { API_ENDPOINTS, BASE_URL } from "./apiConfig";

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