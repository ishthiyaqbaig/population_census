# Interactive World Population Map

This is a small demo that shows population data on a world map using Leaflet and a sample dataset.

Files
- `index.html` — main page (uses Leaflet via CDN)
- `styles.css` — styling
- `script.js` — loads `data/population.json` and renders markers
- `data/population.json` — sample population data for a few countries

Run
- From the workspace root run:

```bash
cd "C:\Users\ishth\OneDrive\Desktop\internship"
python -m http.server 8000
```

- Open http://localhost:8000/world-map/ in your browser.

Notes
- This demo uses remote Tile and Leaflet CDN resources — you need internet access to load tiles and Leaflet.
- Want more countries or a choropleth? I can add GeoJSON country boundaries and a full dataset.
