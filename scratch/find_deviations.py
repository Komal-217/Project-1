import os, sys, json, re, math
from PIL import Image, ImageFilter

mask = Image.open('scratch/blue_mask.png').convert('L')
w, h = mask.size
dilated = mask.filter(ImageFilter.MaxFilter(9))
dilated_pix = dilated.load()

# Load graph
with open('js/data/graph.js', 'r', encoding='utf-8') as f:
    text = f.read()

nodes_match = re.search(r'const pathNodes = (\{[\s\S]*?\});', text)
edges_match = re.search(r'const edges = (\[[\s\S]*?\]);', text)

clean_nodes = re.sub(r'//[^\n]*', '', nodes_match.group(1))
clean_nodes = re.sub(r'(?<=[{,\n])\s*([a-zA-Z0-9_]+)\s*:', r' "\1":', clean_nodes)
clean_nodes = re.sub(r',\s*([\]}])', r'\1', clean_nodes)
path_nodes = json.loads(clean_nodes)

with open('js/data/locations.js', 'r', encoding='utf-8') as f:
    loc_text = f.read()
loc_json = loc_text.split('const campusLocations = ')[1].strip().rstrip(';')
loc_json = re.sub(r'^\s*//.*$', '', loc_json, flags=re.MULTILINE)
loc_json = re.sub(r'(?<=[{,\n])\s*([a-zA-Z0-9_]+)\s*:', r' "\1":', loc_json)
loc_data = json.loads(loc_json)

all_nodes = {l['id']: {'lat': l['lat'], 'lng': l['lng']} for l in loc_data}
all_nodes.update(path_nodes)

clean_edges = re.sub(r'//[^\n]*', '', edges_match.group(1))
clean_edges = re.sub(r'(?<=[{,\n])\s*([a-zA-Z0-9_]+)\s*:', r' "\1":', clean_edges)
clean_edges = re.sub(r',\s*([\]}])', r'\1', clean_edges)
edges = json.loads(clean_edges)

al = 1.30079941e-05
bl = -7.07193681e-07
cl = 80.01674548
ad = 9.04449910e-07
bd = -1.23834657e-05
cd = 23.17965520
det = al * bd - bl * ad

def to_xy(lat, lng):
    dlng = lng - cl
    dlat = lat - cd
    x = (bd * dlng - bl * dlat) / det
    y = (-ad * dlng + al * dlat) / det
    return (int(round(x)), int(round(y)))

bad_edges = []
for e in edges:
    if e['from'] in all_nodes and e['to'] in all_nodes:
        n1 = all_nodes[e['from']]
        n2 = all_nodes[e['to']]
        p1 = to_xy(n1['lat'], n1['lng'])
        p2 = to_xy(n2['lat'], n2['lng'])
        
        off_count = 0
        for step in range(11):
            t = step / 10.0
            x = int(round(p1[0] * (1-t) + p2[0] * t))
            y = int(round(p1[1] * (1-t) + p2[1] * t))
            if 0 <= x < w and 0 <= y < h:
                if dilated_pix[x, y] == 0:
                    off_count += 1
            else:
                off_count += 1
        if off_count > 2:
            bad_edges.append((e['from'], e['to'], off_count, p1, p2))

print(f'Total edges: {len(edges)}, Edges deviating from blue paths: {len(bad_edges)}')
for f_node, t_node, count, p1, p2 in bad_edges:
    print(f'  {f_node:22s} -> {t_node:22s}: {count}/10 off path, p1={p1}, p2={p2}')
