from fastapi import APIRouter, Request, status
from fastapi.concurrency import run_in_threadpool
from sklearn.neighbors import BallTree
from pydantic import BaseModel, Field
import numpy as np

router = APIRouter(prefix="/api/v1")

# Pydantic models for geographical coordinates.
class Coordinate(BaseModel):
    lat: float = Field(strict=True, ge=-90.0, le=90.0)
    long: float = Field(strict=True, ge=-180.0, le=180.0)

class GeoCoords(BaseModel):
    src: Coordinate
    dst: Coordinate

@router.post("/route", status_code=status.HTTP_200_OK)
async def pathfind(
    request: Request,
    coords: GeoCoords
):
    """
    Calculate the shortest route between source and destination geographical coordinates.

    Parameters:
        coords (GeoCoords): Request body to contain source and destination lat/long coordinates.
    """

    # Get necessary variables from app state.
    all_node_ids: np.ndarray = request.app.state.all_node_ids
    ball_tree: BallTree = request.app.state.ball_tree
    graph_obj = request.app.state.graph_obj

    # Get the nearest nodes IDs of source and destination geographical coordinates.
    coords_rad = np.radians([
        [coords.src.lat, coords.src.long], 
        [coords.dst.lat, coords.dst.long]
    ])

    dists_rad, idxs = ball_tree.query(coords_rad)

    src_node_id = int(all_node_ids[idxs[0, 0]])
    dst_node_id = int(all_node_ids[idxs[1, 0]])

    # Call the A* searching algorithm on Rust backend and return list of Edge objects.
    shortest_route = await run_in_threadpool(graph_obj.pathfind, src_node_id, dst_node_id)

    if shortest_route is not None:

        # Create JSON route.
        json_route = route_to_json(shortest_route)

        return json_route

def route_to_json(shortest_route: list) -> list[dict]:
    """
    Convert the list of Edge objects to JSON list.
    """
    json_route: list = []
    for entry in shortest_route:
        json_entry = {
            "src_coord": entry.src_coord,
            "dst_coord": entry.dst_coord,
            "street_name": entry.street_name,
            "speed_kph": entry.speed_kph,
            "travel_time_s": entry.travel_time_s,
            "length_m": entry.length_m,
            "lat_long_coords": entry.lat_long_coords
        }

        json_route.append(json_entry)

    json_route_compressed = deduplicate_json_route(json_route)

    return json_route_compressed
    
def deduplicate_json_route(json_route: list[dict]) -> list[dict]:
    """
    Reduce number of entries in JSON route by combining adjacent entries 
    with the same street name.
    """
    json_route_compressed: list = []
    count = 1 # Required for calculating average speed_kph.

    for i, entry in enumerate(json_route, 1):
        if not json_route_compressed:
            json_route_compressed.append(entry)
        else:
            latest_entry = json_route_compressed[-1]
            if entry["street_name"] == latest_entry["street_name"] or \
                entry["street_name"] == "N/A" or latest_entry["street_name"] == "N/A":

                # Update all the attributes of the latest recorded JSON entry if current 
                # entry has same street name.
                latest_entry["dst_coord"] = entry["dst_coord"] # Set new destination coordinate.
                latest_entry["speed_kph"] += entry["speed_kph"] # Increment speed km/h.
                latest_entry["travel_time_s"] += entry["travel_time_s"] # Increment travel time in secs.
                latest_entry["length_m"] += entry["length_m"] # Increment road length in metres.
                latest_entry["lat_long_coords"].extend(entry["lat_long_coords"]) # Append lat/long road coordinates.

                # If latest entry is "N/A", replace it with current entry name if current name isn't N/A.
                if latest_entry["street_name"] == "N/A" and entry["street_name"] != "N/A":
                    latest_entry["street_name"] = entry["street_name"]
                    
                count += 1

                # Calculate average of speed_kph if last entry.
                if i == len(json_route):
                    latest_entry["speed_kph"] /= count
            else:
                # Calculate average of speed_kph.
                latest_entry["speed_kph"] /= count
                # Append JSON entry to JSON list if new street name encountered.
                json_route_compressed.append(entry)
                count = 1

    return json_route_compressed