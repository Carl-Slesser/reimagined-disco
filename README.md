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
- **Videos** — Links to [YouTube @GroundedRecords](https://www.youtube.com/@GroundedRecords). Add video IDs or your channel’s uploads playlist ID in `src/data/youtube.js` to show a scrollable, playable grid on the site.

## Adding YouTube videos

Edit `src/data/youtube.js`:

- **Video IDs** — Add video IDs to the `videoIds` array (from URLs like `youtube.com/watch?v=VIDEO_ID`). They appear in a horizontal scrollable grid; users can play any video inline.
- **Full channel uploads** — In YouTube Studio, open your channel and note the Channel ID (starts with `UC`). The uploads playlist ID is the same with `UC` changed to `UU`. Set `uploadsPlaylistId` to that `UU...` value to embed the full playlist in one player.

## Adding your own catalog audio

1. Put MP3 files in `public/audio/` (e.g. `public/audio/midnight-drive.mp3`).
2. Edit `src/data/catalog.js`: set each track’s `src` to `/audio/your-file.mp3` and `duration` / `durationSeconds` to match.

## Adding Instagram posts

The home page has an Instagram widget linking to [@groundedrecords](https://www.instagram.com/groundedrecords/). To show your last 5 posts:

1. Open each post on Instagram and copy its URL (e.g. `https://www.instagram.com/p/C123abc/`).
2. The short code is the part after `/p/` (e.g. `C123abc`).
3. Edit `src/data/instagram.js` and add up to 5 short codes to the `postShortcodes` array:
   ```js
   export const postShortcodes = ['C123abc', 'C456def', 'C789ghi', 'C000jkl', 'C111mno']
   ```
4. Save; the widget will render the posts using Instagram’s official embed.

## Adding shop images

Place images in `public/shop/` and ensure paths in `src/data/shop.js` match (e.g. `/shop/starter-pack.jpg`). If an image is missing, a placeholder is shown.
