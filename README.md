# Colombia and Ecuador guide

A static travel site: trips, things to do, places, museums, food, hotels and planning tools. For local use, copy `config.example.js` to `config.js` once. The guide runs without a build step or API keys.

The site opens on Overview. The trip route and elevation profile are at `#home`. Trip includes the itinerary, Today and the Edit trip button. The itinerary shows one chapter at a time. Move between chapters with the photo strip, the arrows, the elevation chart or **Go to a day**. During the trip it opens at today. Each day has a play button for its activity, a sight or the place, and the places in the chapter title have one too. Hour-by-hour plans, with a recording beside each sight, open under the day, and the planning notes sit at the bottom of the page. A link such as `#day-12` or `#day-four-3` opens the right chapter. Guide brings places, activities, restaurants and accommodation together. The map follows Guide filters. In Places the elevation profile uses the current result order, including destinations outside the trip. The route map uses trip dates. Expand it in place or open `#guide/map` directly. The old `#places` link opens Guide. Sort by trip order, country and name, or altitude. Its category links keep the selected destination, for example `#guide/quito` and `#eat/quito`.

Minca, Rincón del Mar, Palomino, Cali and La Guajira have written guides, narrated chapters and sample days. They appear in Guide and on the map. To try one, change the destination of a day in Edit trip. The original itinerary keeps the group in Colombia through 17 January: four on 31 December, five from 1 January. Only the two staying longer visit Ecuador, in one stretch from 18 January until the return flight on 4 February.

In `days.js`, `CHAPTERS` and `TREK_CHAPTERS` set where chapters begin, `DAY_LINES` holds the sentence shown for each day and `HIGHLIGHTS` lists the days with a large photo, one or two in each chapter. Days are keyed by place and original date, so the text follows a day moved in Edit trip. Run `node scripts/check-itinerary.mjs` after editing them.

`index.html` holds a small loading screen with its own styles, so it shows before the other files arrive. Its line follows the files loaded. To keep the start fast, add large files to `loadGuides` in `app.js` and not to `index.html`. The recording timings and the translated guides load that way, and the translations only when someone picks French or Italian. Every script tag there needs `data-cfasync="false"` before its `src`: without it Cloudflare Rocket Loader, on for the live site, fetches the files one after another and the start takes about three times longer on a phone.

The heights on the Trip page stand on the chapter cards: one column for each chapter, whatever its number of days, with the highest stop written above it and a plane at each flight (`strip` in `alt.js`). A day gets a plane when its travel text in `days.js` mentions a flight.

Transport, under Trip, lists every flight, bus, boat and driver in date order with its booking links. Edit the journeys in `LEGS` in `trips.js`. The Booked ticks and booking codes stay on the device and are part of the backup. `#transport-guatape` opens one journey. In `food.js`, `PICKS` holds the short restaurant selection for a city, and `booked: [check-in, check-out]` marks a stay as reserved. A restaurant with `menu` in `food.js` gets a Menu link on its card, in the selection and in the day plan. `menuNote` adds a short remark such as “2024 prices”. `peopleOn(date)` in `days.js` sets how many people travel on each date.

## Put it online

1. Under Settings → Pages, select GitHub Actions as the publishing source.
2. For high-resolution satellite imagery, set the repository Actions secret `MAPBOX_PUBLIC_TOKENS` to a Mapbox **public** token or a comma-separated list of public tokens. The deployed page exposes these values to visitors.
3. Push to `main` or run **Publish guide** manually. The workflow adds `config.js` to the Pages artifact. Your local `config.js` is ignored by Git.

The site is public, and the itineraries show exact travel dates. `noindex` asks search engines to skip it, but anyone with the link can read it.

## Illustrated readings

The play button under each section opens the corresponding passage with its visuals. Select the picture itself to enlarge it without moving playback. A comparison at the end of an article links to the other guide.

The destination essays in `place-essays.js` pair each section with a zero-based chapter and paragraph in the recording. The optional third value is a caption. Use `false` to omit a visual when the recorded passage illustrates another subject. Keep the written introductions and field observations in `editorial.js` separate from the spoken text. Run `node scripts/check-audio.mjs` after changing the pairings.

## Audio guides

With the player minimised, the guide’s photos, drawings and historical map comparisons appear in the matching card or page image as you listen. Pausing holds the current view. Expanding or closing the player restores the original image. While audio plays, the line under the active destination photo shows your progress. Pausing hides the progress line and keeps your place. Switching guides keeps the player expanded if it was open.

Start listening from the Guide lists or under a page heading. Each activity opens its own guide. Playback continues between pages. Tap the thumbnail or title to expand the player. Tap the down arrow in the bottom left to minimise it. In the small player the timeline is the top edge of the bar. On a wide screen the arrow, play, the gear and close stay in the same place at both sizes. On a phone, minimise the player to close it. Next skips to the next chapter. Previous restarts the current chapter after three seconds. Press it again to go back a chapter. Both work while paused. Drag the timeline to seek within a recording. The speed selector ranges from 0.5× to 3× and remembers your choice on this device. The arrow keys seek five seconds on the timeline. In a timed transcript, select a timestamp to play from that paragraph.

Tap the list icon to browse the chapter list or search for a topic. For example, try “When was Bogotá founded?”, “the river under Avenida Jiménez”, or “chapter 3”. Tap a result or press Enter to play the best match from the beginning of its paragraph. The map and photos follow the same cues as normal playback. The search runs on your device over the current guide’s chapters, transcript and mapped names. It works offline and never sends the question to a server.

The transcript and the chapter list open beside the same picture. The button that opens a page also closes it, and so does Escape. On supported phones, use the system media controls for playback, seeking and chapter changes.

The gear, in the small or the large player, holds the speed and the language. Swipe, drag or scroll the speed drum from 0.5× up to 3×, or tap a number to jump there. The up and down arrow keys also turn it. The gear shows the speed when it is not 1×. The languages (English, Français, Italiano) appear when a guide has a translation and change the recording and transcript from the same paragraph. Click outside the menu or press Escape to close it.

The route button on the player's map shows all the stops of the guide. Press it again to follow the narration. Field notes and field recordings sit at the end of the transcript, before Further reading. To find places near you, ask Explore “What’s near me?”

Try Bogotá for the 1890 plan with an approximate overlay on today's streets, Manizales for the two cathedrals, Torres del Parque for the radial floor plan and Ingapirca for the drainage proposal. The historical scan loads on demand. Open `#bogota/1890` to compare the plan with today’s streets at the corresponding passage. The comparison opens paused for a new listener. To regenerate the registered image from the original atlas scan, run `sh scripts/bogota-plan.sh /path/to/atlas.jpg` with GDAL installed. The six architectural field notes are original scripts narrated by Rowan, with a link to the source for each. Regenerate those clips separately with `uv run --script scripts/generate-audio.py /path/to/models --field-notes`. Run `node scripts/check-audio.mjs --all` after changes.

The field notes also include three documentary recordings. The Galápagos penguin call is from [E bailey’s video](https://commons.wikimedia.org/wiki/File:Gal%C3%A1pagos_Penguin_calling,_16_July_2025_-_Spheniscus_mendiculus.webm) (CC0). In Leticia, the [common potoo](https://commons.wikimedia.org/wiki/File:Common_Potoo_%28Nyctibius_griseus%29_%28W1CDR0000523_BD1%29.ogg) and [horned screamer](https://commons.wikimedia.org/wiki/File:Horned_Screamer_%28Anhima_cornuta%29_%28W1CDR0000523_BD3%29.ogg) are recordings by Richard Ranft, © The British Library Board, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Both are from Amacayacu National Park, August 1988, excerpted to 32 seconds, level adjusted, faded and converted to MP3. The [Bogotá plan](https://commons.wikimedia.org/wiki/File:AGHRC_%281890%29_-_Plano_de_Bogot%C3%A1.jpg) comes from the 1890 atlas and is in the public domain.

All 407 guides have three topic shortcuts. The 47 destinations include subjects such as Architecture, History or Basketry. Sight guides explain individual landmarks. Activities follow the visit in order and end with either an observation on site or a **Compare** chapter with a related photograph and map. When a sight lacks coordinates the player shows the town as an area map.

Edit `AUDIO_COMPARISONS` in `audio.js` to change the opening heading (or numbered visit shortcuts), related sight, closing heading or narration. For a visit that ends on site, supply three numbered shortcuts and omit the comparison fields. The coffee farm has **Nursery**, **Milling** and **Tasting**. The separate Finca El Ocaso sight guide compares the harvesting basket with the work of Filandia’s weavers. Use `visitEdits` and `sightCuts` to select passages from the written guides without changing the pages. Run the audio generator after editing headings or spoken text. Add a `topic` label to a chapter to make it a shortcut. Changing this label does not change the audio. Open the transcript and scroll to Further reading for the sources. Bogotá’s shorter river walk is linked from Walks and the Eje Ambiental sight. Both use the same recording.

Rowan narrates all 407 guides in English, French and Italian using the fast Drama 3 preset, about 1.32× the original Drama 3 pace. The player starts at normal speed because the faster delivery is already in the MP3s. The recordings cover 47 destinations, 313 sights, 42 activities and five additional museums. The other 14 museums share their recordings with the corresponding sights.

For the 48 sights without a full article in `sights.js`, the narration uses the introduction, background and observation tip from `guides.js`, then a comparison from `audio.js`. The market in Cali has its own spoken version. Edit `AUDIO_TRANSITIONS` in `audio.js` to change the sentence that leads into a chapter. It shares the opening paragraph so that article links stay in sync. Update the French and Italian opening paragraphs and rebuild the affected recordings after a change.

Playing a recording loads one MP3, which the service worker saves for offline replay. Seeking within a chapter is available for the recorded voice. If a recording is unavailable, the player tries browser speech and keeps the transcript accessible.

Expanding the player pairs the current photograph and detail map with the transcript. On wide screens the text sits beside them. Tap the open book to hide or show the transcript. Tap the photo for a larger view and credits, the camera to browse photos, or the map’s expand button for a closer look. Scrolling the transcript lets you browse without seeking. **Follow audio** brings you back.

During Bogotá’s Avenida Jiménez passage the player automatically compares the 1890 plan with [OpenStreetMap](https://www.openstreetmap.org/copyright) streets. The alignment and highlighted avenue are approximate. The divider reveals the river as the narrator names it, then settles between the maps. Drag it for a closer look. Choose **Follow audio** to resume tracking after dragging the divider. With reduced motion enabled, the divider stays manual. In the chapter list, tap a title to read ahead without moving the audio. The play icon beside each title starts that chapter. Search results also start playback. In the transcript, tap a sentence to hear it. From the keyboard, each paragraph has its own play button.

Rowan links a change of subject to a detail in the preceding chapter. The pauses are part of the recording. Most last 0.6 to 0.8 seconds at normal speed. Comparisons across destinations allow about 1.1 seconds. Playback keeps the selected speed during chapter changes, including in the background. The title, photos and transcript follow the recording clock.

Photos, studies and maps normally follow the audio. Select a thumbnail, numbered pin, underlined place name or study to preview it while the narration continues at its own pace. Choose the play icon beside the preview time to hear that passage. **Follow audio** (the waveform on small screens) returns to the speaker. **Transcript** returns to the link you followed. The gallery has its own play and pause button for the same recording.

Each guide remembers its position on this device. Closing the player or starting another guide saves your place. Finishing the recording clears it and offers related guides under **Listen next**. Tap one to hear it, in the open player or on the small bar. Play and next start the first suggestion, and previous repeats the guide that just ended. If its page is open, the page changes with the audio. Switching to a device voice resumes at the current paragraph. Device voices follow word boundaries where supported and otherwise update at chapter changes.

On the Guide list and individual articles the main map highlights a stop without changing your zoom or position. The route button on the player's own map switches it between all stops and the speaker. Dotted links in walking guides indicate stop order only. They skip approximate locations and the concluding comparison. All 47 destination transcripts have underlined place names. As you listen, the map highlights the active location and traces mapped streets. The dotted axis in Bogotá illustrates the direction of growth. Untagged guides show their subject and a location or area map.

### Linking the script to photos and the map

In `audio.js`, start a paragraph with a tag such as `[scene:monserrate] In Bogotá, the easiest way…`. Put the first tag at the start of the guide. A mapped landmark with its own photograph can appear between tags when there is time to see it. Each key in `AUDIO.scenes` has a short `name` and a `photo` key from `photos/catalog.js`. Set `index: 1` for the second photo. The pin uses the sight’s coordinates, or you can supply `ll: [latitude, longitude]` for a different viewpoint or area. Pins are approximate.

For a photo in a destination guide, use its catalogue key directly, such as `[scene:cocora/1]` for a sight or `[scene:cocora@1]` for the second destination photo. The `completeAudioGuides()` function also builds chapters from the editorial text in `sights.js` and `visits.js` for entries without standalone scripts. The `stops` table associates activity chapter numbers with photos. Both the player and generator use this same function.

To focus on a street or landmark without changing photos, wrap its spoken name in a map tag, for example `[map:capitol@0.35|National Capitol]`. The detail map follows the recorded word timing or the text boundary for device speech. The 35% offset is a fallback when word timings are unavailable. Use a key from `AUDIO.scenes` or define a point in `AUDIO.features`. Reuse a sight’s coordinates with `photo: "filandia/1"` or supply `ll: [latitude, longitude]`. Each destination needs at least two distinct timed locations. For a street or transport link, add a `line` of latitude and longitude pairs. Use `axis: true` to distinguish a schematic axis from a street. Recheck timing if you edit a paragraph.

The script loader removes the tags before narration, transcript display, copying and recording checks. Changing a tag or its photo reuses the recording. Changing the words or paragraph breaks requires new audio and timestamps.

### Drawing along with the narration

Photos and mapped locations follow the narration. Open **Chapters → Visuals** to preview a study where one is available. Use **Drawing** to reveal a tracing or **Photo** to return to the original. Tap the drawing to enlarge it. Pausing reveals the completed drawing. The overview map stays independent.

Use a study only when it explains a specific passage. In `audio-studies.js`, `add` links a study to a specific paragraph and `comparisons` pairs photographs for selected closing passages. Check both images and label the visible difference. Leave the scene alone if the comparison is about an idea that the photographs cannot show. Never substitute a generic symbol for a missing photo. Use `trace` only when following the line helps explain the passage. Ordinary mentions already highlight the feature on the map.

Chapter and paragraph numbers start at zero. The player follows the recording clock, including pauses, speed changes and seeking. Reduced motion shows the completed study immediately. Device voices advance at word boundaries when the browser supplies them.

Add one `[draw:key]` tag at the start of a paragraph, after any `[scene:…]` tag. Use `[draw:key@0.14-1]` to start 14% into that paragraph and stop at its end. These fractions refer to the current paragraph, so an illustration can start after a photograph appears. Leave one space after each tag. The script loader strips the tags before recording.

Define the key in `GuideArt.plates` in `audio-art.js`. Give each study a short title and a description for readers who cannot see the drawing.

- **Sketch** — Draw on a 640 × 360 sheet. Each entry in `strokes` is `[start, end, SVG path, colour, width]`. Start and end are fractions of the drawing’s own time span. Each capital M begins a separate stroke. Optional `labels` use `[start, x, y, text]`. See `corner` and `wall` in the Filandia guide.
- **Shading and references** — In `architectureStudies()`, an optional `fills` entry contains a start fraction, a closed SVG path and a colour. Combine nested paths to create openings. Use `sources` for pairs of labels and HTTPS links. The enlarged view includes the description and references. Cartagena and Riosucio use simplified modern [OpenStreetMap](https://www.openstreetmap.org/copyright) geometry from OpenFreeMap as context for historical interpretation.
- **Photo overlay** — Add the catalogue key in `photo`, the optional zero-based image `index`, and the original `size` in pixels. Trace the uncropped image. For example, `[scene:torres] [draw:arena]` uses the 500 × 368 photograph of Torres del Parque. Check alignment again if the source photo changes.
- **Map trace** — Set `map` to an entry in `AUDIO.features` with a geographic `line`. Start the drawing at the same fraction as its map mention and end by the next mention. For example, `[draw:calle@0.0479-0.5] From the square, follow [map:filCalle7@0.0479|Calle 7, the Street of Stopped Time].` The player traces the line during the first half of the cue, then holds it in place. Use surveyed or mapped coordinates for the line. Illustrative plans belong on a separate sheet.

Run `node scripts/check-audio.mjs --all` after editing. It checks timings, image changes, street references and the recording hashes.

### Recording checks

After editing an audio script, renaming a place or reordering sights, run `node scripts/check-audio.mjs --all` to check the recordings against the guide. For the current Rowan recordings, follow the [Drama 3 generation instructions](scripts/drama3.md). Use the fast preset, validate the staged files, then replace the audio and timing files together. MLX Whisper aligns the narration with the text. Unmatched words use interpolated timestamps.

### Alternative Kokoro recordings

To generate a Kokoro version, download `kokoro-v1.0.onnx` and `voices-v1.0.bin` from the [Kokoro ONNX model release](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0) into a directory outside the site. With Node and uv installed, run

```sh
uv run --script scripts/generate-audio.py /path/to/models
node scripts/check-audio.mjs --all
```

Use blank lines in a chapter's text to mark pauses and give the transcript its paragraphs. Chapter titles are for navigation and stay silent. To update a selection, append e.g. `--only places/bogota sights/cocora/0 visits/salmona-tour` to the generation command.

For an audiobook reading, `--audiobook` keeps Rowan's voice blend and uses the English pronunciation model throughout, including place names. It keeps more consecutive sentences together, balances longer passages at sentence boundaries and gives questions a little more time. Its native Kokoro speed setting is 0.85, tuned to the Bogotá narration, with 96 kbps mono MP3. Use `--speed 1.0` for a brisker reading. The standard profile uses 1.05 and 64 kbps.

To try a recording outside the site, run

```sh
uv run --script scripts/generate-audio.py /path/to/models --audiobook --output-dir /path/to/preview --only places/bogota
node scripts/check-audio.mjs --audio-dir /path/to/preview
```

Omit `--only places/bogota` to render the full catalogue. Add `--all` to the check to require every guide. Both profiles cache completed guides separately. Rerunning the same generation command without `--output-dir` writes the results into the site and reuses the cached audio. Keep the same profile and speed when adding timings.

New guide recordings also produce a small `.words.json` file beside the MP3. The generator reads phoneme durations from Kokoro and aligns them with the script. It stores a copy of the model with duration output enabled in the local guide cache. To add timings to an existing Kokoro recording without replacing the MP3, run

```sh
uv run --script scripts/generate-audio.py /path/to/models --timings-only --only places/bogota
node scripts/check-audio.mjs --all
```

Use the original voice and synthesis speed. This reruns synthesis and checks each paragraph against the published timings. The optional file contains the recording and script hashes plus `startsMs[chapter][paragraph][word]`, the absolute playback time in milliseconds for each whitespace-separated word. The timestamps approximate speech onsets. Joined words and expanded numbers can be less precise. The generator embeds word timings in `audio/recordings.js` under `wordTimes`. Each paragraph starts with an absolute timestamp followed by intervals in milliseconds. All 407 guides can highlight words and sentences without a separate network request. Mapped mentions and their photos also use the word clock. The audio check verifies that the bundled timings match the original timing files for each recording.

The standard profile uses Spanish pronunciation for names in `SPANISH`. The generator caches completed recordings under the model directory so you can resume a run or update individual scripts. Use `--jobs 1` on a smaller machine. Publish `audio/recordings.js`, the MP3s and their matching `.words.json` files together. The site needs no model files or speech API key.

## Photos

For a smaller booklet, choose **Pictures → Smaller PDF**, then **Print → Save as PDF**. This option resizes photos to their visible area at up to 120 ppi and raster map backgrounds to 144 ppi in the browser. The Ink atlas, text and links stay sharp. Keep **Real photos** for the highest print quality. The original files and offline photo cache are unchanged.

The website and booklet share the illustrated atlas style, Archivo headings, Source Serif 4 reading text and four altitude colours. The website opens each destination with the same local photo as the booklet and adds online gallery photos when available.

The booklet uses local JPEG copies of Wikimedia Commons photos for destinations and sights. Each destination has two cover images. Each sight has its own photo keyed by destination and original sight index in `photos/catalog.js`. Include the photographer, licence, source page, pixel width, optional caption and licence URL for each image. For panoramas wider than 2.1 to 1, append the pixel height so print layouts reserve the original proportions. Featured panoramic sights span both columns. Caption a related subject or nearby view when the photo does not show the exact site. The booklet links back to the originals in Photos. Use Trip → Today → Offline to save the photos before losing connectivity. Run `node scripts/check-photos.mjs` after updating sights to check for missing files, duplicate images and incomplete credits.

Restaurant and hotel photo pairs live in `photos/venues.js`, keyed by the listing name so the same venue can appear at several stops. The booklet excludes example dishes and links each remaining picture to its source. Restaurants with only example photos keep their text and links. The website shows the source in the photo viewer. Food photo labels appear only on the website. The booklet labels nearby views. Use `venue` only when the source identifies that location and `example` otherwise. Use `hotel` for the property itself and `area` for nearby views. These third-party photos retain their original rights. Check permissions before publishing them.

The website also loads galleries online. Sights with a direct match use their local photo. For the others the site uses the Wikipedia article in its `wiki` list in `guides.js`. For a specific Wikimedia Commons photograph, use its exact title with the `File:` prefix. Without an article, the site takes the first Wikimedia Commons photo whose file name carries the name of the sight. A wrong one? Put your own in `photos/` and add a line to `MY_PHOTOS`: `"barichara/2"` is the third sight of Barichara.

## The planner

Your changes stay in your browser. "Copy link" makes an address that holds your plan, for the others. To change the starting plan for everyone, edit `days.js`. Run `node scripts/check-itinerary.mjs` to check dates, overnight stops, day plans and flights.

## Printing the book

Every paper size prints the same pages with the same page numbers. A4 is the A5 book, 41% larger.

- **A5 pages, for a print shop** and **A4 pages** give single pages in reading order. The page count is a multiple of four, so a print shop can arrange them for any binding. The pages have no bleed.
- **A5 book, cut and bind** and **A5 book, fold in sets** arrange the pages on A4 sheets for an office printer.

**Paper → A5 book, cut and bind** is the default. A photo page opens each place, the practical text follows, sights run in two columns, and restaurants get their own pages. Hotels are left out: you book them before the trip, and the website lists them. The screen shows the pages in reading order. The printer gets A4 sheets with two leaves each.

1. Print double-sided in landscape, flipped on the short edge, at 100% scale without margins. Test the first two sheets (pages 1 to 4 of the print job) before printing the rest.
2. Every sheet has a line at the top and at the bottom, in the middle. Lay a steel ruler along both and cut with a blade, a few sheets at a time. Keep the sheets in order.
3. Turn the right-hand pile around by 180° and put it under the left-hand pile.
4. Clamp and glue the uncut edge. Half of every sheet prints upside down so that the spine always falls on the straight factory edge and the hand-cut edge is always the outer one, where the chapter tabs run off the page.

**Paper → A5 book, fold in sets** needs no cutting. Up to ten sheets make one booklet to staple. A thicker book is split into sets of about four sheets (16 pages), called signatures:

1. Print double-sided in landscape, flipped on the short edge, at 100% scale without margins.
2. Take one set at a time and fold it along the dashed ticks at the top and bottom of the inside pages.
3. Stack the folded sets. Each has a black bar on its fold, one step lower than the set before. A clean staircase down the spine means that no set is missing, doubled or out of place.
4. Pierce the six dots on the middle spread of each set and sew the sets together. Glue the spine afterwards. Glue alone only holds the outer sheet of each set.

Illustrated sights use the same labelled views in the article and in the booklet. Numbers or letters in the text identify parts of the drawing and photograph. Each group moves together to the next column or page if space runs out. Drawing sources appear with the illustration. Photo credits and licences are listed by page under Credits. The drawings-only option keeps the diagrams and their explanations.

The chapters follow each other without blank pages. Each opens with a photo, a list of its sights with page numbers and a locator map. It ends with a street or trail map of the same numbers. Each sight has two tables: time, admission and access first, then its history. A sight at the top of a page can take the full width when its photo has enough detail. `booklet.js` lays out each chapter several ways and keeps the one with the fewest pages and gaps. When the last page of a chapter is not full, the chapter is set again with smaller photos, which may save that page. The `weak` list in that file names the photos the book leaves out because they repeat another one or show little.

`booklet-figures.js` adapts the website drawings to paper: labels of at least 6 pt and one set of colours on white. `photos/print/` holds larger copies of the wide photos and lighter copies of the dark ones. `scripts/print-photos.py` makes them and `photos/print.js`. `scripts/local-maps.py` draws `map/local/*.svg` from OpenFreeMap tiles.

The inner margin is 18 mm to leave room for glue or stitching. In `booklet.css`, sizes are written as printed in A5 and multiplied by `--up`, because every page is laid out at A4 size and printed at 71% in A5.

## Booklet artwork and maps

The front cover uses an original, decorative map of the northern Andes in `art/andes-atlas.svg`. The title, dates and edition are live type. The back pairs a drawing of Cotopaxi or Nevado del Ruiz with a 16 km wide strip of terrain beneath it. The contour interval is 50 m. The numbered map inside uses geographic coordinates. The default Ink atlas reuses the cover’s frame, grid, grain and woodcuts as vectors. The peaks, towns and trees are decorative. The numbered dots use the same altitude colours as the facing index. The Galápagos appear in a separate inset.

The SVGs and relief rasters ship with the website. The back covers combine the frame and illustrated symbols from `art/andes-atlas.svg` with `scripts/andes-back.svg.in` and the summit contours. Editions with a day plan show the elevation profile beside the destination index. To rebuild the back covers and inside maps, install `uv` and `curl` and run the commands below. The scripts download their inputs once and cache them in the specified directory.

```sh
uv run --no-project --with numpy --with scipy --with contourpy --with shapely python scripts/draw-terrain.py /tmp/guide-terrain
uv run --no-project --with numpy --with scipy --with pillow --with contourpy --with shapely --with pyshp python scripts/draw-atlas.py /tmp/guide-terrain
```

[Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) provide SRTM and GMTED2010 terrain data courtesy of the U.S. Geological Survey and global ETOPO1 terrain data from the U.S. National Oceanic and Atmospheric Administration. Coastlines and country boundaries come from [Natural Earth](https://www.naturalearthdata.com/).

## Zooming into a place

The Guide and trip maps show local recommendations from zoom 11.5. Tap a group to zoom in. Only entries with coordinates get local pins. For an exact address, use Directions. The guide stores approximate restaurant and accommodation locations from [Overture Maps Places](https://docs.overturemaps.org/guides/places/) locally. See [data credits and licenses](venue-data-licenses.txt).

The Guide, Trip and audio player maps show regional [EOxCloudless](https://cloudless.eox.at/) imagery from zoom 9. When local pins appear at zoom 11.5, they switch to [Mapbox Satellite](https://docs.mapbox.com/map-styles/reference/satellite/) through maximum zoom. The folded map button switches to streets. Tap the satellite to return to imagery. The player remembers its own layer choice while zooming and changing scenes.

For local use, follow `config.example.js` or set `MAPBOX_TOKEN` in `config.js` to one public token (`pk.`) with style read access. It is visible to visitors. Use a dedicated token with [URL restrictions](https://docs.mapbox.com/accounts/guides/tokens/) for the deployed site. The [Static Tiles API](https://docs.mapbox.com/api/maps/static-tiles/) counts tile requests toward your Mapbox account usage. The site requests 512 px tiles and uses @2x on high-density screens. The Mapbox logo comes from the [attribution guide](https://docs.mapbox.com/help/dive-deeper/attribution/).

The browser can reuse fresh satellite tiles across visits in the same profile. [Mapbox’s Static Tiles API](https://docs.mapbox.com/api/maps/static-tiles/) defaults to a 12-hour device cache. Each response’s cache headers determine its lifetime, and the browser can evict tiles earlier. With multiple tokens, the guide remembers the selected list index so the tile URLs stay stable. Reordering the list or switching screen density can cause a fresh download.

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
| `data.js` | Places, museums, tour guides and recommendations from friends (`FRIENDS`) |
| `days.js` | Daily schedule, group itineraries, optional trek and chapters |
| `food.js` | Restaurants and hotels, with their kind, price, links and a star for a detour |
| `venue-locations.js` | Public venue coordinates keyed by destination ID and the exact name from `food.js` |
| `trips.js` | Things to do, trip facts, checklist, packing list, phrases |
| `place-essays.js` | History and architecture essays with sources, shared by the place pages and the printed destination chapters. The recorded narration has its own scripts. |
| `editorial.js` | Headings, openings and closing observations for sights and activities. The Torres del Parque illustrated sequence lives in `sights.js`. |
| `guides.js` | The long guide of each place: story, sights, walks with heights, plan for each date, food, safety, sources |
| `place.js`, `dayplan.js` | How a place page looks, and the drawing of one day |
| `booklet.js`, `booklet-map.js`, `booklet-figures.js`, `photos/print.js`, `booklet.css` | The printed booklet: a guide to the places, with or without the day plan, for the trip, one place or your own choice. The illustrated map cover is shared by all editions. The contents faces a full-page map and shares its numbers. An edition with a day plan has a separate numbered index there. The map has four styles to choose from. Ink atlas uses the cover’s grid and colours, with repeating woodcut peaks for the Andes. White relief raises Colombia and Ecuador above the surrounding countries. Graphite adds contour lines. Coastal relief shows the ocean floor. The places guide lists destinations by country and then by name. Its contents link directly to each destination and its activities and restaurants. A dash means that section is absent. The head names the place on left-hand pages and the section on right-hand pages, and the page number links to the contents. Destination photos face the outer edge. Introductions and longer narrative paragraphs are justified with hyphenation. Short descriptions, practical notes, captions and lists are left-aligned. A sight can span both columns when its photograph, facts and story fit together on the page. Larger gaps at the end of a chapter become a dotted area for notes. Editions with a day plan follow the itinerary. Each destination opens with the same illustrated guide text and sources used on the website. A trip or custom edition ends with two facing pages of Spanish phrases, a page to read a menu and the emergency numbers. The words are in `PHRASES` and `MENU` at the top of `booklet.js`, and words of one country print only when the edition goes there. Contents with page links, clickable titles that open Google Maps, separate controls for venue websites and Check dates, a section picker, real photos or drawings, an A5 book to cut and bind, a folded A5 booklet, or single A5 or A4 pages. Loaded only when opened (`#booklet-all`, `#booklet-quito`, `#booklet-choice`) |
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
