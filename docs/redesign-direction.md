# Redesign direction (Dec 2026)

Supersedes the dark violet direction in the original spec. Prototype lives on
the `redesign` branch; nothing is deployed.

## Homepage concepts

**A. The model (prototyped).** An ivory architectural maquette on a charcoal
plinth. Scrolling lifts the roof and cranes the camera overhead into a floor
plan; each room is one part of the experience (Roblox, Capital One,
TouchDrive, Texas Convergent, Research, Teaching) and holds one recognizable
object: a meeting table, desks with monitors, a car on a workbench, three team
tables, server racks, a classroom. The café is a neighbor building on the same
street, so the ending is the camera leaving the studio and crossing to the
café door.
*Why:* the metaphor shows breadth without ranking anything, the white-model
style looks deliberate with procedural geometry (no 3D assets to source or
license), and it connects to the café without a tonal jump.

**B. Product stage.** One object per chapter on a seamless ivory stage, lit
and turned like a product reveal: a notebook, a sensor prototype, a server
blade, a whiteboard. Closest to the Apple reference. Each object needs to be
modeled to a high standard to hold up at full screen, and the chapters stay
disconnected from one another.

**C. Paper and light.** Type-led. A stack of paper sheets (PRD, paper, pitch
deck, syllabus) that fans, folds, and restacks with scroll under a raking
light. Lightest to build and to load; the least memorable of the three.

## Shreya's Café

A cutaway diorama, about 8 x 6 m, open on two sides like a section model.
Cream plaster, sage wainscot, oak floor, walnut counter, one large window on
the west wall. Late sun enters only through the window (an invisible ceiling
casts the shadow), so the light patch on the floor is real and drifts slowly.

| Object | Data | Status |
| --- | --- | --- |
| Menu board | Top rated per category | Built |
| Table menu | Full directory (search, filters, sort) | Built |
| Recommendation jar | Random place scored 8+ | Built |
| Wall map | Places by city and country | Built |
| Front door | Back to the portfolio | Built |
| Café passport | Austin coffee places (30 ranked) | Built |
| Chef's specials | Favorite dishes | Waiting on caption review |
| Recipe book | None | Not built: no content |

Every object is also a plain button, and the directory is ordinary HTML below
the scene, so nothing requires the 3D view.

## Café typography

Instrument Serif (upright for names and titles, italic for asides) with Inter
for details. Warm ivory paper, deep muted green ink (`--c-ink`), brown
accents (`--c-brown`), hairline rules. Wordmark: italic "Shreya's" over a
spaced "CAFÉ" between rules, plus a round seal for panel headers. Rankings
use menu lines: rank, name, dotted leader, score. The passport sets each
Austin coffee shop as an ink stamp.

## Beli data

- `npm run import:beli` reads `~/beli-export/private/beli-full.json` (never
  committed) and writes `src/data/cafe/restaurants.json`.
- Published: name, category, rank, score, neighborhood, city, country,
  cuisines, price, tags, website; per-city rounded centroids.
- Withheld: notes, dish captions, visit and ranking dates, coordinates, Beli
  and Google ids, Beli links, one workplace cafeteria.
- `scripts/beli.config.mjs` controls what is published. Review
  `~/beli-export/private/caption-review.md`, then turn on `favoriteDishes`
  and/or `notes`.

## Trade-offs

- **Procedural geometry vs. modeled assets.** Everything is boxes, cylinders,
  and canvas textures: about 26 KB of scene code, no asset pipeline, instant
  edits. The cost is a ceiling on realism; close-ups of the café would gain
  from a few modeled pieces (chairs, espresso machine) later.
- **Real shadows.** One 2048 shadow map per scene, PCF soft. This is the
  biggest GPU cost and the biggest visual win. The scenes stop rendering
  when off screen, and drop to DPR 1 when the frame rate falls.
- **Bundle.** Initial JS is about 155 KB gzip. three.js and the react-three
  helpers (about 240 KB gzip) load after first paint and are shared by both
  scenes. The café page and its data add 26 KB.
- **Sticky + scrub instead of GSAP pin.** The hero uses CSS `position: sticky`
  with a scrubbed ScrollTrigger timeline. It's simpler and survives resizes and
  Lenis better than pin spacers.
- **Reduced motion / no WebGL.** Reduced motion renders a still model and a
  normal-height hero; Lenis, scrubbing, and ambient motion are off. Without
  WebGL the hero shows an SVG axonometric drawing and the café shows the
  buttons and directory.

## Open decisions

1. Pick concept A, B, or C (A is built).
2. Caption review, then whether to publish notes and favorite dishes.
3. Whether low scores (24 places under 4.0) appear in the public directory.
4. Contact form provider (needs your Formspree account).
5. Links for Branchboard and sift (side projects; none shown until real URLs exist).
