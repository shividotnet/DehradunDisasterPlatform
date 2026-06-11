import osmnx as ox

graph = ox.load_graphml(
    "backend/data/dehradun_roads.graphml"
)

nodes, edges = ox.graph_to_gdfs(graph)

edges.to_file(
    "backend/data/dehradun_roads.geojson",
    driver="GeoJSON"
)

print("GeoJSON created")