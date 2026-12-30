[![make.fun](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/kris748996/makefun-curling-game/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/kris748996/makefun-curling-game/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)

# Granite & Ice — Curling

A complete curling game in **one static HTML file**: no network, no build
step, no assets. You skip **Crimson** against a **Teal AI** on a full
top-down sheet — hack, hog lines, centre line, and the house with its
concentric rings — over 4, 6, or 8 ends.

## How to play

Open `game/index.html` in a desktop browser. Pick the number of ends
(4 / 6 / 8), then click or press Enter.

Each end, both teams throw **8 stones**, alternating; the team with the
**hammer** (🔨) throws last. When all 16 stones are thrown, the team with
the stone closest to the button scores one point for every stone nearer
than the opponent's best. A blank end keeps the hammer with the same team;
otherwise the hammer passes to the team that did not score.

## Controls

| Input | Action |
|---|---|
| Mouse move | Aim (dotted trajectory preview shows the expected curl) |
| Hold mouse / Space, release | Charge the power meter, then throw |
| `A` / `D` (or ← / →) | Choose left or right turn (curl direction) |
| Hold Space / mouse + wiggle while sliding | Sweep — carries the stone farther, holds it straighter, leaves a brush trail on the ice |
| `M` | Mute sound |
| `N` | New game |
| `4` / `6` / `8` on the start screen | Number of ends |

The meter's **draw** marker is button weight from the hack; push past it
for takeout weight. Stones that stop short of the far hog line without
hitting anything are hogged and removed; stones leaving the side lines or
crossing the back line are out of play.

## Features

- **Real curling structure** — ends, hammer, alternating throws, stones
  remaining, per-end scoreboard with totals, live "lying N" count,
  end-of-end and game-over overlays.
- **Physics** — constant ice friction, curl that grows as the stone slows
  (as on real ice), elastic equal-mass stone collisions with momentum
  transfer, rotation picked up by struck stones, screen shake on hard hits.
- **Sweeping** — hold and wiggle to sweep: friction drops, curl straightens,
  animated brooms work the ice and leave fading brush-trail marks.
- **AI skip** — draws to the button, throws guards early, and takes out
  your shot stone when you're lying; it compensates its aim for curl and
  throws with human-like noise.
- **Presentation** — pebbled ice with sheen bands, shaded granite stones
  with coloured handles, shadows and highlights, trajectory preview,
  WebAudio bleeps (no audio assets), mute toggle.
- **Screenshot scenes** — `game/index.html?demo=1` sets up a mid-game
  scene (both teams in the house, brush trail, populated scoreboard,
  end/hammer on screen); `?scene=throw` shows aiming, `?scene=score`
  shows the end-of-end scoring overlay.

## Architecture

- `game/index.html` — the entire game: inline CSS + JavaScript on a
  1280×760 canvas, `requestAnimationFrame` loop with sub-stepped physics.
  Zero external requests; works from `file://`.
- `main.ts` — Node 22 hand-in entry (see below).
- `screenshots/` — captures of the demo, throw, and scoring scenes.

## Hand-in

`main.ts` is the entry point the platform runs (Node 22, no
dependencies to install). It copies `game/` and `screenshots/` from
beside itself into the output folder (`MAKEFUN_OUTPUT_DIR`, or
`/output` when that is unset), then builds `dossier.json` there with
`buildDossier` from `vendor/makefun-game.ts`, passing the bounty's
caps for text size, screenshot count/size, and game size. If the
dossier is refused, the script prints the reason and exits non-zero;
otherwise it logs that the parcel — game, screenshots, and dossier —
is ready. The screenshots are the 3–4 preview captures in
`screenshots/` (demo, throw, and scoring scenes).

## License

MIT — see [LICENSE](LICENSE).
