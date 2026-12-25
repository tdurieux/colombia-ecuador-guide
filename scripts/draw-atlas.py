"""Render the print map from Natural Earth boundaries and Mapzen terrain tiles."""
from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path
import subprocess
import sys

import shapefile
from shapely.geometry import LineString, shape, box
import contourpy
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, map_coordinates

ROOT = Path(__file__).resolve().parents[1]
CACHE = Path(sys.argv[1])
CACHE.mkdir(exist_ok=True, parents=True)
BASE = json.loads((ROOT / "basemap.js").read_text().split("const BASE=")[1].strip().rstrip(";"))


def dem(coords):
    zoom, x, y = coords
    path = CACHE / f"{zoom}-{x}-{y}.png"
    if not path.exists():
        url = f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{zoom}/{x}/{y}.png"
        subprocess.run(["curl", "-fsSL", "--retry", "2", url, "-o", str(path)], check=True)
    rgb = np.asarray(Image.open(path), dtype=np.float32)
    return rgb[..., 0]*256 + rgb[..., 1] + rgb[..., 2]/256 - 32768


def elevations(west,north,width,height,res,zoom):
    pixels = 256*2**zoom
    lon = west + np.arange(width*res)/res
    lat = north - np.arange(height*res)/res
    tx = (lon+180)/360 * pixels - .5
    ty = (1-np.arcsinh(np.tan(np.radians(lat)))/np.pi)*(pixels/2) - .5
    cols = range(int(tx.min()/256), int(tx.max()/256)+1)
    rows = range(int(ty.min()/256), int(ty.max()/256)+1)
    with ThreadPoolExecutor(5) as pool:
        grid = list(pool.map(dem, [(zoom,x,y) for y in rows for x in cols]))
    data = np.block([grid[i:i+len(cols)] for i in range(0,len(grid),len(cols))])
    return map_coordinates(data, np.meshgrid(ty-rows.start*256, tx-cols.start*256, indexing="ij"), order=1)


def graphite():
    # 360 samples per degree, close to the native resolution of zoom 9.
    # Work in geographic coordinates so SVG isolines and trip stops register.
    res = 360
    width, height = 18*res,22*res
    z = elevations(-85,15,18,22,res,9)
    coast = CACHE / "ne_10m_land.zip"
    if not coast.exists():
        url = "https://naturalearth.s3.amazonaws.com/10m_physical/ne_10m_land.zip"
        subprocess.run(["curl","-fsSL","--retry","2",url,"-o",str(coast)],check=True)
    mask = Image.new("L",(width,height))
    pen = ImageDraw.Draw(mask)
    frame = box(-85.1,-7.1,-66.9,15.1)
    shore = []
    with shapefile.Reader(str(coast)) as reader:
        for record in reader.iterShapes(bbox=frame.bounds):
            clipped = shape(record.__geo_interface__).intersection(frame)
            for poly in getattr(clipped,"geoms",[clipped]):
                if poly.area < .00045:
                    continue
                x,y = np.array(poly.exterior.coords).T
                points = np.c_[(x+85)*res,(15-y)*res]
                pen.polygon(list(map(tuple,points)),fill=1)
                shore.append(points)
    land = np.asarray(mask,dtype=bool)
    # At book scale retain the shape of the ranges, not each individual gully.
    # Shade the broad surface separately from the edges of the terraces.
    broad = gaussian_filter(z[::4,::4],4.6)
    coords = np.meshgrid(np.arange(height)/4,np.arange(width)/4,indexing="ij")
    surface = map_coordinates(broad,coords,order=3)
    del coords
    hill = gaussian_filter(z,2.1)*.34 + surface*.66
    dy,dx = np.gradient(hill)
    light = np.clip((dy*.74+dx*.67+12)/np.sqrt(dx*dx+dy*dy+17**2),-1,1)
    slope = np.clip(np.hypot(dx,dy)/14,0,1)
    shade = (light-.56)*slope
    # Soft cast shadows on the south-east side of a ridge.
    occlusion = np.zeros_like(z)
    for d in [6,12,20,32,48,72,100,135,175]:
        delta = np.roll(hill,(round(.74*d),round(.67*d)),axis=(0,1))-hill-d*16
        np.maximum(occlusion, np.clip(delta/(250+4*d),0,1),out=occlusion)
    del dx,dy,light,hill,slope
    tone = 175 + 54*np.clip(surface/4100,0,1) + 66*shade - 35*occlusion
    # An embossed edge for every 500 m. Keep the lowlands quiet.
    terrace = np.minimum(surface%500,500-surface%500)
    tone += np.where(surface>250, 14*np.exp(-((terrace/56)**2)),0)
    water = 152 + np.clip(surface/275,-16,0) + 9*shade
    grey = np.where(land,tone,water).clip(41,255).astype(np.uint8)
    rgb = np.stack((grey*.953, grey*.984,grey),axis=2).astype(np.uint8)
    Image.fromarray(rgb).save(ROOT/"map/andes-graphite.jpg",quality=95,subsampling=0)
    # Store only the vertices needed for a smooth printed contour. These are
    # separate vector strokes, so zooming into the PDF never enlarges pixels.
    def path(points):
        vertices = LineString(points).simplify(.78,preserve_topology=False).coords
        return "M" + " ".join(f"{round(x)} {round(y)}" for x,y in vertices)
    parts = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" fill="none" stroke-linejoin="round" stroke-linecap="round">',
             '<title>Andes, contours every 500 metres and Pacific depth contours</title>',
             '<!-- Natural Earth coastline. Elevations from USGS and NOAA via Mapzen. -->']
    def contours(levels, stroke, weight, dash=""):
        paths = []
        for h in levels:
            paths.extend(path(c*4) for c in grid.lines(h) if len(c)>22)
        parts.append(f'<path d="{"".join(paths)}" stroke="{stroke}" stroke-width="{weight}" {dash}/>')
    grid = contourpy.contour_generator(z=broad)
    contours([-3000,-1500,-500],"#535c62",3,'stroke-dasharray="1 18"')
    contours(range(500,5000,1000),"#879299",2.15)
    contours(range(1000,5100,1000),"#67747a",2.75)
    parts.append(f'<path d="{"".join(path(c) for c in shore)}" stroke="#424a4e" stroke-width="5"/>')
    parts.append("</svg>")
    (ROOT/"map/andes-lines.svg").write_text("\n".join(parts)+"\n")


def boundaries():
    countries = CACHE / "ne_10m_admin_0_countries.zip"
    if not countries.exists():
        url = "https://naturalearth.s3.amazonaws.com/10m_cultural/ne_10m_admin_0_countries.zip"
        subprocess.run(["curl","-fsSL","--retry","2",url,"-o",str(countries)],check=True)
    return countries


def woodcuts(pen,mask,res):
    """Stamp the cover's wooden blocks in the appropriate geographic zones."""
    from xml.etree import ElementTree as ET
    ET.register_namespace("", "http://www.w3.org/2000/svg")
    # The jacket leaves the paper white. The inside map keeps its cream ink within a white margin.
    cover = ET.ElementTree(ET.fromstring((ROOT/"art/andes-atlas.svg").read_text().replace("#ffffff", "#fff9e6")))
    ET.register_namespace("xlink", "http://www.w3.org/1999/xlink")
    def block(key):
        return cover.find(f".//*[@id='{key}']")
    def svg(element):
        return ET.tostring(element, encoding="unicode")

    ship = block("ship")
    ship.attrib.pop("transform")
    # The border, grain and grid stay at jacket size, even on the Ecuador
    # and island sheets where the geography underneath is enlarged.
    edge = block("paper").get("d") + block("field").get("d")
    grid = block("grid")
    grid.set("opacity",".38")
    # The optional ocean group is visible only on the Galápagos-only sheet.
    ocean = "".join(svg(block(key)) for key in ["wave","sea","ship","star","flock"])
    (ROOT/"map/ink-frame.svg").write_text(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1132">\n'
        f'<defs>{svg(block("ink"))}{ocean}</defs>\n'
        '<style>#ocean{display:none}#ocean:target{display:inline}</style>\n'
        '<g id="ocean" fill="none" stroke="#fff9e6" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">'
        '<use href="#sea" x="85" y="126"/><use href="#sea" x="538" y="219"/>'
        '<use href="#wave" x="191" y="302"/><use href="#flock" x="590" y="366"/>'
        '<use href="#star" x="513" y="306"/><use href="#star" x="122" y="799"/>'
        '<use href="#ship" transform="translate(254 931) rotate(-4) scale(1.3)"/>'
        '<use href="#flock" x="144" y="864"/><use href="#sea" x="466" y="926"/>'
        '<use href="#sea" x="117" y="1019"/><use href="#wave" x="340" y="992"/></g>\n'
        f'<path fill="#116768" fill-rule="evenodd" d="{block("field").get("d") + block("frame").get("d")}"/>\n'
        f'<path fill="#ffffff" fill-rule="evenodd" d="{edge}"/>\n'
        '<g stroke="#fff9e6" fill="none" stroke-linejoin="round">'
        + svg(grid) + svg(block("frame")) + '</g>\n'
        f'<path fill="url(#ink)" opacity=".58" d="{block("field").get("d")}"/>\n</svg>\n')

    pen.append("<defs>" + "".join(svg(block(key)) for key in
        ["wave","sea","tree","peak","hill","hills","town","flock","star","ship"]) + "</defs>")
    # The ship and coastal vignettes are kept clear of the Galápagos inset.
    pen.append('<g transform="translate(529 596) scale(5.482)" fill="none" stroke="#fff9e6" '
               'stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">')
    for key,x,y,size,angle in [
        ("ship",146,327,.81,-3), ("flock",62,308,.61,-4),
        ("sea",148,408,.56,3), ("wave",53,387,.72,0),
        ("sea",43,563,.59,-2), ("wave",61,587,.61,1), ("star",189,302,.72,0),
        ("sea",143,86,.61,2), ("flock",243,86,.6,-5), ("sea",369,37,.62,0),
        ("wave",493,26,.68,3), ("star",282,48,.65,0), ("wave",193,373,.52,-1),
        ("town",336,221,.61,-2), ("hills",367,262,.52,-1),
        ("town",411,427,.55,2), ("hills",470,452,.68,1),
        ("hills",488,468,.63,2), ("flock",512,397,.74,4),
        ("hills",508,312,.61,-1), ("hills",493,329,.6,2),
        ("flock",240,566,.52,-6), ("hills",233,701,.51,-2)
    ]:
        pen.append(f'<use href="#{key}" transform="translate({x} {y}) rotate({angle}) scale({size})"/>')
    pen.append('</g>')
    rng = np.random.default_rng(77)
    def stamp(key,x,y,size):
        angle = rng.integers(-8,9)
        pen.append(f'<use href="#{key}" transform="translate({int(x)} {int(y)}) rotate({angle}) scale({size:.2f})"/>')
    # Companion blocks to the jacket tree. Keep the branching simple at A5.
    pen.append('<defs>'
               '<path id="palm" d="M-2 0Q1-12 0-23Q-10-29-15-20M0-23Q-6-34-12-29'
               'M0-23Q5-35 12-30M0-23Q11-29 15-19M0-23Q9-22 8-14M0-23Q-8-22-9-15"/>'
               '<path id="canopy" d="M0 0L-1-15M0-8L-8-14M0-10L7-16'
               'M-10-10Q-18-11-14-19L-9-21Q-6-28 1-25Q8-27 10-20Q19-17 12-11L9-11"/>'
               '<g id="crown"><path d="M0 0L0-12"/>'
               '<path fill="#fff9e6" stroke="none" d="M-1-5Q-13-9-9-20Q-9-29 0-34'
               'Q10-27 9-17Q10-9 2-5Z"/>'
               '<path stroke="#116768" stroke-width="1.8" d="M0-5L0-22M0-11L-5-16M0-15L5-20"/></g>'
               '</defs>')
    pen.append('<g fill="none" stroke="#fff9e6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">')
    # Mix open groves with denser patches, leaving room for the entire crown
    # inside the land boundary and for the labels on both mainland crops.
    trees = ["tree", "tree", "canopy", "palm", "crown"]
    for j,y in enumerate(range(14*res,19*res,111)):
        for x in range(8*res+64*(j%2),16*res,129):
            x += rng.integers(-14,15)
            v = y + rng.integers(-10,11)
            country = mask[v,x]
            if country < 2 or (x/res < 9 and v/res < 15) or (v/res < 14.45 and x/res < 13):
                continue
            if not np.all(mask[v-118:v+12,x-58:x+59] == country):
                continue
            lon,lat = x/res-85,16-v/res
            if (-78.4 < lon < -76 and -2.52 < lat < -1.26) or (lat > 1.53 and lon < -75.75):
                continue
            patch = np.cos(lon*4 + lat) + np.sin(lat*5 - lon*1.5)
            if patch > -.15 and rng.random()<.94:
                key = rng.choice(trees)
                stamp(key,x,v,rng.uniform(2.65,3.54))
    pen.append('</g>')


def mountain_cuts(parts):
    """Place the peaks in the same fixed coordinates for every page crop."""
    parts.append('<g clip-path="url(#mainland)"><g transform="translate(529 596) scale(5.482)">')
    # Broader woodcuts link the smaller cover peaks into ranges. Keep
    # their foothills shallow so that the valleys remain open for the index.
    parts.append('<defs><g id="ridge" fill="#fff9e6">'
                 '<path d="M-31 1Q-22-6-15-17L-8-10 3-27 6-26Q15-11 30 0L9-1 1 1-13 0Z"/>'
                 '<path fill="#116768" d="M-25-1L-15-14-14-8-10-9-16-2ZM-11-2L3-23 1-13 6-17 4-9 10-12 17-3 6-5 1-2Z"/>'
                 '</g><g id="range" fill="#fff9e6">'
                 '<path d="M-32 0L-21-11-18-8-7-27-4-25 6-11 12-18Q18-9 30-1L15-2 2 0-12-1Z"/>'
                 '<path fill="#116768" d="M-25-2L-21-8-20-4-12-13-7-23-8-14-3-17-5-8 0-11 4-4-10-3ZM6-5L12-15 13-9 20-4 12-6Z"/>'
                 '</g></defs>')

    # Each tuple gives the base position and horizontal and vertical scales.
    blocks = {
        "ridge": [(412,136,.75,.81), (369,356,.76,.76), (299,435,.73,.71),
                  (235,543,.73,.74), (224,644,.69,.60), (154,777,.78,.85)],
        "range": [(430,240,.79,.86), (355,421,.77,.71), (321,280,.84,.91),
                  (247,503,.79,.87), (191,686,.72,.72)],
        "peak": [
            # Sierra Nevada de Santa Marta and the Eastern Cordillera
            (399,152,.44,.49), (421,156,.58,.63), (414,259,.54,.56),
            (439,260,.48,.54), (406,275,.54,.48), (440,317,.58,.55),
            (414,325,.53,.58), (389,331,.56,.58), (345,382,.52,.52),
            (317,458,.68,.71), (296,477,.55,.6), (281,490,.58,.61),
            # Central and Western Cordilleras
            (294,296,.52,.53), (334,299,.61,.64), (322,343,.61,.63),
            (280,454,.58,.67), (263,473,.65,.69),
            (281,321,.62,.7), (267,342,.48,.57), (268,369,.67,.67),
            (265,391,.51,.51), (267,412,.61,.63), (263,434,.51,.56),
            (251,454,.50,.54), (233,477,.52,.52),
            # Southern highlands and the two Ecuadorian volcanic chains
            (224,523,.54,.56), (258,522,.57,.58), (171,572,.58,.61),
            (226,605,.71,.64), (179,751,.57,.64), (165,795,.57,.51),
            (155,614,.56,.56), (156,649,.46,.44), (148,674,.62,.67),
            (144,695,.46,.47), (139,737,.53,.54), (143,750,.44,.42)
        ]
    }
    for block, placements in blocks.items():
        for x,y,w,h in placements:
            parts.append(f'<use href="#{block}" transform="translate({x} {y}) scale({w} {h})"/>')
    parts.append('</g></g>')


def ink_map():
    """Vector map with the same blocks, paper and ink as the jacket."""
    frame = box(-85.15,-9.15,-64.85,16.15)
    islands = box(-93,-3,-88,3)
    res = 240
    field = Image.new("L", (20*res,25*res))
    pen = ImageDraw.Draw(field)
    def path(poly,west,north):
        x,y = np.array(poly.exterior.coords).T
        points = np.c_[(x-west)*res,(north-y)*res]
        return polygon_path(points, 1.5 if west == -93 else 4.5)

    def polygon_path(points, tolerance):
        coords = LineString(points).simplify(tolerance, preserve_topology=False).coords
        return "M" + " ".join(f"{round(u)} {round(v)}" for u,v in coords) + "Z"

    # Keep the two countries distinct so trees clear their shared border.
    countries = {"COL": 2, "ECU": 3}
    focus, neighbours, inset, regions = [], [], [], []
    with shapefile.Reader(str(boundaries())) as reader:
        for record in reader.iterShapeRecords(fields=["ADM0_A3"], bbox=(-93,-10,-64,17)):
            code = record.record[0]
            region = shape(record.shape.__geo_interface__)
            if code == "ECU":
                for poly in region.intersection(islands).geoms:
                    if poly.area > .00025:
                        inset.append(path(poly,-93,3))
            clipped = region.intersection(frame)
            for poly in getattr(clipped,"geoms",[clipped]):
                if poly.area < .00015:
                    continue
                if poly.area > .035:
                    regions.append(poly)
                (focus if code in countries else neighbours).append(path(poly,-85,16))
                x,y = np.array(poly.exterior.coords).T
                pen.polygon(list(zip((x+85)*res,(16-y)*res)),fill=countries.get(code,1))

    mask = np.asarray(field)
    # Use a broad, angular shoreline and a finer echo just offshore.
    from shapely import union_all
    coast = union_all(regions).buffer(.145,quad_segs=2).simplify(.034)
    rings = [path(poly,-85,16) for poly in getattr(coast,"geoms",[coast]) if poly.area>.06]
    header = '<svg xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" viewBox="0 0 '
    parts = [header + '4800 6000" fill="none">','<title>Northern Andes, shorelines and borders</title>',
             '<!-- Natural Earth, public domain. -->',
             f'<path d="{"".join(rings)}" stroke="#fff9e6" stroke-width="5" opacity=".8"/>',
             f'<path d="{"".join(neighbours)}" fill="#317976" stroke="#9bc1af" stroke-width="5"/>',
             f'<path id="land" d="{"".join(focus)}" fill="#116768" stroke="#fff9e6" stroke-width="10"/>',
             '<clipPath id="mainland"><use href="#land"/></clipPath>']
    woodcuts(parts,mask,res)
    mountain_cuts(parts)
    parts.append('</svg>')
    (ROOT/"map/andes-ink.svg").write_text("\n".join(parts)+"\n")
    (ROOT/"map/galapagos-ink.svg").write_text(header + '1200 1440">\n<title>Galápagos</title>\n'
        + f'<path fill="#317976" stroke="#fff9e6" stroke-width="6" d="{"".join(inset)}"/>\n</svg>\n')


def paper():
    # A white plaster model, lit from the upper left. Higher ridges throw
    # longer shadows across the valleys and onto the surrounding paper.
    res = 320
    z = elevations(-83,15,18,22,res,9).clip(0)
    countries = boundaries()
    # Extend the paper beyond the focus area so the flatter neighbours can
    # run right to the trim. Keep the high-resolution terrain grid unchanged.
    frame = box(-85.1,-9.1,-64.9,16.1)
    mask = Image.new("L",(18*res,22*res))
    pen = ImageDraw.Draw(mask)
    paper = Image.new("L",(20*res,25*res),0)
    countries_pen = ImageDraw.Draw(paper)
    with shapefile.Reader(str(countries)) as reader:
        for record in reader.iterShapeRecords(fields=["ADM0_A3"],bbox=frame.bounds):
            country = shape(record.shape.__geo_interface__).intersection(frame)
            for poly in getattr(country,"geoms",[country]):
                if poly.area < .00004:
                    continue
                x,y = np.array(poly.exterior.coords).T
                if record.record[0] in ("COL","ECU"):
                    pen.polygon(list(zip((x+83)*res,(15-y)*res)),fill=1)
                countries_pen.polygon(list(zip((x+85)*res,(16-y)*res)),fill=1,outline=2,width=3)
    land = np.asarray(mask,dtype=np.float32)
    base = np.asarray(paper)
    # Compress the range of slope magnitudes for legibility in print.
    field = gaussian_filter(z,.75)*.6 + gaussian_filter(z,3.8)*.55 + gaussian_filter(z,11)*.4
    dy,dx = np.gradient(field)
    slope = np.hypot(dx,dy)
    diffuse = (.78*dy+.62*dx+21)/np.sqrt(slope*slope+26**2)
    high = (gaussian_filter(z,1.3)+430)*land
    horizon = np.zeros_like(z)
    for d in [1,2,4,7,10,14,19,25,32,40,52,68,84,108,140]:
        delta = np.roll(high,(round(.78*d),round(.62*d)),axis=(0,1))-high-d*18
        np.maximum(horizon,np.clip(delta/(50+7*d),0,1),out=horizon)
    tone = 248 + 43*(diffuse-.74) - 29*gaussian_filter(horizon,1.5)
    tone += np.where(slope < 12,(diffuse-.74)*48,0)
    shadow = 33*gaussian_filter(horizon,6) + 13*gaussian_filter(land,12)
    shadow += 26*gaussian_filter(np.roll(land,(22,20),axis=(0,1)),32)
    rgb = np.array([[227,232,235],[244,245,245],[191,197,200]],np.uint8)[base]
    for c,tint in enumerate([1,.91,.8]):
        rock = 255-(255-tone)*tint
        area = rgb[res:23*res,2*res:,c]
        area[:] = np.where(land,rock,area-shadow*tint).clip(0,255)
    # Both countries are raised. Mark the shared boundary with a fine seam.
    result = Image.fromarray(rgb)
    ink = ImageDraw.Draw(result)
    with shapefile.Reader(str(countries)) as reader:
        pair = [shape(item.shape.__geo_interface__) for item in
                reader.iterShapeRecords(fields=["ADM0_A3"],bbox=frame.bounds)
                if item.record[0] in ("COL","ECU")]
    for arc in pair[0].boundary.intersection(pair[1].boundary).geoms:
        if arc.geom_type == "LineString":
            ink.line([((x+85)*res,(16-y)*res) for x,y in arc.coords],fill=(161,171,174),width=4)
    result.save(ROOT/"map/andes-relief.jpg",quality=95,subsampling=0)


def render(name, west, north, width, height, coastal=False):
    # Geographic raster with the same projection as the print route. Retain
    # a margin of paper for the shadow cast by the edge of the relief.
    res = 160
    z = elevations(west,north,width,height,res,8)
    mask = Image.new("L", (width*res,height*res))
    draw = ImageDraw.Draw(mask)
    for poly in BASE["land" if coastal else "focus"]:
        x,y = np.cumsum(np.reshape(poly,(-1,2)),axis=0).T
        xx = (x*.00085-83.2-west)*res
        yy = (north-14+y*.00085)*res
        draw.polygon(list(zip(xx,yy)),fill=1)
    land = np.asarray(mask,dtype=np.float32)
    # Light from upper right. Broader slopes give volume to the cordilleras,
    # narrow valleys break up their faces. Exaggerate the very low relief less.
    depth = np.maximum(-z,0)
    z = np.maximum(0,z)
    field = gaussian_filter(z,.45)*.68 + gaussian_filter(z,3)*.65 + gaussian_filter(z,11)*.4
    dy,dx = np.gradient(field)
    slope = np.hypot(dx,dy)
    light = (.79*dy-.61*dx+24)/np.sqrt(slope*slope+36**2)
    # Horizon shadows. Project heights back along the light direction and
    # measure occlusion over a sequence of increasingly distant samples.
    high = (z + 430)*land
    horizon = np.zeros_like(z)
    for d in [1,2,3,4,6,8,11,15,20,26,34,44,56,70,88,110,135]:
        shade = np.roll(high,(round(.79*d),-round(.61*d)),axis=(0,1))-high-d*27
        np.maximum(horizon, np.clip(shade/(50+12*d),0,1),out=horizon)
    if coastal:
        # Keep the coastal shelves pale and let the submarine ridges show
        # through deeper water. Warm sun, pine-green shadows on the mountains.
        palette = np.array([[255,249,221],[248,228,190],[214,188,144],[159,149,112],
                            [84,109,91],[39,72,63],[15,43,43]])
        sea = np.array([[191,220,201],[132,194,183],[77,164,159],[36,126,133],[28,94,105]])
        fy,fx = np.gradient(gaussian_filter(depth,2))
        shade = 23*np.tanh((fx*.61-fy*.79)/64)-34*gaussian_filter(horizon,5)
        forest = np.clip(gaussian_filter(slope,3)*.008,0,1)*np.clip((4400-z)/1800,0,1)
        density = np.clip(.46-light*.58+.19*horizon+.11*forest,0,1)
        rgb = np.empty(z.shape+(3,),np.uint8)
        for c,values in enumerate(palette.T):
            water = np.interp(depth,[0,100,900,3200,5500],sea[:,c])+shade
            tone = np.interp(density,[0,.1,.25,.38,.54,.73,1],values)
            rgb[:,:,c] = np.where(land,tone,water).clip(0,255)
        Image.fromarray(rgb).save(ROOT/f"map/{name}.webp",quality=92,method=5)
        return
    # Warm limestone in the lowlands, olive and graphite on steep ridges.
    darkness = np.clip(.52-light*.61+.38*horizon,0,1)
    rough = np.clip(gaussian_filter(slope,4)*.009+z*.00035,0,1)
    density = np.clip(darkness*(.86+.10*rough)+.075*rough+.017,0,1)
    palette = np.array([[255,255,248],[235,236,227],[199,202,178],[147,151,117],
                        [92,97,74],[50,54,41],[22,25,22]])
    rgb = np.empty(z.shape+(3,),np.uint8)
    shade = .42*gaussian_filter(horizon,4) + .13*gaussian_filter(land,10)
    cast = gaussian_filter(np.roll(gaussian_filter((z+400)*land,6),(36,-26),axis=(0,1)),19)
    shade = np.clip(shade+.00028*cast,0,.88)
    for c,values in enumerate(palette.T):
        tone = np.interp(density,[0,.12,.27,.46,.64,.82,1],values)
        paper = 255-shade*[148,132,111][c]
        rgb[:,:,c] = np.where(land,tone,paper)
    if name == "galapagos-relief":
        # The inset overlaps the mainland raster. Keep the sea transparent.
        rgb = np.dstack((rgb, np.where(land,255,255*shade).astype(np.uint8)))
        rgb[land == 0,:3] = [107,123,144]
    Image.fromarray(rgb).save(ROOT/f"map/{name}.webp",quality=93,method=5)


if __name__ == "__main__":
    ink_map()
    paper()
    render("galapagos-relief",-93,3,5,6)
    render("andes-coast",-85,15,18,22,coastal=True)
    graphite()
