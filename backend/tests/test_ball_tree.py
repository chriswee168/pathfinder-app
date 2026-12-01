from sklearn.neighbors import BallTree
import pickle
import numpy as np

def test_ball_tree():
    """
    Test ball tree query.
    """
    lat = -32.038817
    long = 115.939549
    balltree_path = "maps/perth/balltree.pkl"
    coords_rad = np.radians([[lat, long]])

    with open(balltree_path, "rb") as f:
        balltree_dict = pickle.load(f)

    balltree: BallTree = balltree_dict["tree"]
    node_ids: np.ndarray = balltree_dict["node_ids"]
    index: int = balltree.query(coords_rad, k=1, return_distance=False)[0, 0]

    assert 243182827 == node_ids[index]