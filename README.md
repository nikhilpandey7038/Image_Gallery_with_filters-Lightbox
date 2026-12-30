# Folio — Image Gallery with Filters & Lightbox

An interactive, responsive, keyboard-accessible photo gallery built with semantic HTML5, modern CSS, and vanilla JavaScript for **InternCircle Fullstack Web Development — Project 08**.

## Features

- **Category Filtering:** Instant filtering across **All** (12), **Nature** (4), **City** (4), and **Food** (4) with live item counts, `aria-pressed` state management, polite live-region announcements, and shareable `?category=` URL synchronization.
- **Native `<dialog>` Lightbox:** Full-screen exhibition viewer opened with `dialog.showModal()`, featuring backdrop click dismissal, loading indicator, neighbor image preloading, and scroll locking.
- **Keyboard & Touch Navigation:**
  - `Tab` / `Shift + Tab` — browse thumbnails and controls
  - `Enter` / `Space` — open selected photograph
  - `ArrowLeft` / `ArrowRight` — previous / next photo (wraps seamlessly within the active filter)
  - `Home` / `End` — jump to first / last photo in the filtered list
  - `Escape` — close lightbox and return focus to the matching thumbnail
  - Swipe left / right on touch screens
- **Accessibility:** Semantic `<ul>` / `<li>` / `<button>` thumbnail cards, meaningful `alt` descriptions, `aria-live="polite"` status and caption announcements, visible `:focus-visible` outlines, skip link, and `prefers-reduced-motion` support.
- **Performance & Zero CLS:**
  - Explicit `width="400" height="300"` on thumbnails and `aspect-ratio: 4 / 3` containers
  - `loading="lazy"` and `decoding="async"` on all grid images
  - Compressed local **WebP** assets: 12 thumbnails (`400×300`, 9.8–41.2 KB each, 306.5 KB total) and 12 lightbox images (`1200×900`, 72.3–258.0 KB each — all under 300 KB)
- **Light & Dark Themes:** Warm alabaster paper theme and darkroom mode persisted in `localStorage` and synced with `prefers-color-scheme`.

## Project Structure

```text
Project 8/
├── index.html          # Semantic markup, filter toolbar, grid, and <dialog> lightbox
├── styles.css          # Design tokens, responsive grid, lightbox layout, and motion
├── script.js           # Photo catalog, filtering, lightbox logic, keyboard & swipe handlers
├── img/
│   ├── thumbs/         # 12 × 400×300 WebP thumbnails
│   └── large/          # 12 × 1200×900 WebP lightbox images
└── README.md
```

## Running Locally

Open `index.html` with **VS Code Live Server**, or serve the folder with any static HTTP server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Photograph Credits

All photographs are sourced from [Wikimedia Commons](https://commons.wikimedia.org/) under Creative Commons or CC0 licenses, resized and compressed to WebP for fast web delivery.

| ID | Title | Category | Photographer | License | Thumb / Large |
| --- | --- | --- | --- | --- | --- |
| `nature-01` | Lake Agnes Mirror | Nature | Florian Fuchs | CC BY 3.0 | 30.6 KB / 224.2 KB |
| `nature-02` | Dancing Poplars at Dawn | Nature | Vitalii Bashkatov | CC BY-SA 4.0 | 41.2 KB / 258.0 KB |
| `nature-03` | Gullfoss Canyon Mist | Nature | Diego Delso | CC BY-SA 4.0 | 29.5 KB / 230.4 KB |
| `nature-04` | Dune 45 Ridge, Namib | Nature | Daniel Kraft | CC BY-SA 3.0 | 9.8 KB / 96.8 KB |
| `city-01` | Prague Tram at Dusk | City | Honza Groh (Jagro) | CC BY-SA 3.0 | 24.9 KB / 191.4 KB |
| `city-02` | Lower Manhattan Blue Hour | City | Superbass | CC BY-SA 4.0 | 22.9 KB / 202.4 KB |
| `city-03` | The Oculus Skylight | City | Rhododendrites | CC BY-SA 4.0 | 13.1 KB / 72.3 KB |
| `city-04` | Evening in Gion, Kyoto | City | lumoplank | CC0 | 19.2 KB / 174.2 KB |
| `food-01` | Artisan Sourdough Loaves | Food | Tomascastelazo | CC BY-SA 4.0 | 36.8 KB / 234.7 KB |
| `food-02` | Swedish Cardamom Buns | Food | W.carter | CC0 | 31.8 KB / 225.2 KB |
| `food-03` | Warm Apple Cake | Food | W.carter | CC0 | 22.1 KB / 203.9 KB |
| `food-04` | Blackberry & Raspberry Tart | Food | lil'bear | CC BY 2.0 | 24.6 KB / 121.4 KB |

## Replacing Photos

To use your own Unsplash or Pexels images, save a `400×300` thumbnail under `img/thumbs/` and a `1200×900` full version (under ~300 KB) under `img/large/`, then update the `PHOTOS` array in `script.js`.
