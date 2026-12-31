use std::{fs::File, io::BufReader};

use pyo3::prelude::*;

use crate::graph::{pathfinding::a_star_search, types::{Edge, GraphMap}};

// Graph struct containing graph hashmap.
#[pyclass]
pub struct Graph
{
    graph_hashmap: GraphMap
}
/// Methods for Graph struct.
#[pymethods]
impl Graph
{
    #[new]
    pub fn new(mpk_path: String) -> Self
    {
        let graph_hashmap: GraphMap = load_from_mpk(mpk_path);
        return Graph { graph_hashmap };
    }

    /// Main function to perform A* search to obtain shortest route between start and end node ID if exists.
    fn pathfind(&self, py: Python<'_>, start_node_id: i64, end_node_id: i64) -> PyResult<Option<Vec<Edge>>>
    {
        if self.graph_hashmap.contains_key(&start_node_id) && 
            self.graph_hashmap.contains_key(&end_node_id)
        {
            let shortest_route: Option<Vec<Edge>> = py.detach(
                || a_star_search(start_node_id, end_node_id, &self.graph_hashmap)
            );

            return Ok(shortest_route);
        }
        else
        {
            return Ok(None);
        }
    }

    fn display(&self)
    {
        println!("{:?}", self.graph_hashmap);
    }
}

/// Load map graph from MessagePack file.
fn load_from_mpk(mpk_path: String) -> GraphMap
{
    let file: File = File::open(mpk_path).unwrap();
    let reader: BufReader<File> = BufReader::new(file);
    let graph_hashmap: GraphMap = rmp_serde::from_read(reader).unwrap();

    return graph_hashmap;
}