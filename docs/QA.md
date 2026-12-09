# Verification — 9 December 2026

## Data and build

Validated **110** paper records with unique HTTPS source URLs, **177** unique source IDs, **307** source relationships and valid endpoints. All eight project routes and four proposed studies resolve. Every paper has a method, applicability boundary, agenda connection and reading tier; each curated reading route references valid paper keys.

Public app sources and data were checked for local drive paths, token patterns and private application markers. Vite compiles the React app and bundles its fonts locally. GitHub Actions repeats graph validation and production compilation before deployment.

## Browser verification

Exercised the final four-level introduction in headless Microsoft Edge on Windows, at 1660 × 1080 and 390 × 844:

- **5** opening nodes: center plus four scientific questions.
- Prediction/action route reveals **4** technical nodes, **9** research-connection nodes, then **13** nodes with representative evidence before further expansion.
- Paper selection opens English source title, authors, method, claim boundary and agenda analysis.
- Real mouse dragging moves and pins a target while connections follow.
- All **110** papers can be shown; one world-model field exposes its **19** source papers.
- Exact-source search and library search locate SeeingTouch and GateWAM.
- Optional outline remains available.
- No document-width overflow at 390 pixels and no page-level JavaScript errors in the interaction pass.

## Visual review

### Interaction update verification

The updated app passed `npm run check`, `npm run build` and a headless Edge interaction pass on 9 December 2026. The pass verified all four tour steps, Back and Skip controls, persistent tour completion, removal of the header attribution, three Yiwei research-line nodes, retained verified coauthorship edges, the four-layer Safety lens toggle, source-figure lightbox navigation and Escape dismissal. At 390 × 844, document width equalled viewport width; no page-level JavaScript errors were observed. Desktop and mobile screenshots were inspected. The media index covers 80 of 110 papers with 302 source figures; unavailable external images have an explicit fallback.

The production build completes with the existing large-chunk advisory and third-party module-directive warnings.

### Source-figure URL correction

The initial interaction pass verified the lightbox controls but did not assert successful image decoding. A subsequent report identified duplicated arXiv identifiers in 298 image URLs, caused by resolving relative image paths against a directory-style page URL. Those paths now resolve against the document URL. All 302 image URLs were checked for a successful image response (one timeout passed on individual retry). The browser pass additionally asserts nonzero natural image dimensions for the representative paper's four thumbnails and the lightbox image. The media-index check rejects the duplicated-path pattern, and paper-specific component keys isolate image-failure state when switching papers. External source availability can still change after verification.

Inspected opening, each depth level, representative-paper reading, full network and mobile screenshots. The introduction reduces initial information load while retaining arbitrary dragging and the complete source collection. Reading coverage and analytical boundaries remain visible alongside original sources.
