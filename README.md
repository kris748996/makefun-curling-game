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
**hammer** (marked with a drawn hammer icon in the HUD and scoreboard)
throws last. When all 16 stones are thrown, the team with the stone
closest to the button scores one point for every stone nearer than the
opponent's best. A blank end keeps the hammer with the same team;
otherwise the hammer passes to the team that did not score. Tied after
the last end? One **extra end** decides the match, as in real curling.

## Controls

| Input | Action |
|---|---|
| Mouse move | Aim (dotted trajectory preview shows the expected curl) |
| Hold mouse / Space, release | Charge the power meter, then throw |
| `A` / `D` (or Left / Right arrow) | Choose left or right turn (curl direction) — the HUD pills show the live choice |
| Hold Space / mouse + wiggle while your stone slides | Sweep — carries the stone farther, holds it straighter, leaves a brush trail on the ice (you sweep your own stone, never the opponent's) |
| `M` | Mute sound |
| `N` | New game |
| `4` / `6` / `8` on the start screen | Number of ends |

The meter's **draw** marker is button weight from the hack; push past it
for takeout weight. Stones that stop short of the far hog line without
hitting anything are hogged and removed; stones leaving the side lines or
crossing the back line are out of play.

## Features

- **Real curling structure** — ends, hammer, alternating throws, stones
  remaining, per-end scoreboard with totals and the live end highlighted,
  live "lying N" count, hog-line and back-line rules, blank-end hammer
  retention, an extra end when tied, end-of-end and game-over overlays
  (with an end-by-end breakdown).
- **Physics** — constant ice friction, curl that grows as the stone slows
  (as on real ice), elastic equal-mass stone collisions with momentum
  transfer, rotation picked up by struck stones, screen shake on hard hits.
- **Sweeping** — hold and wiggle to sweep your own stone: friction drops,
  curl straightens, animated brooms work the ice and leave fading
  brush-trail marks; travelling stones also leave a fading motion trail.
- **AI skip** — draws to the button, throws guards early, and takes out
  your shot stone when you're lying; it compensates its aim for curl and
  throws with human-like noise.
- **Presentation** — pebbled ice with sheen bands, labelled house rings
  (12 ft / 8 ft / 4 ft / button), hog and back lines, shaded granite
  stones with coloured handles, shadows and highlights, trajectory
  preview, power meter with a draw-weight marker, WebAudio bleeps (no
  audio assets), mute toggle. Every icon (hammer, trophy, turn arrows)
  is drawn with canvas paths — **no emoji anywhere**, so nothing renders
  as a tofu box on systems without an emoji font. The layout fits the
  full sheet plus control bar inside the window (verified geometry for
  1280×800) and wraps cleanly on narrower screens.
- **Screenshot scenes** — `game/index.html?demo=1` sets up a mid-game
  scene (both teams in the house, brush trail, stone motion trail,
  populated scoreboard, end/hammer on screen); `?scene=throw` shows
  aiming with the power meter frozen at draw weight, `?scene=score`
  shows the end-of-end scoring overlay.

## What changed in v2

- **Emoji removed** — the hammer and trophy were emoji in v1 and rendered
  as tofu boxes in screenshots on emoji-font-less systems; they (and the
  curl-direction triangles) are now drawn canvas icons. A scan of
  `game/index.html` and `main.ts` finds zero emoji / pictograph codepoints.
- **Clearer HUD** — hammer line spells out "(throws last)", scoreboard
  gains an END header, a hammer icon and a highlighted live-end column,
  curl choice is shown as LEFT TURN / RIGHT TURN pills, house rings and
  the back line are labelled, and the power-meter label is readable on
  the empty track (it was dark-on-dark in v1).
- **Start / end screens** — the match-length selector is now drawn pills
  that track the actual 4/6/8 choice (v1 text always claimed 4), the
  game-over panel shows a trophy and the end-by-end breakdown, and a new
  game restores the start-screen backdrop instead of an empty sheet.
- **Rules & fairness fixes** — tied matches go to an extra end instead of
  a draw; sweeping only affects your own stone; the AI's curl choice no
  longer leaks into your next throw; the throw screenshot scene freezes
  the meter exactly at draw weight.
- **Layout** — the page now sizes the canvas to fit the window height as
  well as width, so the control bar is never clipped at 1280×800.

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
