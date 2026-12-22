# Colombia and Ecuador guide

A static travel site: trips, things to do, places, museums, food, hotels and planning tools. No build step.

## Put it online

1. Create a repository and add these files at its root.
2. Settings > Pages > Deploy from a branch > `main` / root.
3. The address appears on that page after a minute or two.

The site is public, and the itineraries show exact travel dates. `noindex` asks search engines to skip it, but anyone with the link can read it.

## Photos of the sights

Every picture is a drawing until a photo loads. Restaurants and hotels keep their drawing: their photos belong to them, so the page links to them instead. A sight shows the main photo of its Wikipedia article (`wiki` in `guides.js`). Without an article, the site takes the first Wikimedia Commons photo whose file name carries the name of the sight. A wrong one? Put your own in `photos/` and add a line to `MY_PHOTOS`: `"barichara/2"` is the third sight of Barichara.

## The planner

Your changes stay in your browser. "Copy link" makes an address that holds your plan, for the others. To change the starting plan for everyone, edit `days.js`.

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
| `booklet.js`, `booklet.css` | The printed booklet: a guide to the places, with or without the day plan, for the trip, one place or your own choice. Real photos or drawings, A4 pages or folded A5 sheets. Loaded only when opened (`#booklet-all`, `#booklet-quito`, `#booklet-choice`) |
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
| `sw.js` | Offline copy. Add new files to its list, and at every update raise the number in `guide-13` and in every `?v=13` of `index.html` together, so that no browser mixes old and new files |

To try it on your computer: `python3 -m http.server`, then open http://localhost:8000.

## Services it uses

Maps: Google Maps, with your key. No key needed for the rest. Forecast: [Open-Meteo](https://open-meteo.com/). Exchange rates: [ExchangeRate-API](https://www.exchangerate-api.com). Photos: Wikipedia and Wikimedia Commons. Streets: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors. Terrain map: [Natural Earth](https://www.naturalearthdata.com), public domain. Town altitudes: [GeoNames](https://www.geonames.org). Typeface: Archivo, in `fonts/`, under the Open Font License.

Bookings, costs, notes and pins are stored only in the visitor's browser, never in this repository.
