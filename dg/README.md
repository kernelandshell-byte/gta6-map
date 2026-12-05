# NLM Daily Game

Daily "guess the game" for neonlightsmedia.com/daily-game.

- `puzzles.json`: start date `s`, title list `t` (answers + decoys, with series key and aliases) and puzzles `p` (one per day, XOR+base64 encoded so answers aren't plain text). Day 1 = `s` (UTC). After the last puzzle the list wraps to #1, so add more before that day.
- `i/`: one 16:9 frame per puzzle (webp, hashed file names).
- `card.js`: small promo card for articles. Paste into a Squarespace code block:
  `<div class="nlmdg-card" style="min-height:132px"></div><script src="https://kernelandshell-byte.github.io/gta6-map/dg/card.js" async></script>`
- `block.html`: the page's code block (published via the Squarespace pages API).
- `tools/`: how the frames were made (Steam trailer HLS segments -> candidate frames -> picked frame -> crop/focus -> build).

Never reorder or remove existing puzzles in `p`; only append. Changing the order changes past days and breaks people's saved results.

Frames are taken from each game's official trailer; all game imagery belongs to its respective owners.
