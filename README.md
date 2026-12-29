# Praise, a little book of work

This version uses [LeafThrough](https://github.com/dmtrbrl/leafthrough), an MIT-licensed Three.js magazine renderer inspired by the paper behaviour in Paper Mono.

The portfolio artwork remains in `pages.js`. Each canvas is passed to LeafThrough as one printed page in reading order. The first page is the front cover and the last page is the back cover. There is no separate hard-cover board, so there is no extra cover waiting behind the real cover.

## Run locally

1. Keep `index.html`, `book.js`, and `pages.js` in the same folder.
2. Start a local server in this folder:

   ```bash
   python -m http.server 8000
   ```

3. Open `http://localhost:8000` in a modern browser with an internet connection. Three.js, LeafThrough and the display fonts are loaded from CDNs.

## Controls

- Drag or swipe the page to turn it.
- Tap/click the page to turn it.
- Use the bottom arrows or keyboard arrow keys.
- Desktop uses a two-page spread. Portrait mobile uses LeafThrough's single-page layout, where read pages roll up behind the current page.

## Content to personalize

The contact address is currently `hello@example.com`. Update it in `pages.js`.

## Credits and licensing

- Page-turn renderer: [LeafThrough](https://github.com/dmtrbrl/leafthrough), MIT License.
- Three.js: MIT License.
- Paper Mono is the visual reference. This project does not copy Paper's proprietary renderer or paper texture. LeafThrough independently recreates the paper interaction model.
