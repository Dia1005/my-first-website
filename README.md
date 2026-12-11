# TALL ORDER — Stack it your way

A one-page burger builder in plain HTML, CSS and JS with no libraries. Tap a layer in the tray and it drops onto the bun. Tap a layer in the burger to pull it off. Then crown the burger.

Open `index.html`, or serve the folder:

```
python3 -m http.server 8000
```

## Editing content
All content lives in the lists at the top of `js/main.js`: `BRAND`, `MENU`, `BUN`, `LAYERS`, `SIDES`, `START` and `MAX_LAYERS`.
Each layer has `W` (width, where 1 is the bun's width), `ratio` (image height ÷ width), `rise` (the share of its height it adds to the stack) and `sink` (the share of its height it sinks into the layer below).

## Images
Ingredient images are in `img/`, as WebP files 1200 px wide. To convert your own images:

```
pip install pillow
python3 scripts/to-webp.py path/to/folder -o img
```

The script prints each image's `ratio`. Copy that value into the layer in `main.js`.
