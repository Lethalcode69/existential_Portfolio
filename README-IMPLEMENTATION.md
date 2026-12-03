# existential_Portfolio — Portfolio(9) implementation

This project is rebuilt from the complete `Portfolio(9).html` source. The
original `existential_Portfolio.zip` is used only as the base for assets,
favicons, audio, and hosting/deployment configuration.

## Updated files
- `index.html` — complete Portfolio(9) page markup and metadata.
- `css/main.css` — source style block 1.
- `css/sections.css` — source style blocks 2–11 in original cascade order.
- `js/` — all 16 executable inline scripts from Portfolio(9), mapped into the
  11 established module filenames. Every source script is included exactly once.

## Background and scroll animation ownership
- `scene.js`: source scripts 3, 14, 15. This is the sole owner of the hero-to-
  section scroll controller, section handoff and `#hole` WebGL tunnel renderer.
- `process.js`: source scripts 4 and 10. Includes the six-stage `#evolve` /
  `#evc` floating-object canvas.
- `swarm.js`: source script 13 only. It owns the separate swarm canvas.
- `brand-system.js`: source scripts 11, 12 and 16.

## CSS cascade
All 11 style blocks are extracted verbatim and kept in source order. The old
standalone `css/hole.css` has been removed because the authoritative tunnel
styles are part of Portfolio(9)'s style blocks 7 and 11 in `sections.css`.

## Preserved
The original `assets/` directory and deployment/configuration files are retained.
Git internals are excluded from the delivery.

## Install
Back up your existing project, then replace it with this project folder. Keep
all relative paths intact. The README and source map are for development only
and are not required for deployment.


## December 2026 refinement

- The homepage tunnel remains a continuous background through the evolution and focus-area sections; the `#cap` surface is transparent while the tunnel is active.
- The homepage footer is pure black.
- Case-study and brand-guideline opening surfaces use static gradient backgrounds; the animated homepage tunnel is no longer moved into those overlays.
- Case-study footers use a solid black surface.
