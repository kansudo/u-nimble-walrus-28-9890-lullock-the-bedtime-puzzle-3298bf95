# Lullock — a slow puzzle for switching off

[![make.fun](https://make.fun/badge/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95.svg)](https://make.fun/bounty/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95)
[![rank](https://make.fun/badge/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95/kansudo/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95/rank.svg)](https://make.fun/bounty/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95)
[![reward](https://make.fun/badge/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95/kansudo/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95/reward.svg)](https://make.fun/bounty/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95)

[Bounty page](https://make.fun/bounty/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95)

Lullock is a bedtime puzzle that dims you to sleep. One slow wheel carries
six soft petals of a night-bloom around a small moon. The wheel drifts on its
own like a music box; turn it with the arrow keys (or drag it), and press
Space to settle a petal into its home when it glows. Each settled petal dims
the night a little more and quiets the soft pad a little more. When all six
petals are home, the game slows right down to four slow breaths in and out,
then says good night.

There is no score, no timer, no fail state and no fast action.

## How to play

Serve `game/` with any static server and open `game/index.html` in desktop
Chrome. For example:

```sh
cd game && python3 -m http.server 8080
```

Then open <http://localhost:8080>.

- `←` / `→` (or `A` / `D`) — turn the wheel
- drag with the mouse — turn the wheel
- `Space` (or click) — settle the glowing petal into its home
- `M` — sound on / off
- `R` — begin again (on the good-night screen)

## How it is built

- `game/index.html` — the page, a canvas and nothing else
- `game/src/config.js` — the pace, the light and the sound, in one place
- `game/src/puzzle.js` — the wheel: petals, slots, turning and settling
- `game/src/audio.js` — the soft pad and the settle chime, synthesized with WebAudio
- `game/src/breath.js` — the closing breathing cue
- `game/src/render.js` — the night, drawn on canvas: sky, moon, wheel, words
- `game/src/input.js` — keyboard and mouse
- `game/src/shots.js` — the four photographed moments of a session
- `game/src/main.js` — the loop, the screens and the dimming

All art is drawn on canvas and all sound is synthesized in code. There are
no external assets and no network requests.

## Hand-in

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
to `/output` and writes `/output/dossier.json` with the vendored
`vendor/makefun-game.ts` library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
