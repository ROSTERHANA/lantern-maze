# DOSSIER — Lantern Maze

## The hook

Most maze games show you the whole board, so the challenge is pure routing.
Lantern Maze hides the board: a flickering lantern radius is all you see,
explored cells stay dimly remembered, and the rest is black. That single
change turns routing into *exploration under uncertainty* — you backtrack
through half-remembered corridors while sentries patrol somewhere in the
dark you cannot see. It is tense in a way a fully-lit maze never is.

## Mechanics and why

- **Procedural mazes** (recursive backtracker, seeded per level) so runs are
  reproducible but never memorised across levels. A few extra walls are
  knocked out to create loops — in a perfect maze a chasing sentry is a
  death sentence with no escape; loops make evasion a skill.
- **Keys before exit.** The exit is the farthest cell from spawn; keys are
  placed far from spawn and far from each other. You cannot beeline — you
  must commit to exploring, which is exactly where the fog bites.
- **Sentries** patrol random reachable waypoints via BFS and switch to
  chasing when within 4 cells. Getting caught costs a heart and sends you
  back to the entrance (with brief invulnerability), which punishes greed
  without ending the run on first contact.
- **Gems in dead ends** reward checking the branches everyone else skips.
- **Scoring** blends time, route efficiency (your steps vs. the BFS-optimal
  route), gems and remaining hearts into a star rating, so both speedrunners
  and careful explorers have something to optimise.
- **Difficulty ramp:** maze size 11→23, keys 1→3, sentries 0→4, lantern
  radius shrinks. Level 1 has no sentries — learn the fog first, fear later.

## Craft details

- Single self-contained `index.html` (no dependencies, no build): canvas
  rendering with a separate fog layer, lantern flicker, particle bursts on
  pickup, screen shake on wall bumps and capture, smooth interpolated
  movement, WebAudio blips, toasts, pause/restart, swipe + D-pad on touch.
- The pure game core (RNG, maze gen, BFS, placement) is DOM-free and unit
  tested by `test.mjs`: connectivity, wall symmetry, reachability and
  placement invariants over levels 1–12 × 3 seeds (147 check groups).
- Emoji sprites keep it charming and asset-free; the palette is deep indigo
  against lantern amber so the one warm thing on screen is you.

## Trade-offs

- Fog can frustrate if the radius is too small; explored-cell memory and a
  generous level-1 radius keep it fair.
- Sentries use perfect BFS pathing, so the 4-cell chase trigger and their
  slower step cadence are the balancing knobs that keep escapes possible.
- Canvas 2D over WebGL: the game is grid-based, and 2D keeps the file small,
  fast and dependency-free.
