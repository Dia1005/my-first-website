# Tall Order — Stack it your way

A one-page burger builder in plain HTML, CSS and JS, with no libraries. Tap a layer in the tray and it drops onto the bun. Tap a layer in the burger to take it off. Fries and a shake stand next to the burger. "Crown it" lowers the top bun, adds a flag and shows the order card.

Built step by step from the Tall Order build guide.

## Running it

```
python3 -m http.server 8000
```

## Making it yours

- **Content:** the lists at the top of `js/main.js`: `BRAND`, `NAV`, `BUN`, `LAYERS`, `SIDES`, `START`, `MAX_LAYERS`, `BUN_CM`. Set the "Find a table" link in `BRAND.cta.href`.
- **Colours:** the six variables at the top of `css/style.css`.
- **Real orders:** send them from `crown()` in `main.js`. The layers are in `live()`, bottom to top, and the sides are in `state.sides`.

## Images

All images are in `img/`, as WebP files 1200 px wide, each under 150 KB. To convert new ones:

```
pip install pillow
python3 scripts/to-webp.py path/to/png-folder -o img
```

The script prints each image's `ratio`. Then adjust the layer's `rise` and `sink` in steps of 0.05 until it sits right.
