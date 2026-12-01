from osmnx_utils.create_ball_tree import create_ball_tree
from sklearn.neighbors import BallTree
import pickle
import osmnx as ox
import yaml
import os
import msgpack
import numpy as np

def download_graph(graph_config_path: str) -> tuple[str, np.ndarray, BallTree]:
    """
    Function to download a new OpenStreetMap graph or load an existing one.

    Parameters:
        graph_config_path (str): Path to YAML graph configuration file.
    
    Returns:
        graph_path (str): File path to graph as MessagePack file.
        all_node_ids (np.ndarray): Numpy array of all node IDs.
        ball_tree (BallTree): BallTree used to obtain nearest node ID given lat/long coordinates.
    """

    with open(graph_config_path, "r") as f:
        graph_config = yaml.safe_load(f)

    map_dir_path: str = graph_config["map_dir_path"]
    graph_name: str = graph_config["osmnx_graph_name"]
    network_type: str = graph_config["network_type"]
    top_lat: float = graph_config["top_left_geo_coord"]["lat"]
    left_long: float = graph_config["top_left_geo_coord"]["long"]
    bottom_lat: float = graph_config["bottom_right_geo_coord"]["lat"]
    right_long: float = graph_config["bottom_right_geo_coord"]["long"]

    graph_file_name = "graph.mpk"
    balltree_file_name = "balltree.pkl"

    map_dir_path = os.path.join(map_dir_path, graph_name)
    graph_path = os.path.join(map_dir_path, graph_file_name)
    balltree_path = os.path.join(map_dir_path, balltree_file_name)

    if not os.path.exists(map_dir_path):
        os.makedirs(map_dir_path)

    # Download graph and save as dictionary, or load existing graph dictionary from
    # msgpack file.
    if not os.path.exists(graph_path):
        print(
            f"Downloading graph between (lat: {top_lat}, long: {left_long}) and "
            f"(lat: {bottom_lat}, long: {right_long})..."
        )
        graph = ox.graph_from_bbox(
            (left_long, bottom_lat, right_long, top_lat), 
            network_type=network_type
        )

        graph_dict = create_graph_dict(graph)
        
        with open(graph_path, "wb") as f:
            f.write(msgpack.packb(graph_dict))

        print(f"Saved graph to {graph_path}")

        # Save BallTree of lat/long coordinates. Required for getting nearest node IDs given
        # lat/long coordinates.
        all_node_ids, ball_tree = create_ball_tree(graph_dict)
        with open(balltree_path, "wb") as f:
            pickle.dump({"node_ids": all_node_ids, "tree": ball_tree}, f)

    else:
        print(f"Loading ball tree from {balltree_path}")
        with open(balltree_path, "rb") as f:
            balltree_dict = pickle.load(f)
            all_node_ids: np.ndarray = balltree_dict["node_ids"]
            ball_tree: BallTree = balltree_dict["tree"]

    return graph_path, all_node_ids, ball_tree

def create_graph_dict(graph) -> dict:
    """
    Create graph dictionary containing nodes and their edges from OSMnx graph.

    Parameters:
        graph (MultiDiGraph[Any, dict[str, Any], dict[str, Any]]): Graph object.
    
    Returns:
        graph_dict (dict): Graph dictionary containing nodes and their edges.
    """
    graph = ox.routing.add_edge_speeds(graph, fallback=25)
    graph = ox.routing.add_edge_travel_times(graph)

    nodes, edges = ox.graph_to_gdfs(graph)

    # Initialize the graph dictionary.
    graph_dict: dict = {}
    for index, row in nodes.iterrows():
        graph_dict.update({
            index: {
                "lat": row["y"],
                "long": row["x"],
                "edges": []
            }
        })
    
    for index, row in edges.iterrows():
        u = index[0]
        v = index[1]
        key = index[2]
        street_name = row["name"]
        speed_kph = row["speed_kph"]
        travel_time_s = row["travel_time"]
        length_m = row["length"]
        highway = row["highway"]
        geometry = row["geometry"]
        lat_long_coords = [(lat, long) for long, lat in geometry.coords]

        # Convert lists to strings joined with forward slash.
        if isinstance(street_name, list):
            street_name = "/".join(street_name)
        else:
            # If street name not available.
            if not isinstance(street_name, str):
                street_name = "N/A"

        if isinstance(highway, list):
            highway = "/".join(highway)

        # Include source and destination geographical coordinates.
        src_coord = (graph_dict[u]["lat"], graph_dict[u]["long"])
        dst_coord = (graph_dict[v]["lat"], graph_dict[v]["long"])
        
        graph_dict[u]["edges"].append({
            "dst_node_id": v,
            "src_coord": src_coord,
            "dst_coord": dst_coord,
            "street_name": street_name,
            "speed_kph": speed_kph,
            "travel_time_s": travel_time_s,
            "length_m": length_m,
            "highway": highway,
            "lat_long_coords": lat_long_coords
        })

    return graph_dict