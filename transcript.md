# Build transcript (summary)

Honest summary of the AI-assisted build session that produced this entry,
2026-12-12. Not a verbatim log — the key decisions and verification steps.

1. **Brief:** a polished, genuinely fun browser maze game, single file,
   keyboard + touch, English UI, with a hook beyond plain maze-walking.
2. **Concept chosen:** fog-of-war lantern visibility + keys-to-unlock +
   patrolling sentries + gems + star-rated scoring. Rationale recorded in
   DOSSIER.md.
3. **Core first:** seeded RNG (mulberry32), recursive-backtracker maze with
   loop knock-outs, BFS distance/path, farthest-cell exit, spread key and
   sentry placement, dead-end gems. Written DOM-free between CORE markers so
   it can be unit-tested in Node.
4. **Tests:** `test.mjs` extracts the core from `index.html` and asserts
   connectivity, wall symmetry, start→key→exit paths, non-overlapping
   placement and difficulty scaling, levels 1–12 × 3 seeds.
   Result: 147 check groups passed. JS syntax checked separately.
5. **Game shell:** canvas renderer with fog layer + lantern flicker,
   interpolated movement, particles, shake, HUD, title/win/game-over
   overlays, WebAudio blips, held-key movement, swipe and D-pad input,
   pause/restart/sound keys.
6. **Screenshots:** headless Chrome (`chrome-headless-shell`) at 760×1040
   against `index.html`, `?shot=play` (level 3 mid-game) and `?shot=win`
   (level-clear screen). The `?shot=` hooks stage deterministic states for
   reproducible captures; they do not affect normal play.
7. **Iteration:** the first mid-game capture was too empty (player near the
   corner, mostly black frame), so the staging was changed to stop near the
   maze centre with more explored area, then re-captured and eyeballed.
