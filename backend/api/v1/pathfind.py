from fastapi import APIRouter, Request, status
from sklearn.neighbors import BallTree
import numpy as np

router = APIRouter(prefix="/api/v1")

@router.get("/route", status_code=status.HTTP_200_OK)
def pathfind(
    start_lat: float,
    start_long: float,
    end_lat: float,
    end_long: float
):
    """
    Calculate map route between start and end geographical coordinates.

    Parameters:
        start_lat (float): Starting latitude.
        start_long (float): Starting longitude.
        end_lat (float): Ending latitude.
        end_long (float): Ending longitude.
    """

    # Get necessary variables from app state.
    all_node_ids: np.ndarray = request.app.state.all_node_ids
    ball_tree: BallTree = request.app.state.ball_tree
    graph_obj = request.app.state.graph_obj

    