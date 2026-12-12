# SMASHBUR — Собери свой бургер

A one-page burger builder in plain HTML, CSS and JS, with no libraries. Tap a layer in the tray and it drops onto the bun. Tap a layer in the burger to take it off. Fries and a shake stand next to the burger. "Crown it" lowers the top bun, adds a flag and shows the order card.

Built step by step from the build guide.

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

## Logo

The logo is drawn in SVG in `js/main.js` (`LOGO_MARK`): a smashed burger with a wide crispy patty, squinting from the hit, with three impact lines above it. Next to it is the wordmark SMASH**BUR**, slightly pressed flat. The mark flinches each time the stack squashes and when you hover it. The favicon is the same mark.

## Christmas look

The page is in Russian, with prices in dollars. `css/holiday.css` and `js/holiday.js` add a Christmas look in the style of a minimal Christmas poster, on top of the regular page:
- a Christmas tree is cut out of deep red paper, with a gold star on its tip;
- the burger grows inside the tree, on a white podium on a light floor;
- Ded Moroz (`img/xmas-moroz.webp`) and an original green furry thief (`img/xmas-thief.webp`) peek from behind the edges of the tree. The thief creeps closer as the stack grows and ducks below the floor when you crown the burger;
- the star winks when a layer lands, and shines and sends up fireworks when the burger is crowned;
- there is a countdown to the New Year, and a red line «★ С Новым годом ★».

The two characters were generated for this page and cut out of their backgrounds.

To go back to the green look, delete these two lines from `index.html`: the `holiday.css` link and the `holiday.js` script. Also remove the `tree` and `podium` blocks and `class="xmas"` from `<body>`.
