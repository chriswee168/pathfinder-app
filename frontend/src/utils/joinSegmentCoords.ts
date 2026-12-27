import type { RouteSegmentDetails } from "../components/RouteSegment";

/** Join coordinates of all segments into one long array of coordinates. */
export function joinSegmentCoords(
    routeSegmentDetails: RouteSegmentDetails[]
)
{
    const latLongList: number[][] = [];

    for (const segment of routeSegmentDetails)
    {
        if (segment.lat_long_coords !== undefined)
        for (const coord of segment.lat_long_coords)
        {
            latLongList.push(coord);
        }
    }

    return latLongList
}