# The Paraglide

A responsive photo journal of paragliding in Ölüdeniz, Türkiye. Built with standalone Angular components and the Angular Router; the gallery data and photographs are static files served by the app.

## Requirements

- Node.js 18.19+, 20.11+, or 22.0+
- npm

## Run locally

```sh
npm install
npm start
```

Open the local URL printed by Angular CLI (usually `http://localhost:4200`).

## Build

```sh
npm run build
```

The production files are written to `dist/paraglider/browser` and can be hosted by any static web server. Configure the host to return `index.html` for client-side routes.

## Project structure

- `src/app/app.component.ts` — shared header, navigation, and route outlet
- `src/app/app.routes.ts` — lazy-loaded routes for slideshow, gallery, and photo search
- `src/app/picture.service.ts` — loads the gallery manifest and creates image URLs
- `src/app/*.component.ts` — standalone page components
- `public/images/images.json` — photo IDs and filenames
- `public/thumbnails/` — local gallery images

The slideshow advances every three seconds and can be paused or restarted. The gallery lets you select a thumbnail, and photo search matches both IDs and filenames.
