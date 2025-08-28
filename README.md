# Recipe Finder

Modern recipe search app built with React + TypeScript + Vite, styled with Tailwind, backed by a json-server mock API, and optional Clerk authentication. It supports search, category filter chips, pagination, detailed views, and resilient images with optional CDN.

## Features
- Fast search with debounced input and clear action
- Category filter chips (South Indian, Rice, Kuzhambu, etc.)
- Paginated results with total-aware navigation
- Details page per recipe with ingredients and instructions
- "New" badge on recently added items
- Image fallback on errors; optional CDN via `imagePath`
- Optional auth with Clerk (Sign in/Sign up pages included)

## Tech stack
- React 18 + TypeScript (Vite)
- Tailwind CSS
- json-server (mock REST API)
- React Router
- Clerk (optional)

## Requirements
- Node.js 18+ and npm
- Windows PowerShell (commands below use PowerShell syntax)

## Quick start
1) Install dependencies
```powershell
cd "d:\Project-Mainfiles\Project-final\Server-file(only)\echo\recipe-finder"
npm install
```
2) Configure environment (optional; defaults provided)
- Copy `.env.example` to `.env` and set as needed:
  - `VITE_API_URL=http://localhost:4000`
  - `VITE_CLERK_PUBLISHABLE_KEY=pk_test_...` (optional for auth)
  - `VITE_CDN_BASE_URL=https://your-cdn.example.com` (optional for images)
3) Run app + API
```powershell
npm run dev
```
App: http://localhost:5173  |  API: http://localhost:4000/recipes

Quick one-liner from workspace root:
```powershell
cd "d:\Project-Mainfiles\Project-final\Server-file(only)\echo\recipe-finder"; npm run dev
```

## Available scripts
- `npm run dev` — start Vite and json-server together
- `npm run build` — typecheck and build production assets
- `npm run preview` — serve the production build locally
- `npm run typecheck` — TypeScript checks without building

## Project structure
- `src/components`
  - `Layout.tsx` — header/footer, nav, auth state
  - `SearchBar.tsx` — search input + clear
  - `RecipeCard.tsx` — card with image + category + "New" badge
  - `RecipeList.tsx` — responsive grid
  - `RecipeDetails.tsx` — full recipe view
  - `Pagination.tsx` — prev/next controls
- `src/pages`
  - `HomePage.tsx` — hero + search/list
  - `RecipeDetailsPage.tsx` — fetch by id and render
  - `AboutPage.tsx`, `ContactPage.tsx`
  - `LoginPage.tsx`, `SignupPage.tsx` (Clerk)
- `src/lib`
  - `api.ts` — fetch helpers (q, category, pagination, CDN image resolution)
  - `types.ts` — shared types

## Using the app
- Search: type and press Enter or click Search. Click Clear to reset.
- Category chips: click a chip to filter by exact category; click All to clear. Search + category combine.
- Pagination: use Prev/Next; disabled when at boundaries.
- Details: click a card to open its details page.
- Auth: with a valid Clerk publishable key, Sign in/Sign up pages render real components; otherwise, they’re optional.

## API (json-server)
Base: `GET ${VITE_API_URL || 'http://localhost:4000'}/recipes`

Query params:
- `q` — full-text search (title, ingredients, etc.)
- `category` — exact match (e.g., `category=Kuzhambu`)
- `_page` — page number (1-based)
- `_limit` — page size
- `_sort=id&_order=asc` — default ordering used by the app

Response headers:
- `X-Total-Count` — total items matching the query (used for pagination)

## Data model
A recipe item in `db.json`:
```json
{
  "id": 1,
  "title": "Idli",
  "category": "South Indian",
  "ingredients": ["Rice", "Urad dal"],
  "instructions": "Steam batter...",
  "image": "https://...",            // optional if using external URL
  "imagePath": "images/tamil/idli.jpg", // optional if using your CDN
  "isNew": true                        // optional; otherwise inferred for demo
}
```

## Images and CDN
- Option A (URLs): Set `image` to a full, hotlink-friendly URL.
- Option B (CDN): Set `imagePath` on items and define `VITE_CDN_BASE_URL` in `.env`. The app resolves `image = ${VITE_CDN_BASE_URL}/${imagePath}` at runtime.
- If an image fails to load, a placeholder is shown.

Why some external images fail:
- Hotlinking blocks or rate limits
- CORS/referrer restrictions
- Temporary outages

## Category chips — details
- Defined in `src/App.tsx` as a `CATEGORIES` list.
- Server-side filter via `?category=<chip>` combined with `q`, `_page`, `_limit`.
- To add a category:
  1) Ensure recipes in `db.json` use the exact new category string.
  2) Add that string to `CATEGORIES` in `src/App.tsx`.
  3) Restart or refresh if needed.

## Development
```powershell
npm run typecheck
npm run build
npm run preview
```

## Troubleshooting
- No results for a chip: ensure at least one recipe has the exact `category` string.
- Images not loading: prefer your CDN or stable URLs; verify `.env` and `imagePath`.
- Ports busy: adjust in `vite.config.ts` or `package.json` (json-server `--port`).

## License
MIT (replace or update as needed)
