"""Draw the small map that closes each chapter of the A5 book, as map/local/<place>.svg.

    uv run --no-project --with mapbox-vector-tile --with shapely --with contourpy --with numpy --with pillow \
        python scripts/local-maps.py sights.json cache/ [place ...]

sights.json: [{id, zone, sights: [{ll: [lat, lon]}]}], the numbered sights in the order of the book.
Streets, water and names come from OpenStreetMap through OpenFreeMap, relief from the Terrarium elevation tiles.
Run it again when a sight is added, moved or renumbered. The numbers are part of the drawing.
"""
import io, json, math, os, sys, urllib.request
import numpy as np, mapbox_vector_tile, contourpy
from PIL import Image
from shapely.geometry import shape, box, LineString, MultiLineString, Point
from shapely.ops import linemerge, unary_union

W, H = 1205, 1290  # tenths of a printed millimetre
R = 6378137
ZONE = {"hot": "#c4461a", "mild": "#56762a", "cool": "#26667b", "cold": "#4b4a80"}
# Sights to keep inside the frame. The others get an arrow and a distance at the edge.
INSIDE = {"barichara": [1,2,3,4,5,6,8], "barranquilla": [1,5,6,7], "bogota": [1,2,4,6,7,8,9,10], "bucaramanga": [1,2,3,4],
          "cartagena": [1,2,3,4,5,6,7,9,10], "medellin": [1,2,3,4,5,6,7,8,9], "cuenca": [1,2,3,4,5,6,7,8,9],
          "latacunga": [1,2,3,5], "cajas": [1,2,3,4,6], "filandia": [1,2,3,4,5,6]}
# Points the guide does not locate, and stops that share an address.
EXTRA = {"quito": {4: (-.19046, -78.469), 8: (-.22141, -78.51602)}, "barichara": {2: (6.63574, -73.22344)}, "medellin": {10: (6.2817, -75.5027)},
         "chicamocha": {5: (6.7559, -73.10182)}, "zipaquira": {k: (5.0188, -74.0092) for k in (2, 3, 4, 5)},
         "ingapirca": {3: (-2.5397, -78.87484), 5: (-2.5397, -78.87484)}, "cotopaxi": {6: (-.56348, -78.44324)},
         "otavalo": {3: (.303, -78.364)}, "quilotoa": {6: (-.8648, -78.9152)}}
RELIEF = {"barichara","chicamocha","cocora","guatape","villa-de-leyva","cajas","cotopaxi","ingapirca","otavalo","quilotoa","salento","filandia","bogota","tababela","quito","medellin"}
INTERVAL = {"cajas": 100, "cotopaxi": 100, "quilotoa": 100, "otavalo": 200, "chicamocha": 100, "villa-de-leyva": 100, "tababela": 100, "quito": 50, "medellin": 50, "bogota": 50}

mx = lambda lon: math.radians(lon) * R
my = lambda lat: math.asinh(math.tan(math.radians(lat))) * R

def fetch(url, path):
    if not os.path.exists(path):
        os.makedirs(os.path.dirname(path), exist_ok=True)
        try: data = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "local-map-script/1.0"}), timeout=60).read()
        except urllib.error.HTTPError as e:
            if e.code != 404: raise
            data = b""
        open(path, "wb").write(data)
    return open(path, "rb").read()

def tiles(z, x0, y0, x1, y1):
    n, half = 2 ** z, math.pi * R
    size = 2 * half / n
    for tx in range(int((x0 + half) / size), int((x1 + half) / size) + 1):
        for ty in range(int((half - y1) / size), int((half - y0) / size) + 1):
            yield tx, ty, tx * size - half, half - ty * size, size

def draw(place, template, cache):
    pid, zone = place["id"], ZONE[place["zone"]]
    spots = {i + 1: tuple(s["ll"]) for i, s in enumerate(place["sights"]) if s.get("ll")}
    spots.update(EXTRA.get(pid, {}))
    P = {k: (mx(lon), my(lat)) for k, (lat, lon) in spots.items()}
    k0 = 1 / math.cos(math.radians(next(iter(spots.values()))[0]))  # Mercator metres in a metre
    inside = [k for k in INSIDE.get(pid, P) if k in P]
    xs, ys = [P[k][0] for k in inside], [P[k][1] for k in inside]
    cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
    w = max((max(xs) - min(xs)) * 1.3, (max(ys) - min(ys)) * 1.24 * W / H, 1000 * k0)
    s = W / w
    x0, x1, y0, y1 = cx - w / 2, cx + w / 2, cy - w * H / W / 2, cy + w * H / W / 2
    X, Y = lambda u: (u - x0) * s, lambda v: (y1 - v) * s
    km = w / k0 / 1000
    z = 14 if km < 6 else 13 if km < 11 else 12 if km < 24 else 11
    frame = box(0, 0, W, H)
    layers = {}
    for tx, ty, ox, oy, size in tiles(z, x0, y0, x1, y1):
        data = fetch(template.format(z=z, x=tx, y=ty), f"{cache}/{z}-{tx}-{ty}.pbf")
        if not data: continue
        for name, layer in mapbox_vector_tile.decode(data, default_options={"y_coord_down": True}).items():
            e = layer["extent"]
            for f in layer["features"]:
                try: g = shape(f["geometry"])
                except Exception: continue
                from shapely.affinity import affine_transform
                q = size / e * s
                g = affine_transform(g, [q, 0, 0, q, X(ox), Y(oy)])
                if not g.is_valid: g = g.buffer(0)
                tile = box(X(ox), Y(oy), X(ox + size), Y(oy - size))
                if g.geom_type != "Point" and g.geom_type != "MultiPoint": g = g.intersection(tile)
                if g.intersects(frame): layers.setdefault(name, []).append((g, f["properties"]))
    out = []
    num = lambda v: f"{v:.1f}".rstrip("0").rstrip(".")
    def d(g, close=False):
        parts = getattr(g, "geoms", [g]); r = []
        for p in parts:
            if p.is_empty: continue
            if p.geom_type == "Polygon":
                for ring in [p.exterior, *p.interiors]: r.append("M" + "L".join(num(a) + " " + num(b) for a, b in ring.coords[:-1]) + "Z")
            elif p.geom_type == "LineString": r.append("M" + "L".join(num(a) + " " + num(b) for a, b in p.coords))
        return "".join(r)
    def area(items, fill, least=60, extra=""):
        if not items: return
        g = unary_union([i.buffer(.4) for i in items]).intersection(frame).simplify(.8)
        g = [p for p in getattr(g, "geoms", [g]) if p.geom_type == "Polygon" and p.area > least]
        if g: out.append(f'<path d="{"".join(map(d, g))}" fill="{fill}"{extra}/>')
    def lines(items, color, width, extra="", least=12):
        flat = [l for i in items for l in getattr(i, "geoms", [i]) if l.geom_type == "LineString" and l.length > 0]
        if not flat: return
        g = linemerge(MultiLineString(flat)) if len(flat) > 1 else flat[0]
        g = [l.intersection(frame).simplify(.7) for l in getattr(g, "geoms", [g]) if l.length > least]
        path = "".join(d(l) for l in g if not l.is_empty)
        if path: out.append(f'<path d="{path}" fill="none" stroke="{color}" stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round"{extra}/>')
    get = lambda name, test=lambda p: True: [g for g, p in layers.get(name, []) if test(p)]
    area(get("landcover", lambda p: p.get("class") in ("wood", "forest")), "#e6ecdc", 200)
    area(get("park", lambda p: p.get("class") in ("national_park", "nature_reserve", "national_reserve") or km > 9), "#e6ecdc", 200)
    area(get("landcover", lambda p: p.get("subclass") in ("park", "garden", "golf_course")), "#e6ecdc", 60)
    area(get("landcover", lambda p: p.get("class") == "ice"), "#dfe9ee", 50)
    area(get("landuse", lambda p: p.get("class") in ("residential", "suburb", "neighbourhood")) if km > 6 else [], "#efeeea", 200)
    if pid in RELIEF:
        ez = 13 if km < 14 else 12 if km < 26 else 11
        T = list(tiles(ez, x0, y0, x1, y1)); txs, tys = sorted({t[0] for t in T}), sorted({t[1] for t in T})
        grid = np.zeros((256 * len(tys), 256 * len(txs)))
        for tx, ty, ox, oy, size in T:
            a = np.asarray(Image.open(io.BytesIO(fetch(f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{ez}/{tx}/{ty}.png", f"{cache}/e{ez}-{tx}-{ty}.png"))).convert("RGB")).astype(float)
            j, i = tys.index(ty), txs.index(tx)
            grid[j*256:j*256+256, i*256:i*256+256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
        for _ in range(3): grid[1:-1, 1:-1] = (grid[1:-1, 1:-1] * 2 + grid[:-2, 1:-1] + grid[2:, 1:-1] + grid[1:-1, :-2] + grid[1:-1, 2:]) / 6
        ox, oy, size = min(t[2] for t in T), max(t[3] for t in T), T[0][4]
        gx = [X(ox + (i + .5) * size / 256) for i in range(grid.shape[1])]; gy = [Y(oy - (j + .5) * size / 256) for j in range(grid.shape[0])]
        step = INTERVAL.get(pid, 20); gen = contourpy.contour_generator(gx, gy, grid)
        for major in (False, True):
            L = [LineString(c) for h in range(int(grid.min() // step * step), int(grid.max()) + step, step) if (h % (step * 5) == 0) == major for c in gen.lines(h) if len(c) > 1]
            lines(L, "#d8c9ae", 1.6 if major else .9, least=60)
    lines(get("waterway", lambda p: p.get("class") in ("river", "canal") or km < 7), "#8dbac6", 2.6 if km > 6 else 3.4, least=30)
    area(get("water"), "#c5dee4", 15, ' stroke="#7fb0bd" stroke-width="1.2"')
    road = lambda *c: get("transportation", lambda p: p.get("class") in c)
    if km < 9: lines(road("minor", "service") if km < 3 else road("minor"), "#dcdfdc", 5 if km < 2.6 else 3.2 if km < 5 else 1.8)
    if km < 9 or pid in ("cocora", "cajas", "quilotoa", "cotopaxi", "otavalo", "ingapirca", "chicamocha"): lines(road("path", "track"), "#b7b0a0", 1.6, ' stroke-dasharray="5 5"', 25)
    lines(road("tertiary"), "#cfd3cf", 7 if km < 2.6 else 5 if km < 9 else 3)
    big = road("secondary", "primary", "trunk", "motorway")
    lines(big, "#a9afab", 11 if km < 2.6 else 8 if km < 9 else 6); lines(big, "#f6ead0", 8 if km < 2.6 else 5.4 if km < 9 else 3.6)
    lines(road("rail"), "#8a908d", 1.6, ' stroke-dasharray="9 5"', 30)
    lines(get("transportation", lambda p: p.get("class") in ("aerialway", "transit") and p.get("subclass") in ("gondola", "cable_car", "mixed_lift")), "#182c2b", 2.2, ' stroke-dasharray="2 6"', 20)
    # numbered places: merge the shared ones, push the close ones apart
    groups = {}
    for k in sorted(P): groups.setdefault((round(X(P[k][0]) / 6), round(Y(P[k][1]) / 6)), []).append(k)
    pins, away = [], []
    for ks in groups.values():
        px, py = X(P[ks[0]][0]), Y(P[ks[0]][1])
        # barranquilla's three parades share one avenue; every other group is a single address
        runs = f"{ks[0]}–{ks[-1]}" if len(ks) > 2 and ks[-1] - ks[0] == len(ks) - 1 else "·".join(map(str, ks))
        (pins if 30 < px < W - 30 and 30 < py < H - 30 else away).append([runs, px, py, px, py, 27 + 11 * (len(runs) - 1) * (len(runs) > 2)])
    for _ in range(300):
        for i, a in enumerate(pins):
            for b in pins[i + 1:]:
                dx, dy = b[3] - a[3], b[4] - a[4]; dist = math.hypot(dx, dy) or .1; need = (a[5] + b[5]) + 5
                if dist < need:
                    if dist < 1: dx, dy, dist = 1, .3, 1
                    m = (need - dist) / 2 / dist; a[3] -= dx * m; a[4] -= dy * m; b[3] += dx * m; b[4] += dy * m
    taken = [box(p[3] - p[5] - 4, p[4] - 31, p[3] + p[5] + 4, p[4] + 31) for p in pins] + [box(20, H - 95, 330, H), box(W - 95, 0, W, 130)]
    edge = []
    for runs, px, py, *_ in away:
        a = math.atan2(py - H / 2, px - W / 2); f = min((W / 2 - 75) / abs(math.cos(a) or 1e-9), (H / 2 - 60) / abs(math.sin(a) or 1e-9))
        ex, ey = W / 2 + math.cos(a) * f, H / 2 + math.sin(a) * f
        if ex < 400 and ey > H - 190: ey = H - 190
        dist = math.hypot(px - W / 2, py - H / 2) / s / k0 / 1000
        while any(math.hypot(ex - e[1], ey - e[2]) < 75 for e in edge): ey += 20 if ey < H / 2 else -20
        edge.append((runs, ex, ey, a, dist)); taken.append(box(ex - 75, ey - 60, ex + 75, ey + 70))
    # names, most important first
    names = []
    def label(x, y, text, size, color, weight=520, spacing=0, turn=0, italic=False, anchor="middle"):
        half = len(text) * (size * .27 + spacing / 2) + 4
        a = box(x - half, y - size * .62, x + half, y + size * .5) if anchor == "middle" else box(x, y - size * .62, x + 2 * half, y + size * .5)
        if turn:
            from shapely.affinity import rotate; a = rotate(a, turn, origin=(x, y))
        if not frame.buffer(-14).contains(a) or any(a.intersects(t) for t in taken): return False
        taken.append(a)
        t = text.replace("&", "&amp;")
        names.append(f'<text x="{num(x)}" y="{num(y + size * .32)}" font-size="{size}" font-weight="{weight}" fill="{color}"' + (f' text-anchor="{anchor}"' if anchor == "middle" else "") + (f' letter-spacing="{spacing}"' if spacing else "") + (f' transform="rotate({num(turn)} {num(x)} {num(y)})"' if turn else "") + (' font-style="italic"' if italic else "") + f">{t}</text>")
        return True
    points = lambda name: sorted(((g.geoms[0] if hasattr(g, "geoms") else g, p) for g, p in layers.get(name, [])), key=lambda t: t[1].get("rank", 99))
    order = {"city": 0, "town": 1, "village": 2, "suburb": 3, "hamlet": 4, "neighbourhood": 5, "quarter": 5}
    seen = set()
    for g, p in sorted(points("place"), key=lambda t: (order.get(t[1].get("class"), 9), t[1].get("rank", 99))):
        c, n = p.get("class"), p.get("name", "")
        if c not in order or n in seen or len(n) > 26: continue
        if c in ("neighbourhood", "quarter", "suburb") and km > 9: continue
        big = c in ("city", "town")
        for dx, dy in ((0, 0), (0, -45), (0, 45), (70, 0), (-70, 0)):
            if label(g.x + dx, g.y + dy, n.upper() if big else n, 27 if big else 24, "#3b4a47", 640 if big else 540, 2.5 if big else 0): seen.add(n); break
        if len(seen) > (14 if km < 9 else 20): break
    for g, p in points("mountain_peak"):
        n = p.get("name", "")
        if not n or n in seen or km < 1.5 or len(names) > 30: continue
        spot = box(g.x - 20, g.y - 16, g.x + 20, g.y + 8)
        if any(spot.intersects(t) for t in taken): continue
        if label(g.x, g.y + 24, n + (f' {p["ele"]:,} m' if p.get("ele") else ""), 22, "#7a5a32", 540): seen.add(n); taken.append(spot); names.append(f'<path d="M{num(g.x)} {num(g.y - 9)}l9 15h-18z" fill="#7a5a32"/>')
    water = {}
    for g, p in layers.get("water_name", []) + [w for w in layers.get("waterway", []) if km < 7 or w[1].get("class") == "river"]:
        n = p.get("name", "")
        if n and len(n) < 30: water.setdefault(n, []).append(g)
    def along(items, least):
        flat = [l for i in items for l in getattr(i, "geoms", [i]) if l.geom_type == "LineString"]
        if not flat: return
        g = linemerge(MultiLineString(flat)) if len(flat) > 1 else flat[0]
        g = max(getattr(g, "geoms", [g]), key=lambda l: l.length).intersection(frame)
        g = max(getattr(g, "geoms", [g]), key=lambda l: l.length)
        if g.is_empty or g.geom_type != "LineString" or g.length < least: return
        for t in (.5, .35, .65, .22, .78):
            a, b = g.interpolate(max(0, g.length * t - least * .4)), g.interpolate(min(g.length, g.length * t + least * .4)); m = g.interpolate(g.length * t)
            # only where the line is nearly straight
            if m.distance(LineString([a, b])) > 7 or a.distance(b) < least * .6: continue
            r = math.degrees(math.atan2(b.y - a.y, b.x - a.x)); r = r - 180 if r > 90 else r + 180 if r <= -90 else r
            yield m.x, m.y, r
    for n, items in water.items():
        pt = [i for i in items if i.geom_type in ("Point", "MultiPoint")]
        if pt:
            q = pt[0].geoms[0] if hasattr(pt[0], "geoms") else pt[0]
            label(q.x, q.y, n, 24, "#2f6f80", 540, italic=False)
        else:
            for x, y, r in along(items, len(n) * 13 + 20) or ():
                if label(x, y - 0, n, 22, "#2f6f80", 540, turn=r): break
    if km < 7:
        streets = {}
        for g, p in layers.get("transportation_name", []):
            n = p.get("name", "")
            if n and p.get("class") in ("primary", "secondary", "tertiary", "trunk", "minor", "path"): streets.setdefault(n, [9, []]); streets[n][1].append(g); streets[n][0] = min(streets[n][0], ("trunk", "primary", "secondary", "tertiary", "minor", "path").index(p["class"]))
        count = 0
        for n, (rank, items) in sorted(streets.items(), key=lambda t: (t[1][0], -sum(i.length for i in t[1][1]))):
            if len(n) > 26 or count > 14: continue
            for x, y, r in along(items, len(n) * 13 + 30) or ():
                if label(x, y, n, 22, "#59635f", 500, turn=r): count += 1; break
    pin = []
    for runs, px, py, qx, qy, r in pins:
        if math.hypot(px - qx, py - qy) > 14: pin.append(f'<path d="M{num(px)} {num(py)}L{num(qx)} {num(qy)}" stroke="{zone}" stroke-width="3"/><circle cx="{num(px)}" cy="{num(py)}" r="6" fill="{zone}" stroke="#fff" stroke-width="2"/>')
    for runs, px, py, qx, qy, r in pins:
        pin.append(f'<rect x="{num(qx - r)}" y="{num(qy - 27)}" width="{num(2 * r)}" height="54" rx="27" fill="{zone}" stroke="#fff" stroke-width="4"/><text x="{num(qx)}" y="{num(qy + 11)}" font-size="31" font-weight="700" fill="#fff" text-anchor="middle">{runs}</text>')
    for runs, ex, ey, a, dist in edge:
        ax, ay = ex + math.cos(a) * 46, ey + math.sin(a) * 46
        pin.append(f'<path transform="translate({num(ax)} {num(ay)}) rotate({num(math.degrees(a))})" d="M-10-13 12 0-10 13z" fill="{zone}"/><circle cx="{num(ex)}" cy="{num(ey)}" r="27" fill="#fff" stroke="{zone}" stroke-width="4"/><text x="{num(ex)}" y="{num(ey + 11)}" font-size="31" font-weight="700" fill="{zone}" text-anchor="middle">{runs}</text>'
                   f'<text class="n" x="{num(ex)}" y="{num(ey + 52 if ey < H - 90 else ey - 38)}" font-size="23" font-weight="600" fill="{zone}" text-anchor="middle">{dist:.0f} km</text>')
    bar = max(b for b in (.1, .2, .5, 1, 2, 5, 10) if b * 1000 * k0 * s < 300)
    bw = bar * 1000 * k0 * s
    furniture = (f'<path d="M34 {H-34}v-12M34 {H-40}h{num(bw)}v-6v12" fill="none" stroke="#182c2b" stroke-width="3"/><text class="n" x="34" y="{H-58}" font-size="24" font-weight="600" fill="#182c2b">{f"{bar:g} km" if bar >= 1 else f"{bar*1000:.0f} m"}</text>'
                 f'<path d="M{W-46} 92V40m-13 17 13-20 13 20" fill="none" stroke="#182c2b" stroke-width="3.4"/><text class="n" x="{W-46}" y="120" font-size="25" font-weight="700" fill="#182c2b" text-anchor="middle">N</text>')
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" data-missing="{" ".join(str(k) for k in range(1, len(place["sights"]) + 1) if k not in P)}" font-family="Archivo,sans-serif"><style>.names text,.n{{paint-order:stroke;stroke:#fff;stroke-width:6px;stroke-linejoin:round}}</style>'
           + f'<rect width="{W}" height="{H}" fill="#fbfaf6"/>' + "".join(out) + '<g class="names">' + "".join(names) + "</g>" + "".join(pin) + furniture + f'<rect x="1" y="1" width="{W-2}" height="{H-2}" fill="none" stroke="#9fb0ac" stroke-width="2"/></svg>')
    open(f"map/local/{pid}.svg", "w").write(svg)
    print(pid, f"{km:.1f} km", "z", z, len(svg) // 1024, "KB", "missing", [k for k in range(1, len(place["sights"]) + 1) if k not in P])

places, cache, *only = sys.argv[1:]
template = json.load(urllib.request.urlopen(urllib.request.Request("https://tiles.openfreemap.org/planet", headers={"User-Agent": "local-map-script/1.0"})))["tiles"][0]
for place in json.load(open(places)):
    if not only or place["id"] in only: draw(place, template, cache)
