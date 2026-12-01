from fastapi import APIRouter, Request, status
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
def pathfind(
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
    shortest_route = graph_obj.pathfind(src_node_id, dst_node_id)

    return {"dist_rad": dists_rad.tolist(), "src_id": src_node_id, "dst_id": dst_node_id}