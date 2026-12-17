Home page for the Vävda rum (Woven Places) exhibition, which featured 10 virtual artworks at over 1600 locations throughout Sweden during the summer of 2023.

## Running it

```sh
npm install
npm start            # dev server on http://localhost:3000, rebuilds texts as you edit them
npm run build        # production build in build/
npx serve -s build   # preview the production build
```

The site is a Create React App single-page app, deployed on Netlify (`public/_redirects` sends every path to `index.html`). Netlify builds with `CI=true`, so any ESLint warning fails the build.

Add `?lang=en` (or `?lang=sv`) to any URL to open it in that language. Without it, the site uses the visitor's last choice, or their browser language.

## Where things are

- **Texts** – `content/sv/` and `content/en/`, one Markdown file per page or artist. See [`content/README.md`](content/README.md). `scripts/content.js` turns them into `src/content.json` (not committed) before every start, build and test, and `npm start` rebuilds it as you edit.
- **Hosts list** – `src/data/hosts.json` (names, places, events).
- **Artworks** – `src/data/artworks.js` ties each artist to its URL (`/konstnarer/<slug>`) and images.
- **Pages** – `src/pages/`, one component (and CSS file) per page. All artist pages use `ArtistPage.js`.
- **Shared parts** – `src/components/` (header, footer, background video).
- **Styles** – `src/index.css` holds the colours, fonts, type sizes and grid; each component has its own CSS next to it.
- **Fonts** – area-normal and swear-display come from Adobe Fonts (kit `pvd0eto`, linked in `public/index.html`); Charter is self-hosted in `src/fonts/`.

## The background video

The start page plays [the Vävda rum film](https://vimeo.com/845219902) muted and looping behind the page, through the Vimeo player in background mode (`src/components/BackgroundVideo.js`).

- `public/images/video-poster.webp` (a frame from the film) is shown until the video plays, and instead of it when the visitor prefers reduced motion or reduced data. They can still start it with the button.
- Only the footage between the opening and closing title cards loops (6 s – 134.5 s), so the white text over it stays readable. If the film is replaced, update `START_AT`, `LOOP_END` and the poster.
- The video pauses while the page content covers it, and can be paused with the button in the corner.
