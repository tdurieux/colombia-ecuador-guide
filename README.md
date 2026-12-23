# Colombia and Ecuador guide

A static travel site: trips, things to do, places, museums, food, hotels and planning tools. For local use, copy `config.example.js` to `config.js` once. The guide runs without a build step or API keys.

The site opens on Overview. The trip route and elevation profile are at `#home`. Trip includes the itinerary, Today and the Edit trip button. Guide brings places, activities, restaurants and accommodation together. The map follows Guide filters. In Places the elevation profile uses the current result order, including destinations outside the trip. The route map uses trip dates. Expand it in place or open `#guide/map` directly. The old `#places` link opens Guide. Sort by trip order, country and name, or altitude. Its category links keep the selected destination, for example `#guide/quito` and `#eat/quito`.

Minca, Rincón del Mar, Palomino, Cali and La Guajira have written guides and sample days. They appear in Guide and on the map. To try one, change the destination of a day in Edit trip. The original itinerary keeps all four in Colombia through 17 January. Only the two staying longer visit Ecuador, in one stretch from 18 January until the return flight on 4 February.

## Put it online

1. Under Settings → Pages, select GitHub Actions as the publishing source.
2. For high-resolution satellite imagery, set the repository Actions secret `MAPBOX_PUBLIC_TOKEN` to a Mapbox **public** token. Only browser-safe values belong here. The deployed page serves this token to visitors.
3. Push to `main` or run **Publish guide** manually. The workflow adds `config.js` to the Pages artifact. Your local `config.js` is ignored by Git.

The site is public, and the itineraries show exact travel dates. `noindex` asks search engines to skip it, but anyone with the link can read it.

## Audio guides

Start listening from the Guide lists or under a page heading. Each activity opens its own guide. Playback continues between pages. Tap the player title to expand or minimise it. Use the previous and next buttons or Chapters to change sections. Drag the timeline to seek within a recording. The speed selector ranges from 0.75× to 3× and remembers your choice on this device. The arrow keys seek five seconds on the timeline. In a timed transcript, select a timestamp to play from that paragraph.

Expand the player and open **Chapters** to jump to a topic. For example, try “When was Bogotá founded?”, “the river under Avenida Jiménez”, or “chapter 3”. Tap a result or press Enter to play the best match from the beginning of its paragraph. The map and photos follow the same cues as normal playback. The search runs on your device over the current guide’s chapters, transcript and mapped names. It works offline and never sends the question to a server.

All 351 guides have three topic shortcuts. The 39 destinations include subjects such as Architecture, History or Basketry. The 265 sights, 42 activities and five standalone museums end with **Compare**. It plays a short field observation with a related photograph and map. When a sight lacks coordinates the player shows the town as an area map.

Edit `AUDIO_COMPARISONS` in `audio.js` to change the opening heading (or numbered visit shortcuts), related sight, closing heading or narration. For example, the coffee farm has **Nursery**, **Milling** and **Compare** shortcuts. The related sight supplies its photograph, location and further reading. Run the audio generator after editing headings or spoken text. Add a `topic` label to a chapter to make it a shortcut. Changing this label does not change the audio. Open the transcript and scroll to Further reading for the sources. Bogotá’s shorter river walk is linked from Walks and the Eje Ambiental sight. Both use the same recording. Rowan narrates all 351 recordings at 1.05× synthesis speed using a blend of three US English Kokoro voices. There are 39 destinations, 265 sights, 42 activities and five additional museums. The other 14 museums share their recordings with the corresponding sights. Playing a recording loads one MP3, which the service worker saves for offline replay. The Voice menu lists English voices available through the browser and remembers the selection on this device. Switching narrators restarts the current chapter. Seeking within a chapter is available for the recorded voice. If a recording is unavailable, the player tries browser speech and keeps the transcript accessible.

The player starts compact. On the Guide list and individual articles, the main map highlights the current stop without changing your zoom or position. **All stops** frames the route on that map. Tap the thumbnail or title to expand the player. Its own detail map follows the narration alongside the photos. On narrow screens, swipe left for the map and right for the photo, or use the Map and Photo buttons. On pages without a main map, **All stops** and **Follow** switch the detail map between the route and the speaker. Select a numbered pin, a photo in the player or a picture in the transcript to jump to that passage. In the full-screen gallery, swipe or use the arrow keys to move through the narration. Dotted links in walking guides indicate stop order only. They skip approximate locations and the concluding comparison. All 39 destination transcripts have underlined place names. As you listen, the map highlights the active location and traces mapped streets. Select a name to jump to that passage and see it on the map. The dotted axis in Bogotá illustrates the direction of growth. Every destination and selected walks and activities have timed scenes. Untagged guides show their subject and a location or area map. Device voices follow word boundaries where supported and otherwise update at chapter changes.

### Linking the script to photos and the map

In `audio.js`, start a paragraph with a tag such as `[scene:monserrate] In Bogotá, the easiest way…`. Put the first tag at the start of the guide. A mapped landmark with its own photograph can appear between tags when there is time to see it. Each key in `AUDIO.scenes` has a short `name` and a `photo` key from `photos/catalog.js`. Set `index: 1` for the second photo. The pin uses the sight’s coordinates, or you can supply `ll: [latitude, longitude]` for a different viewpoint or area. Pins are approximate.

For a photo in a destination guide, use its catalogue key directly, such as `[scene:cocora/1]` for a sight or `[scene:cocora@1]` for the second destination photo. The `completeAudioGuides()` function also builds chapters from the editorial text in `sights.js` and `visits.js` for entries without standalone scripts. The `stops` table associates activity chapter numbers with photos. Both the player and generator use this same function.

To focus on a street or landmark without changing photos, wrap its spoken name in a map tag, for example `[map:capitol@0.35|National Capitol]`. This moves the detail map 35% of the way through the paragraph for recorded audio, or at the text boundary for device speech. Use a key from `AUDIO.scenes` or define a point in `AUDIO.features`. Reuse a sight’s coordinates with `photo: "filandia/1"` or supply `ll: [latitude, longitude]`. Each destination needs at least two distinct timed locations. For a street or transport link, add a `line` of latitude and longitude pairs. Use `axis: true` to distinguish a schematic axis from a street. Recheck timing if you edit a paragraph.

The script loader removes the tags before narration, transcript display, copying and recording checks. Changing a tag or its photo reuses the recording. Changing the words or paragraph breaks requires new audio and timestamps.

### Drawing along with the narration

Open **Transcript** and tap a pencil link to jump directly to an illustration. On the picture, the pencil switches between the original and the annotated view. Enlarge the picture to follow the same strokes full screen. The camera on the main map stays independent. The player follows the recording clock, including pauses, speed changes and seeking. Reduced motion shows the completed study immediately. Device voices advance at word boundaries when the browser supplies them.

Add one `[draw:key]` tag at the start of a paragraph, after any `[scene:…]` tag. Use `[draw:key@0.14-1]` to start 14% into that paragraph and stop at its end. These fractions refer to the current paragraph, so an illustration can start after a photograph appears. Leave one space after each tag. The script loader strips the tags before recording.

Define the key in `GuideArt.plates` in `audio-art.js`. Give each study a short title and a description for readers who cannot see the drawing.

- **Sketch** — Draw on a 640 × 360 sheet. Each entry in `strokes` is `[start, end, SVG path, colour, width]`. Start and end are fractions of the drawing’s own time span. Each capital M begins a separate stroke. Optional `labels` use `[start, x, y, text]`. See `corner` and `wall` in the Filandia guide.
- **Photo overlay** — Add the catalogue key in `photo`, the optional zero-based image `index`, and the original `size` in pixels. Trace the uncropped image. For example, `[scene:torres] [draw:arena]` uses the 500 × 368 photograph of Torres del Parque. Check alignment again if the source photo changes.
- **Map trace** — Set `map` to an entry in `AUDIO.features` with a geographic `line`. Start the drawing at the same fraction as its map mention and end by the next mention. For example, `[draw:calle@0.0479-0.5] From the square, follow [map:filCalle7@0.0479|Calle 7, the Street of Stopped Time].` The player traces the line during the first half of the cue, then holds it in place. Use surveyed or mapped coordinates for the line. Illustrative plans belong on a separate sheet.

Run `node scripts/check-audio.mjs --all` after editing. It checks timings, image changes, street references and the recording hashes.

### Recording checks

After editing an audio script, renaming a place or reordering sights, run `node scripts/check-audio.mjs --all` to check the recordings against the guide. To regenerate them, download `kokoro-v1.0.onnx` and `voices-v1.0.bin` from the [Kokoro ONNX model release](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0) into a directory outside the site. With Node and uv installed, run

```sh
uv run --script scripts/generate-audio.py /path/to/models
node scripts/check-audio.mjs --all
```

Use blank lines in a chapter's text to mark pauses and add clickable timestamps to the transcript. Chapter titles are for navigation and stay silent. To update a selection, append e.g. `--only places/bogota sights/cocora/0 visits/salmona-tour` to the generation command.

The generator uses Spanish pronunciation for names in `SPANISH`. It caches completed recordings under the model directory so you can resume a run or update individual scripts. Use `--jobs 1` on a smaller machine. Publish `audio/recordings.js` and the MP3s under `audio/places/`, `audio/sights/` and `audio/visits/` together. The site needs no model files or speech API key.

## Photos

For a smaller booklet, choose **Pictures → Smaller PDF**, then **Print → Save as PDF**. This option resizes photos to their visible area at up to 120 ppi and raster map backgrounds to 144 ppi in the browser. The Ink atlas, text and links stay sharp. Keep **Real photos** for the highest print quality. The original files and offline photo cache are unchanged.

The website and booklet share the illustrated atlas style, Archivo headings, Source Serif 4 reading text and four altitude colours. The website opens each destination with the same local photo as the booklet and adds online gallery photos when available.

The booklet uses local JPEG copies of Wikimedia Commons photos for destinations and sights. Each destination has two cover images. Each sight has its own photo keyed by destination and original sight index in `photos/catalog.js`. Include the photographer, licence, source page, pixel width, optional caption and licence URL for each image. For panoramas wider than 2.1 to 1, append the pixel height so print layouts reserve the original proportions. Featured panoramic sights span both columns. Caption a related subject or nearby view when the photo does not show the exact site. The booklet links back to the originals in Photos. Use Trip → Today → Offline to save the photos before losing connectivity. Run `node scripts/check-photos.mjs` after updating sights to check for missing files, duplicate images and incomplete credits.

Restaurant and hotel photo pairs live in `photos/venues.js`, keyed by the listing name so the same venue can appear at several stops. The booklet excludes example dishes and links each remaining picture to its source. Restaurants with only example photos keep their text and links. The website shows the source in the photo viewer. Food photo labels appear only on the website. The booklet labels nearby views. Use `venue` only when the source identifies that location and `example` otherwise. Use `hotel` for the property itself and `area` for nearby views. These third-party photos retain their original rights. Check permissions before publishing them.

The website also loads galleries online. Sights with a direct match use their local photo. For the others the site uses the Wikipedia article in its `wiki` list in `guides.js`. For a specific Wikimedia Commons photograph, use its exact title with the `File:` prefix. Without an article, the site takes the first Wikimedia Commons photo whose file name carries the name of the sight. A wrong one? Put your own in `photos/` and add a line to `MY_PHOTOS`: `"barichara/2"` is the third sight of Barichara.

## The planner

Your changes stay in your browser. "Copy link" makes an address that holds your plan, for the others. To change the starting plan for everyone, edit `days.js`. Run `node scripts/check-itinerary.mjs` to check dates, overnight stops, day plans and flights.

## Booklet artwork and maps

The front cover uses an original, decorative map of the northern Andes in `art/andes-atlas.svg`. The title, dates and edition are live type. The back pairs a drawing of Cotopaxi or Nevado del Ruiz with a 16 km wide strip of terrain beneath it. The contour interval is 50 m. The numbered map inside uses geographic coordinates. The default Ink atlas reuses the cover’s frame, grid, grain and woodcuts as vectors. The peaks, towns and trees are decorative. The numbered dots use the same altitude colours as the facing index. The Galápagos appear in a separate inset.

The SVGs and relief rasters ship with the website. The back covers combine the frame and illustrated symbols from `art/andes-atlas.svg` with `scripts/andes-back.svg.in` and the summit contours. The elevation profile sits beside the destination index. To rebuild the back covers and inside maps, install `uv` and `curl` and run the commands below. The scripts download their inputs once and cache them in the specified directory.

```sh
uv run --no-project --with numpy --with scipy --with contourpy --with shapely python scripts/draw-terrain.py /tmp/guide-terrain
uv run --no-project --with numpy --with scipy --with pillow --with contourpy --with shapely --with pyshp python scripts/draw-atlas.py /tmp/guide-terrain
```

[Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) provide SRTM and GMTED2010 terrain data courtesy of the U.S. Geological Survey and global ETOPO1 terrain data from the U.S. National Oceanic and Atmospheric Administration. Coastlines and country boundaries come from [Natural Earth](https://www.naturalearthdata.com/).

## Zooming into a place

The Guide and trip maps show local recommendations from zoom 11.5. Tap a group to zoom in. Only entries with coordinates get local pins. For an exact address, use Directions. The guide stores approximate restaurant and accommodation locations from [Overture Maps Places](https://docs.overturemaps.org/guides/places/) locally. See [data credits and licenses](venue-data-licenses.txt).

The Guide, Trip and audio player maps show regional [EOxCloudless](https://cloudless.eox.at/) imagery from zoom 9. When local pins appear at zoom 11.5, they switch to [Mapbox Satellite](https://docs.mapbox.com/map-styles/reference/satellite/) through maximum zoom. The folded map button switches to streets. Tap the satellite to return to imagery. The player remembers its own layer choice while zooming and changing scenes.

For local use, set `MAPBOX_TOKEN` in `config.js` to a public token (`pk.`) with style read access. It is visible to visitors. Use a dedicated token with [URL restrictions](https://docs.mapbox.com/accounts/guides/tokens/) for the deployed site. The [Static Tiles API](https://docs.mapbox.com/api/maps/static-tiles/) counts tile requests toward your Mapbox account usage. The site requests 512 px tiles and uses @2x on high-density screens. The Mapbox logo comes from the [attribution guide](https://docs.mapbox.com/help/dive-deeper/attribution/).

An empty token or a failed Mapbox tile falls back to EOxCloudless. Imagery by [EOX](https://maps.eox.at/) contains modified Copernicus Sentinel data 2025, licensed [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) for noncommercial use. Setting a custom `MAP_TILES` skips both satellite providers. The site does not save online map tiles for offline use.

## Turn on Google Maps

Without a key the site uses its own terrain map, with the same pins and routes. When you zoom in, streets come from OpenStreetMap (only on the live site and with signal; their rules allow light use, with the credit shown, and no saving for offline). To use another map server, add `const MAP_TILES = "https://…/{z}/{x}/{y}.png";` to `config.js`. For the real Google map:

1. Open https://console.cloud.google.com and create a project. Google asks for a payment card.
2. In APIs & Services > Library, enable **Maps JavaScript API** (the big map) and **Maps Embed API** (the maps on each page, exact by name).
3. In Credentials, create an API key.
4. Edit the key. Under application restrictions choose **Websites** and add `https://durieux.me`, because the GitHub address redirects there (the address only, without the folder: browsers do not send the folder). Under API restrictions choose the two APIs above.
5. In the quotas page of the Maps JavaScript API, lower the map loads per day, for example to 300. That stays inside the 10,000 free loads a month. A budget alert only warns you; a quota stops the use.
6. Set `GOOGLE_MAPS_KEY` in `config.js` for local use. The Pages workflow uses the defaults in `config.example.js` for Google Maps.

The key is visible to anyone who opens the site. That is normal for Google Maps, and the reason for steps 4 and 5.

## Change it

| File | What is in it |
| --- | --- |
| `data.js` | Places, museums and tour guides |
| `days.js` | Daily schedule, group itineraries, optional trek and chapters |
| `food.js` | Restaurants and hotels, with their kind, price, links and a star for a detour |
| `venue-locations.js` | Public venue coordinates keyed by destination ID and the exact name from `food.js` |
| `trips.js` | Things to do, trip facts, checklist, packing list, phrases |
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
| `config.example.js` | Template for local and deployed map settings |
| `explore.js` | The front page: the questions, their answers and the places they show (`TOPICS`) |
| `gmap.js` | Google Maps, and the terrain and street map used without it |
| `basemap.js`, `map/` | Data of the terrain map: relief, sea, rivers, roads, towns and the route lines |
| `travel.js` | Pin positions, self-guided walks, and the Today view in Trip |
| `app.js`, `style.css` | How it works and looks |
| `sw.js` | Offline copy. Add new files to its list, and at every update raise the number in the `guide-` cache name and every `?v=` in `index.html` together, so that no browser mixes old and new files |

To try it on your computer: `python3 -m http.server`, then open http://localhost:8000.

## Services it uses

Maps: Google Maps, with your key. No key needed for the rest. Forecast: [Open-Meteo](https://open-meteo.com/). Exchange rates: [ExchangeRate-API](https://www.exchangerate-api.com). Photos: Wikipedia and Wikimedia Commons. Street and audio guide map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, including data via [OpenFreeMap](https://openfreemap.org/) and [OpenMapTiles](https://openmaptiles.org/). Terrain map: [Natural Earth](https://www.naturalearthdata.com), public domain. Town altitudes: [GeoNames](https://www.geonames.org). Typefaces: Archivo and Source Serif 4, in `fonts/`, under the Open Font License.

Bookings, costs, notes and pins are stored only in the visitor's browser, never in this repository.
