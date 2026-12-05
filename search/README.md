# NLM site search

`nlm-search.js` upgrades the Squarespace search box on neonlightsmedia.com (homepage and blog list pages) with instant, typo-tolerant results.
It loads `index.json` (every post plus the hubs, tools and daily games) the first time someone focuses the box, and it also asks Squarespace's own search, so very new posts still show up.

`index.json` rebuilds itself every day at 04:17 UTC through `.github/workflows/search-index.yml`, which runs `build_index.py` and commits only when something changed.
To rebuild right away: Actions tab, "Rebuild search index", "Run workflow". New hubs or tools go in the PAGES list in `build_index.py`.
