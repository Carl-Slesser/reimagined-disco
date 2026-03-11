# Grounded Records

A React website for a music producer: **shop** and **back catalog** with audio playback.

## Stack

- **React 18** + **Vite**
- **React Router** for navigation
- **Vitest** + **React Testing Library** for tests

## Setup

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Test

```bash
# run tests once
npm run test:run

# watch mode
npm run test

# with UI
npm run test:ui
```

## Build

```bash
npm run build
npm run preview   # serve production build
```

## Pages

- **Home** — Landing with links to catalog and shop.
- **Catalog** — List of tracks; click to play in the fixed bottom player (prev/next, progress bar). First track uses a demo stream; add your own in `src/data/catalog.js` and/or put MP3s in `public/audio/`.
- **Shop** — Product grid; add to cart and see cart total. Checkout is demo-only (no payment).

## Adding your own catalog audio

1. Put MP3 files in `public/audio/` (e.g. `public/audio/midnight-drive.mp3`).
2. Edit `src/data/catalog.js`: set each track’s `src` to `/audio/your-file.mp3` and `duration` / `durationSeconds` to match.

## Adding shop images

Place images in `public/shop/` and ensure paths in `src/data/shop.js` match (e.g. `/shop/starter-pack.jpg`). If an image is missing, a placeholder is shown.
