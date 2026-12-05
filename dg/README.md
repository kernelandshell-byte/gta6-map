# NLM Play (daily games)

Hub: neonlightsmedia.com/play. Games: /daily-game (Guess the Game, `puzzles.json`, frames in `i/`), /pixel-cover (`covers.json`, covers in `c/`), /release-order (`ro.json`). Blocks: `block.html` (Guess the Game), `block_cover.html`, `block_ro.html`, `block_hub.html`. All three games share the streak key `nlmplay:v1` in localStorage. Every schedule starts 2026-12-05 and wraps after 135 days.

## Guess the Game

Daily "guess the game" for neonlightsmedia.com/daily-game.

- `puzzles.json`: start date `s`, title list `t` (answers + decoys, with series key and aliases) and puzzles `p` (one per day, XOR+base64 encoded so answers aren't plain text). Day 1 = `s` (UTC). After the last puzzle the list wraps to #1, so add more before that day.
- `i/`: one 16:9 frame per puzzle (webp, hashed file names).
- `card.js`: small promo card for articles. Paste into a Squarespace code block:
  `<div class="nlmdg-card" style="min-height:132px"></div><script src="https://kernelandshell-byte.github.io/gta6-map/dg/card.js" async></script>`
- `block.html`: the page's code block (published via the Squarespace pages API).
- `tools/`: how the frames were made (Steam trailer HLS segments -> candidate frames -> picked frame -> crop/focus -> build).

Never reorder or remove existing puzzles in `p`; only append. Changing the order changes past days and breaks people's saved results.

Frames are taken from each game's official trailer; all game imagery belongs to its respective owners.

## Build

`python3 gen.py && python3 gen2.py`, then `python3 copyfix.py out/block_guess.html out/block_cover.html out/block_ro.html out/block_hub.html` (all the on-page wording lives in copyfix.py) and `python3 fontfix.py out/block_*.html out/card.js`. fontfix adds the fallback font families ("NLM Oswald A/R", "NLM Inter A/R") that are defined in the Squarespace custom CSS, so text keeps its size while the webfonts load.
