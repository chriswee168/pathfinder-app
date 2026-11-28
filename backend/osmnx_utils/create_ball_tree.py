from sklearn.neighbors import BallTree
import numpy as np

def create_ball_tree(graph_dict: dict) -> tuple[np.ndarray, BallTree]:
    """
    Function to create ball tree which is required to obtain the
    nearest node ID given latitude and longtitude.

    Parameters:
        graph_dict (dict): Graph dictionary containing nodes and their edges.
    Returns:
        all_node_ids (np.ndarray): All node IDs as numpy array.
        ball_tree (BallTree): Ball tree for lat/long coordinates (radians).
    """
    all_node_ids: list[int] = []
    all_coords: list[list] = []
    for node_id, vals in graph_dict.items():
        all_node_ids.append(node_id)
        all_coords.append([vals["lat"], vals["long"]])

    all_node_ids = np.array(all_node_ids, dtype=np.int64)
    all_coords = np.radians(all_coords)
    
    ball_tree = BallTree(all_coords, metric="haversine")

    return all_node_ids, ball_tree