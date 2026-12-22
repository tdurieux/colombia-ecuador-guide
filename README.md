# Colombia and Ecuador guide

A static travel site: trips, things to do, places, museums, food, hotels and planning tools. No build step.

## Put it online

1. Create a repository and add these files at its root.
2. Settings > Pages > Deploy from a branch > `main` / root.
3. The address appears on that page after a minute or two.

The site is public, and the itineraries show exact travel dates. `noindex` asks search engines to skip it, but anyone with the link can read it.

## Change it

| File | What is in it |
| --- | --- |
| `data.js` | Places, museums, restaurants, hotels, guides and the outline of each trip |
| `trips.js` | Things to do, details of each day, checklist, packing list, phrases |
| `photos.js` | Which photo each page uses. Your own pictures go in `photos/` and `MY_PHOTOS` |
| `travel.js` | Map pins, self-guided walks, and the On the road page |
| `app.js`, `style.css` | How it works and looks |
| `sw.js` | Offline copy. Add new files to its list, and raise the number in `guide-3` |

To try it on your computer: `python3 -m http.server`, then open http://localhost:8000.

## Services it uses

No keys or accounts. Map tiles: [OpenStreetMap](https://operations.osmfoundation.org/policies/tiles/). Forecast: [Open-Meteo](https://open-meteo.com/). Exchange rates: [ExchangeRate-API](https://www.exchangerate-api.com). Photos: Wikipedia. Map library: Leaflet 1.9.4, included in `vendor/`.

Bookings, costs, notes and pins are stored only in the visitor's browser, never in this repository.
