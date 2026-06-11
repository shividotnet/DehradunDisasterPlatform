import os
import osmnx as ox

place = "Dehradun, Uttarakhand, India"

print("Downloading road network...")

graph = ox.graph_from_place(
    place,
    network_type="drive"
)

os.makedirs("backend/data", exist_ok=True)

output_file = "backend/data/dehradun_roads.graphml"

ox.save_graphml(
    graph,
    filepath=output_file
)

print(f"Saved to: {output_file}")