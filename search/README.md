# NLM site search

`nlm-search.js` upgrades the Squarespace search box on neonlightsmedia.com (homepage and blog list pages) with instant, typo-tolerant results.
It loads `index.json` (every post plus the hubs, tools and daily games) the first time someone focuses the box, and it also asks Squarespace's own search, so posts newer than the index still show up.

Rebuild the index after a batch of new posts: run `build_index.py` then the compaction step in the same folder (see the script), and push `index.json`.
