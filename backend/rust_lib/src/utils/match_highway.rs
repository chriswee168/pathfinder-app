/// Get float value based on highway type.
pub fn match_highway(highway_str: &str) -> f32
{
    // Split highway string if joined with forward slash.
    let highways: Vec<&str> = highway_str.split('/').collect();
    let mut total_value: f32 = 0.0;
    for highway in &highways
    {
        let value: f32 = match *highway
        {
            "motorway" | "motorway_link" => 0.0,
            "trunk" | "trunk_link" => 1.0,
            "primary" | "primary_link" => 2.0,
            "secondary" | "secondary_link" => 3.0,
            "tertiary" | "tertiary_link" => 4.0,
            "unclassified" => 5.0,
            "residential" => 6.0,
            "living_street" => 7.0,
            "road" => 8.0,
            "service" => 9.0,
            _ => 10.0
        };

        total_value += value;
    }

    return total_value / (highways.len() as f32);
}
