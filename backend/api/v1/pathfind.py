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

    