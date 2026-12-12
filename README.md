# 🏮 Lantern Maze

Your lantern is small. The maze is not. Find every key, then reach the door.

A single-file browser maze game with a twist: **you can only see a few steps
around your lantern**. Everything beyond the glow is memory and nerve.

## How to play

- 🔑 Collect **every key** to unlock the exit door 🚪
- 💎 Gems in dead ends are bonus score — greed is optional
- 👁 Sentries patrol the dark and chase you when close. One touch costs a heart (you have 3)
- ⭐ Clear a level fast and with few steps to earn up to 3 stars
- Levels grow: bigger mazes, more keys, more sentries, a smaller lantern radius

## Controls

| Input | Action |
|---|---|
| `← ↑ ↓ →` or `W A S D` | Move (hold to keep walking) |
| Swipe / on-screen D-pad | Move on touch screens |
| `P` | Pause |
| `R` | Restart level |
| `M` | Toggle sound |
| `Enter` / `Space` | Confirm on menus |

Explored paths stay faintly lit, so your memory of the maze is drawn on the
board — but the unexplored dark stays dark.

## Run it

No build step, no dependencies. Either open `index.html` directly in a
browser, or serve it:

```bash
npx serve .        # or: python3 -m http.server
```

Requires a modern browser. Node 22+ works for serving and for the tests.

## Tests

```bash
node test.mjs
```

Verifies maze connectivity, wall symmetry, key/exit reachability, item
placement and difficulty scaling across levels 1–12 × 3 seeds.

## Screenshots

`screenshots/1.png` title · `screenshots/2.png` mid-game (level 3, fog of war)
· `screenshots/3.png` level-clear results. Reproduce with
`index.html`, `index.html?shot=play`, `index.html?shot=win` in any browser.

MIT licensed. Built in one session with an AI pair-programmer; see
`transcript.md`.
