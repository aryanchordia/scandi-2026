# Scandi 2026

Trip planner for a Scandinavian holiday, Aug 22–29, 2026. Four itinerary options laid out for the group to compare and decide.

Live at: https://aryanchordia.github.io/scandi-2026

---

## Options

- **A — The Capitals Triangle:** Copenhagen → Stockholm → Oslo
- **B — Fjord Country:** Oslo → Bergen Railway → Lofoten
- **C — Iceland Ring Road Slice:** Reykjavík → Golden Circle → South Coast → Snæfellsnes
- **D — Baltic Sampler:** Copenhagen → Stockholm → overnight ferry → Helsinki → Tallinn

---

## Stack

- [Astro](https://astro.build) static site → GitHub Pages
- Content in MDX (`src/content/options/`)

## Local Development

```bash
npm install
npm run dev    # localhost:4321/scandi-2026
npm run build  # production build to ./dist
```

## Editing Content

Each option lives in `src/content/options/` as an MDX file. Edit the frontmatter for metadata (countries, cities, vibe, intensity) and the body for day-by-day content.
