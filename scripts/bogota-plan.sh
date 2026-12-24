#!/bin/sh
# Usage: sh scripts/bogota-plan.sh /path/to/atlas.jpg
# Public domain 4934 x 3531 original: https://commons.wikimedia.org/wiki/File:AGHRC_(1890)_-_Plano_de_Bogot%C3%A1.jpg
# Pixel/line to longitude/latitude. Matched to © OpenStreetMap contributors
# (https://www.openstreetmap.org/copyright). Start with Plaza de Bolívar,
# then Carrera Séptima, the river crossings and the surrounding grid.
# Four extrapolated corner constraints stabilise the edges outside the centre.
set -eu
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
gdal_translate -of GTiff -a_srs EPSG:4326 \
  -gcp 2646.88 1791.84 -74.07668625 4.59785375 \
  -gcp 2560.36 1756.49 -74.07616562 4.59882063 \
  -gcp 2601.51 1676.38 -74.07536875 4.59832125 \
  -gcp 2682.09 1713.14 -74.07588937 4.59736500 \
  -gcp 2438.11 1616.05 -74.07428500 4.60002125 \
  -gcp 2518.99 1646.72 -74.07481625 4.59920312 \
  -gcp 2320.75 1556.67 -74.07337125 4.60144500 \
  -gcp 2232.23 1490.29 -74.07271250 4.60251813 \
  -gcp 2255.66 1424.82 -74.07206437 4.60213562 \
  -gcp 2270.91 1720.84 -74.07541125 4.60227375 \
  -gcp 2298.60 1635.90 -74.07430625 4.60204000 \
  -gcp 2304.14 1827.02 -74.07676062 4.60212500 \
  -gcp 2380.26 1862.47 -74.07733437 4.60127500 \
  -gcp 2364.00 1761.65 -74.07597438 4.60132813 \
  -gcp 2360.73 1576.39 -74.07377500 4.60089250 \
  -gcp 2400.65 1511.12 -74.07302062 4.60041437 \
  -gcp 2361.90 1476.56 -74.07258500 4.60097750 \
  -gcp 2580.41 1485.82 -74.07307375 4.59807688 \
  -gcp 2631.50 1606.83 -74.07446562 4.59772625 \
  -gcp 2664.36 1530.95 -74.07352000 4.59723750 \
  -gcp 2714.18 1638.20 -74.07494375 4.59674875 \
  -gcp 2608.07 1869.14 -74.07770625 4.59842750 \
  -gcp 2689.03 1900.67 -74.07815250 4.59750313 \
  -gcp 2760.71 1747.49 -74.07637812 4.59640875 \
  -gcp 2726.90 1822.59 -74.07718562 4.59692938 \
  -gcp 2185.72 1587.38 -74.07370063 4.60316625 \
  -gcp 2099.66 1547.64 -74.07308437 4.60409063 \
  -gcp 2151.35 1459.62 -74.07228750 4.60347438 \
  -gcp 2335.69 1268.26 -74.07008812 4.60088187 \
  -gcp 1908.01 2250.42 -74.08107438 4.60749062 \
  -gcp 1796.64 1046.72 -74.06682625 4.60706562 \
  -gcp 3000.34 935.36 -74.06709187 4.59240312 \
  -gcp 3111.71 2139.05 -74.08143562 4.59272187 \
  "$1" "$tmp/controls.tif"
# Keep the extent in sync with the overlay in field-guide.js.
gdalwarp -tps -t_srs EPSG:4326 -te -74.082 4.592 -74.068 4.609 -ts 1400 1700 \
  -r cubic "$tmp/controls.tif" "$tmp/plan.tif"
gdal_translate -of JPEG -co QUALITY=94 "$tmp/plan.tif" field/bogota-1890.jpg
