# BarcelonaView

A responsive 2D and 3D interactive map web application of Barcelona built with **React**, **TypeScript**, **Vite**, **Leaflet**, and **MapLibre GL**.

**Live Demo:** [https://marinafnz.github.io/barcelona-view/](https://marinafnz.github.io/barcelona-view/)

---

## About the Project

BarcelonaView lets users explore Barcelona in two different visualization modes—a classic **2D street/satellite map** powered by Leaflet and an interactive **3D WebGL view** powered by MapLibre GL with tilted camera angles and 3D building extrusions.

This project was built to practice working with external mapping libraries in React, managing UI state with TypeScript, and building a clean, single-screen responsive layout.

---

## Features

- **2D / 3D View Toggle:** Switch smoothly between Leaflet (2D) and MapLibre GL (3D).
- **Map Style Switcher:** Alternate between OpenStreetMap (OSM) and Satellite imagery.
- **3D Navigation:** Zoom, pan, rotate, and tilt the map in 3D mode.
- **Responsive Layout:** Fits cleanly inside the viewport on both desktop and mobile screens without page scroll.

---

## Tech Stack

- **React** & **TypeScript**
- **Vite** (build tool and dev server)
- **Leaflet** / **React Leaflet** (2D map rendering)
- **MapLibre GL JS** (3D WebGL map rendering)
- **OpenStreetMap** & **OpenFreeMap** (map tiles and vector styles)
- **GitHub Pages** (`gh-pages` for deployment)

---

## Project Structure

```text
3d-map/
└── vite-project/
    ├── public/                 # Static assets
    ├── src/
    │   ├── assets/             # Local images and icons
    │   ├── components/
    │   │   ├── Leaflet.tsx         # 2D map component
    │   │   └── MapLibre3DMap.tsx   # 3D WebGL map component
    │   ├── App.tsx                 # Main layout and view/basemap state
    │   ├── main.tsx                # App entry point
    │   └── styles.css              # Global and responsive styles
    ├── index.html
    ├── package.json
    ├── README.md
    ├── tsconfig.json
    └── vite.config.ts
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm**

### Local Setup

1. Clone the repository:
   ```bash
   git clone [https://github.com/marinafnz/barcelona-view.git](https://github.com/marinafnz/barcelona-view.git)
   ```

2. Navigate to the project folder:
   ```bash
   cd vite-project
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open `http://localhost:5173` in your browser.

---

## Scripts

Run these commands inside `vite-project/`:

- `npm run dev` — Starts the local development server.
- `npm run build` — Compiles TypeScript and builds the production app into `dist/`.
- `npm run preview` — Previews the production build locally.
- `npm run deploy` — Builds the app and deploys `dist/` to GitHub Pages.

---

## Deployment

This project is configured for **GitHub Pages**:

1. Make sure `base: "/barcelona-view/"` is set in `vite.config.ts`.
2. Run `npm run deploy` from `vite-project/`.
3. In the GitHub repository settings, go to **Settings → Pages** and select the `gh-pages` branch.

---

## Data Attribution

- Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.
- Vector tiles and 3D map styles by [OpenFreeMap](https://openfreemap.org/) and [OpenMapTiles](https://openmaptiles.org/).