# Portfolio(9) source map

Built from `Portfolio(9).html`, using the original `existential_Portfolio.zip`
as the assets and deployment base.

## CSS
- `css/main.css`: source style block 1.
- `css/sections.css`: source style blocks 2–11, in original cascade order.
- CSS declarations are extracted verbatim; no selector/rule is rewritten.

## JavaScript
- `hero-pointcloud.js`: source script 1 — hero point-cloud animation.
- `faq.js`: source script 2 — FAQ interaction.
- `scene.js`: source scripts 3, 14, 15 — hero/section scroll state, scroll handoff,
  and persistent WebGL tunnel renderer.
- `process.js`: source scripts 4, 10 — process observer and six-stage evolution canvas.
- `footer-logo.js`: source script 5 — footer logo/year.
- `about.js`: source script 6 — About animation.
- `selected-work.js`: source script 7 — selected-work animation.
- `whatsapp.js`: source script 8 — floating WhatsApp link.
- `soundtrack.js`: source script 9 — soundtrack controls.
- `brand-system.js`: source scripts 11, 12, 16 — brand case-study and grid reveal.
- `swarm.js`: source script 13 — swarm animation.

All 16 executable source scripts are included exactly once. The large
selected-work script is retained in full. JSON-LD metadata remains in index.html.

`SOURCE-MAP.md` is a development reference and is not required for deployment.
