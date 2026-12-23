# Colombia and Ecuador guide

A static travel site: trips, things to do, places, museums, food, hotels and planning tools. No build step.

## Put it online

1. Create a repository and add these files at its root.
2. Settings > Pages > Deploy from a branch > `main` / root.
3. The address appears on that page after a minute or two.

The site is public, and the itineraries show exact travel dates. `noindex` asks search engines to skip it, but anyone with the link can read it.

## Photos

For a smaller booklet, choose **Pictures → Smaller PDF**, then **Print → Save as PDF**. This option resizes photos to their visible area at up to 120 ppi and raster map backgrounds to 144 ppi in the browser. The Ink atlas, text and links stay sharp. Keep **Real photos** for the highest print quality. The original files and offline photo cache are unchanged.

The booklet uses local JPEG copies of Wikimedia Commons photos for destinations and sights. Each destination has two cover images. Each sight has its own photo keyed by destination and original sight index in `photos/catalog.js`. Include the photographer, licence, source page, pixel width, optional caption and licence URL for each image. For panoramas wider than 2.1 to 1, append the pixel height so print layouts reserve the original proportions. Featured panoramic sights span both columns. Caption a related subject or nearby view when the photo does not show the exact site. The booklet links back to the originals in Photos. Use Today → Offline to save the photos before losing connectivity. Run `node scripts/check-photos.mjs` after updating sights to check for missing files, duplicate images and incomplete credits.

Restaurant and hotel photo pairs live in `photos/venues.js`, keyed by the listing name so the same venue can appear at several stops. The booklet excludes example dishes and links each remaining picture to its source. Restaurants with only example photos keep their text and links. The website shows the source in the photo viewer. Food photo labels appear only on the website. The booklet labels nearby views. Use `venue` only when the source identifies that location and `example` otherwise. Use `hotel` for the property itself and `area` for nearby views. These third-party photos retain their original rights. Check permissions before publishing them.

The website also loads galleries online. Sights with a direct match use their local photo. For the others the site uses the Wikipedia article in its `wiki` list in `guides.js`. For a specific Wikimedia Commons photograph, use its exact title with the `File:` prefix. Without an article, the site takes the first Wikimedia Commons photo whose file name carries the name of the sight. A wrong one? Put your own in `photos/` and add a line to `MY_PHOTOS`: `"barichara/2"` is the third sight of Barichara.

## The planner

Your changes stay in your browser. "Copy link" makes an address that holds your plan, for the others. To change the starting plan for everyone, edit `days.js`.

## Booklet artwork and maps

The front cover uses an original, decorative map of the northern Andes in `art/andes-atlas.svg`. The title, dates and edition are live type. The back pairs a drawing of Cotopaxi or Nevado del Ruiz with a 16 km wide strip of terrain beneath it. The contour interval is 50 m. The numbered map inside uses geographic coordinates. The default Ink atlas reuses the cover’s frame, grid, grain and woodcuts as vectors. The peaks, towns and trees are decorative. The numbered dots use the same altitude colours as the facing index. The Galápagos appear in a separate inset.

The SVGs and relief rasters ship with the website. The back covers combine the frame and illustrated symbols from `art/andes-atlas.svg` with `scripts/andes-back.svg.in` and the summit contours. The elevation profile sits beside the destination index. To rebuild the back covers and inside maps, install `uv` and `curl` and run the commands below. The scripts download their inputs once and cache them in the specified directory.

```sh
uv run --no-project --with numpy --with scipy --with contourpy --with shapely python scripts/draw-terrain.py /tmp/guide-terrain
uv run --no-project --with numpy --with scipy --with pillow --with contourpy --with shapely --with pyshp python scripts/draw-atlas.py /tmp/guide-terrain
```

[Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) provide SRTM and GMTED2010 terrain data courtesy of the U.S. Geological Survey and global ETOPO1 terrain data from the U.S. National Oceanic and Atmospheric Administration. Coastlines and country boundaries come from [Natural Earth](https://www.naturalearthdata.com/).

## Turn on Google Maps

Without a key the site uses its own terrain map, with the same pins and routes. When you zoom in, streets come from OpenStreetMap (only on the live site and with signal; their rules allow light use, with the credit shown, and no saving for offline). To use another map server, add `const MAP_TILES = "https://…/{z}/{x}/{y}.png";` to `config.js`. For the real Google map:

1. Open https://console.cloud.google.com and create a project. Google asks for a payment card.
2. In APIs & Services > Library, enable **Maps JavaScript API** (the big map) and **Maps Embed API** (the maps on each page, exact by name).
3. In Credentials, create an API key.
4. Edit the key. Under application restrictions choose **Websites** and add `https://durieux.me`, because the GitHub address redirects there (the address only, without the folder: browsers do not send the folder). Under API restrictions choose the two APIs above.
5. In the quotas page of the Maps JavaScript API, lower the map loads per day, for example to 300. That stays inside the 10,000 free loads a month. A budget alert only warns you; a quota stops the use.
6. Paste the key in `config.js`, commit and push.

The key is visible to anyone who opens the site. That is normal for Google Maps, and the reason for steps 4 and 5.

## Change it

| File | What is in it |
| --- | --- |
| `data.js` | Places, museums, tour guides and the outline of each trip |
| `days.js` | The trip, one line per day: the starting point of the planner |
| `food.js` | Restaurants and hotels, with their kind, price, links and a star for a detour |
| `trips.js` | Things to do, details of each day, checklist, packing list, phrases |
| `guides.js` | The long guide of each place: story, sights, walks with heights, plan for each date, food, safety, sources |
| `place.js`, `dayplan.js` | How a place page looks, and the drawing of one day |
| `booklet.js`, `booklet-map.js`, `booklet.css` | The printed booklet: a guide to the places, with or without the day plan, for the trip, one place or your own choice. The illustrated map cover is shared by all editions. A numbered index faces a full-page map with four styles to choose from. Ink atlas uses the cover’s grid and colours, with repeating woodcut peaks for the Andes. White relief raises Colombia and Ecuador above the surrounding countries. Graphite adds contour lines. Coastal relief shows the ocean floor. The places guide lists destinations by country and then by name. Its contents link directly to each destination and its activities, restaurants and accommodation. A dash means that section is absent. Running heads identify entries continuing from the previous page. Destination photos face the outer edge. Introductions and longer narrative paragraphs are justified with hyphenation. Short descriptions, practical notes, captions and lists are left-aligned. A sight can span both columns when its photograph, facts and story fit together on the page. Larger gaps at the end of a chapter become a dotted area for notes. Editions with a day plan follow the itinerary. Each destination opens with the introductory paragraphs from `PLACES[].guide` and the story from `GUIDE[id].story`. Contents with page links, clickable titles that open Google Maps, separate controls for venue websites and Check dates, a section picker, real photos or drawings, A4 pages or folded A5 sheets. Loaded only when opened (`#booklet-all`, `#booklet-quito`, `#booklet-choice`) |
| `visits.js` | One guide for each activity and museum: story, steps, what to look at, tickets |
| `sights.js` | One guide for each sight: who built it, when, the story, the intent, what to look at, sources |
| `visit.js` | The pages of the sights, activities and museums, the calendar, and the full-screen photos |
| `planner.js`, `board.js` | The planner: the engine, and the page where you move days |
| `icons.js`, `art.js`, `art/` | The icon set, the drawings by kind, and one drawing for each place |
| `photos.js` | Which photo each page uses. Your own pictures go in `photos/` and `MY_PHOTOS` |
| `alt.js` | Altitude of each place, the four climate bands and their colours, and the trip profile |
| `config.js` | Your Google Maps key |
| `explore.js` | The front page: the questions, their answers and the places they show (`TOPICS`) |
| `gmap.js` | Google Maps, and the terrain and street map used without it |
| `basemap.js`, `map/` | Data of the terrain map: relief, sea, rivers, roads, towns and the route lines |
| `travel.js` | Pin positions, self-guided walks, and the Today page |
| `app.js`, `style.css` | How it works and looks |
| `sw.js` | Offline copy. Add new files to its list, and at every update raise the number in `guide-49` and in every `?v=49` of `index.html` together, so that no browser mixes old and new files |

To try it on your computer: `python3 -m http.server`, then open http://localhost:8000.

## Services it uses

Maps: Google Maps, with your key. No key needed for the rest. Forecast: [Open-Meteo](https://open-meteo.com/). Exchange rates: [ExchangeRate-API](https://www.exchangerate-api.com). Photos: Wikipedia and Wikimedia Commons. Streets: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors. Terrain map: [Natural Earth](https://www.naturalearthdata.com), public domain. Town altitudes: [GeoNames](https://www.geonames.org). Typefaces: Archivo and Source Serif 4, in `fonts/`, under the Open Font License.

Bookings, costs, notes and pins are stored only in the visitor's browser, never in this repository.
