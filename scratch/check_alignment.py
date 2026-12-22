from PIL import Image, ImageDraw
import json, re

# Load satellite image
img = Image.open(r'C:\Users\fkaus\.gemini\antigravity-ide\brain\d53d7a08-d9b1-4359-aeca-7ef09d711916\.user_uploaded\media_1788715043466.jpg').convert('RGB')
w, h = img.size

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

# Inverse affine transform to project (lat, lng) back to image (x, y)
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

# Draw graph edges in red on top of image
overlay = img.copy()
draw = ImageDraw.Draw(overlay)

for e in edges:
    if e['from'] in all_nodes and e['to'] in all_nodes:
        n1 = all_nodes[e['from']]
        n2 = all_nodes[e['to']]
        p1 = to_xy(n1['lat'], n1['lng'])
        p2 = to_xy(n2['lat'], n2['lng'])
        draw.line([p1, p2], fill=(255, 0, 0), width=3)

for nid, n in all_nodes.items():
    p = to_xy(n['lat'], n['lng'])
    r = 4 if nid.startswith('bp_') else 6
    color = (255, 255, 0) if nid.startswith('bp_') else (0, 255, 0)
    draw.ellipse([p[0]-r, p[1]-r, p[0]+r, p[1]+r], fill=color, outline=(0, 0, 0))

overlay.save('scratch/graph_overlay.png')
print('Overlay saved to scratch/graph_overlay.png')
