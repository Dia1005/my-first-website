# BIG BILL — Stack it your way

A one-page "build your own burger" site. Plain HTML, CSS and JS, with no libraries and no build step.

Open `index.html` through any static server (for example, `python3 -m http.server`) and go.

## Where things live

- `index.html`: the page structure
- `css/style.css`: the look, the stack geometry and the phone layout
- `js/main.js`: **all content is in the lists at the top**: `BRAND`, `MENU`, `BUN`, `LAYERS`, `SIDES`, `START`, `MAX_LAYERS`
- `img/`: transparent WebP cut-outs of every ingredient

## Layer numbers

Each layer has `w`, `ratio`, `rise` and `sink`, all measured against the bun width `W` (the CSS variable `--W`):

| field   | meaning                                                            |
|---------|--------------------------------------------------------------------|
| `w`     | layer width, where 1 = bun width                                   |
| `ratio` | image height ÷ image width                                         |
| `rise`  | share of its own height that the layer adds to the stack           |
| `sink`  | share of its own height that it sinks into the layer below         |

`layout()` in `js/main.js` walks the stack bottom to top with a running "top" value:
`bottom = top − h × sink`, then `top += h × rise`, where `h = w × ratio`.
