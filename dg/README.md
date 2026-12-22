# NLM Play (daily games)

Hub: neonlightsmedia.com/play. Games: /daily-game (Guess the Game, `puzzles.json`, frames in `i/`), /pixel-cover (`covers.json`, covers in `c/`), /release-order (`ro.json`), /where-in-leonida (`wil.json`). Blocks: `block.html` (Guess the Game), `block_cover.html`, `block_ro.html`, `block_wil.html`, `block_hub.html`. All four games share the streak key `nlmplay:v1` in localStorage. The first three schedules start 2026-12-05 and wrap after 135 days. Where in Leonida starts 2026-12-22 and wraps after 120.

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

## Where in Leonida

Five close-ups of the GTA 6 map a day, five pins, up to 1,000 points each. `tools/wil_build.py` picks the spots from `landmarks.json` and `markers.json` and writes `wil.json` (`p` = days, `x` = spots for random play). It only appends, so raise `DAYS` and run it again before the list runs out. The page is `tools/wil.src.html`; `python3 dg/tools/add_wil.py` turns it into `block_wil.html`. The close-ups are drawn in the browser from the map tiles.

`card.js` always shows this game on GTA 6 posts until the reader has finished it that day.

## Build

The `block_*.html` files are the live source. `gen.py`, `gen2.py` and `copyfix.py` are older than the pages, so edit the blocks directly.


`python3 gen.py && python3 gen2.py`, then `python3 copyfix.py out/block_guess.html out/block_cover.html out/block_ro.html out/block_hub.html` (all the on-page wording lives in copyfix.py) and `python3 fontfix.py out/block_*.html out/card.js`. fontfix adds the fallback font families ("NLM Oswald A/R", "NLM Inter A/R") that are defined in the Squarespace custom CSS, so text keeps its size while the webfonts load.
