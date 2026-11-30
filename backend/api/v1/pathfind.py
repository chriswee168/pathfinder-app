from fastapi import APIRouter, Request, status
from sklearn.neighbors import BallTree
import numpy as np

router = APIRouter(prefix="/api/v1")

@router.get("/route", status_code=status.HTTP_200_OK)
def pathfind(
    request: Request,
    src_lat: float,
    src_long: float,
    dst_lat: float,
    dst_long: float
):
    """
    Calculate the shortest route between source and destination geographical coordinates.

    Parameters:
        src_lat (float): Source latitude.
        src_long (float): Source longitude.
        dst_lat (float): Destination latitude.
        end_long (float): Destination longitude.
    """

    # Get necessary variables from app state.
    all_node_ids: np.ndarray = request.app.state.all_node_ids
    ball_tree: BallTree = request.app.state.ball_tree
    graph_obj = request.app.state.graph_obj

    # Get the nearest nodes IDs of source and destination geographical coordinates.
    coords_rad = np.radians([
        [src_lat, src_long],
        [dst_lat, dst_long]
    ])

    dists_rad, idxs = ball_tree.query(coords_rad)

    src_node_id = int(all_node_ids[idxs[0, 0]])
    dst_node_id = int(all_node_ids[idxs[1, 0]])

    return {"src_id": src_node_id, "dst_id": dst_node_id}