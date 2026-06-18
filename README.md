# RentRadar — PG & Flat Finder

A frontend-heavy SPA replicating a Next.js 14 architecture for finding PGs and flats in Gurgaon.

## Architecture

| Layer | Tech | What it does |
|---|---|---|
| Pages | React (App.jsx) | SSR listings, SSG neighbourhood guides, CSR saved |
| State | **Zustand** | UI state: filters, sort, saved IDs, compare IDs |
| Server state | **React Query** | Listings fetch with 5-min cache, deduplication |
| Components | TypeScript-ready JSX | FilterPanel, ListingCard, LocalityScoreCard, MapView, CompareDrawer |
| Map | SVG map | Gurgaon locality zones with marker clustering |
| Styling | Plain CSS | Responsive, WCAG 2.1 keyboard nav, lazy images |
| Deploy target | Vercel | `npm run build` → drop in Vercel |

## Running locally

```bash
npm install
npm run dev
# Opens at http://localhost:3000
```

## Features

- **Filter panel** — type, price range, furnishing, amenities, locality, available-only
- **Sort** — relevance, price asc/desc, newest, area
- **Neighbourhood guides** — locality liveability scores (safety, food, connectivity, metro distance)
- **Map view** — SVG map of Gurgaon with marker clustering and hover tooltips
- **Listing detail** — gallery, stats, amenities, contact card
- **Save** — heart button persists across navigation (Zustand)
- **Compare drawer** — side-by-side comparison of 2 listings, highlights differences
- **Lazy loading** — images load on scroll
- **Responsive** — works on mobile
