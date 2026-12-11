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

## Christmas look

The page is in Russian, with prices in roubles. `css/holiday.css` and `js/holiday.js` add the Christmas look on top of the regular page:
- a photo backdrop, `img/xmas-bg.webp`: a red wall, fairy lights, fir branches and a wooden table. The script lines up the back edge of the table with the spot where the burger stands, and the lights flash when a layer lands;
- Ded Moroz (`img/xmas-moroz.webp`) on the left and an original green furry thief (`img/xmas-thief.webp`) on the right, both standing behind the table. The thief creeps closer as the stack grows and ducks under the table when you crown the burger;
- falling snow, Santa's hat on the top bun and a name for the burger you built;
- a countdown to the New Year, and fireworks when the burger is crowned.

The three pictures were generated for this page, and the characters were cut out of their backgrounds.

To go back to the green look, delete two lines from `index.html`: the `holiday.css` link and the `holiday.js` script. Also remove the `scene` block and `class="xmas"` from `<body>`, and the two `who-wrap` blocks.
