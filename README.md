# DataLens Studio — In-Browser Data Workbench

A complete, ready-to-deploy bilingual (English/Arabic) data workbench that runs **entirely in the visitor's browser**. No upload, no account, no libraries — a privacy-first alternative to spreadsheet and online data tools.

Live: https://2mzya.github.io/DataLens/

## Features
- **Import**: CSV, TSV and JSON (file drop, multi-file, or paste) with delimiter auto-detection and quoted-field parsing
- **Multi-dataset workspace**: tabs, duplicate/rename/delete, row search, column sorting, persisted in localStorage
- **Sample gallery**: Sales 2026 (241 rows), Students, Weather (four Omani cities)
- **Statistics & quality audit**: per-column type, count, missing, unique, mean/median/SD/quartiles/outliers, top values, transparent 0–100 quality score with issue list
- **Cleaning studio**: dedupe, trim, remove empty rows/columns, fill missing (mean/median/mode/zero/custom), text case, type conversion (number/date/text) — all undoable
- **Formula columns**: `[price] * [qty]`, `ROUND`, `IF`, `ABS`, `SQRT`, `MIN/MAX`, `LEN`, `UPPER/LOWER` with a sandboxed evaluator
- **Pivot builder**: rows × columns with sum/mean/count/min/max, save result as a new dataset
- **Chart studio**: bar, line, pie, histogram, scatter, box plot (canvas, no libraries), PNG download
- **Analysis**: Pearson correlation matrix (heat-shaded), linear regression with slope/intercept/R²/r, prediction input and fitted-line chart, outlier detection (IQR fences or z-score) with row removal
- **Merge/join**: inner and left joins between any two workspace datasets on chosen keys
- **Export**: CSV, JSON, Markdown report, standalone HTML report, copy Markdown
- **EN/AR toggle** with full RTL layout switching, keyboard shortcuts (`Ctrl/⌘+O/S/Z`, `Alt+1…7`, `?`)
- SEO meta/OG/JSON-LD, FAQ, AdSense-ready ad slots, automatic dark mode
- Fonts: DM Sans + Manrope + IBM Plex Sans Arabic via Google Fonts (SIL OFL 1.1). Zero JavaScript libraries, no code comments.

## Structure
```
index.html                  Landing page + studio UI
assets/style.css            Design identity styles, dark mode, RTL
assets/app.js               Parsers, statistics, cleaning, pivot, charts, regression, join, export, i18n
.github/workflows/pages.yml GitHub Actions Pages deployment
sitemap.xml / robots.txt
SALES_LISTING.md            Ready-made sale listing
LICENSE                     Proprietary, all rights reserved
```

## Deploy
Static site with GitHub Actions Pages workflow included (`.github/workflows/pages.yml`): push to `main` and set Pages source to GitHub Actions. Also hosts free on Cloudflare Pages or Netlify. Replace the canonical domain in `index.html`, `sitemap.xml` and `robots.txt` if moving to a custom domain.

## Monetization plan
1. SEO traffic for "csv analyzer", "pivot table online", "linear regression calculator", "data cleaning tool" long-tail queries; add one landing page per use case.
2. Google AdSense in the prepared `.ad-slot` placements.
3. Premium tier ideas: Excel import, larger files, saved/shareable reports, team workspaces, API.

## Test
`node --check assets/app.js` for syntax. Core logic (parsing CSV/TSV/JSON, quality audit, regression, formulas, reports) verified in Node against the sample datasets.
