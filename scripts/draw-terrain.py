"""Rebuild the booklet's vector drawings from Mapzen terrain tiles (see README).
Usage: draw-terrain.py CACHE_DIR (requires curl, NumPy, SciPy, contourpy and Shapely).
The tiles are a build input only. Readers need no network connection.
"""
import gzip
from xml.etree import ElementTree as ET
from pathlib import Path
import subprocess
import sys
import contourpy
import numpy as np
from scipy.ndimage import gaussian_filter, map_coordinates
from shapely import LineString

ROOT = Path(__file__).resolve().parents[1]
CACHE = Path(sys.argv[1])
CACHE.mkdir(exist_ok=True, parents=True)
INK = "#fff9e6"


def tile(key):
    path = CACHE / key.split("/", 1)[1].replace("/", "-")
    if not path.exists():
        subprocess.run(["curl", "-fsSL", "--retry", "2", f"https://s3.amazonaws.com/elevation-tiles-prod/{key}", "-o", str(path)], check=True)
    return path


def line(points, tolerance=.55):
    coords = LineString(points).simplify(tolerance, preserve_topology=False).coords
    return "M" + " ".join(f"{round(x)} {round(y)}" for x, y in coords)


def jacket(key, name):
    """Reuse the actual frame, grid and woodcuts on both sides of the jacket."""
    ET.register_namespace("", "http://www.w3.org/2000/svg")
    ET.register_namespace("xlink", "http://www.w3.org/1999/xlink")
    front = ET.parse(ROOT / "art/andes-atlas.svg")
    back = ET.parse(ROOT / "scripts/andes-back.svg.in")
    back.find("{*}title").text = f"{name}, contour plan at 50 m intervals. USGS via Mapzen."
    field = back.find(".//*[@id='jacket']")
    field.append(front.find("{*}defs"))
    field.attrib.update({"fill":"none", "stroke":INK, "stroke-linejoin":"round"})
    for key_id in ["paper", "field", "frame", "grid"]:
        field.append(front.find(f".//*[@id='{key_id}']"))

    field.find(".//*[@id='grid']").set("clip-path", "url(#rulings)")

    # Two distinct snow lines, with the same cut-paper highlights as the front.
    if key == "cotopaxi":
        ridge = "M201 645l39-15 33-4 38-25 16-17 16-8 39-58 26-1 16 15 27 38 38 35 41 18 42 17"
        snow = "M296 612l34-30 13-6 39-58 26-1 16 15 27 38 30 28-34-17 9 14-31-22 5 15-35-43-4 23-8-10-25 34 3-18-32 31 5-12Z"
        cuts = "M279 639l46-25m-13 9 22-11m30-13 19-24m-15 31 12-15m41 1 31 28m-15-23 32 22m-91-98 17 2 14-3"
    else:
        ridge = "M200 646l45-17 34-28 25-11 38-34 40-5 23 3 35-1 27 26 17 5 44 31 47 23"
        snow = "M270 609l34-19 38-34 40-5 23 3 35-1 27 26 17 5 28 20-54-16 9 11-43-28 4 9-27-13-22 23-1-16-26 20 3-17-44 27 9-12Z"
        cuts = "M277 627l24-14m2 7 28-14m29-9 12-9m35-6 16 15m30-2 29 15m-135-51 26-1 22 3"
    summit = back.find(".//*[@id='summit']")
    ET.SubElement(summit, "path", d=ridge, fill="#116768", **{"stroke-width":"3"})
    ET.SubElement(summit, "path", d=snow, fill=INK)
    ET.SubElement(summit, "path", d=cuts)
    return back


def volcano(key, name, file, lat, lon, north, west):
    data = gzip.open(tile(f"skadi/{file[:3]}/{file}.hgt.gz"), 'rb').read()
    heights = np.frombuffer(data, dtype=">i2").reshape(3601, 3601)
    # A 16 km square centred on the volcanic summit. Sample rows north to south.
    offsets = np.linspace(-8, 8, 321)
    y = (north - lat + offsets / 110.57) * 3600
    x = (lon - west + offsets / (111.32 * np.cos(np.radians(lat)))) * 3600
    z = map_coordinates(heights.astype(float), np.meshgrid(y, x, indexing='ij'), order=1)
    z = gaussian_filter(z, 1.15)
    a = np.linspace(0, 1, len(z))
    # Matching plan, 50 m interval with every fifth line emphasised.
    grid = contourpy.contour_generator(z=z, x=a*1000, y=a*1000)
    back = jacket(key, name)
    contours = back.find(".//*[@id='contours']")
    contours.attrib.update({"fill":"none", "stroke-linejoin":"round"})
    for major in [False, True]:
        paths = []
        for h in range(2500, 6000, 50):
            if (h % 250 == 0) != major:
                continue
            paths.extend(line(c, .85) for c in grid.lines(h) if len(c) > 5)
        ET.SubElement(contours, "path", d="".join(paths), stroke=INK if major else "#8ab7a8",
                      **{"stroke-width":"1.55" if major else ".8"})
    back.write(ROOT / f"art/{key}-plan.svg", encoding="unicode")


volcano('cotopaxi', 'Cotopaxi', 'S01W079', -.677, -78.436, 0, -79)
volcano('ruiz', 'Nevado del Ruiz', 'N04W076', 4.892, -75.324, 5, -76)
