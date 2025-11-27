# Flowbit Map Challenge

A high-performance, production-ready map application built with React, TypeScript, Vite, and MapLibre GL JS.

## Features
-   **WMS Layer Support**: Displays high-resolution DOP data from NRW.
-   **Vector Drawing Tools**: Draw points and polygons with `mapbox-gl-draw`.
-   **Persistence**: Drawn shapes are saved to LocalStorage and restored on reload.
-   **Geocoding**: Search for places using Nominatim (OpenStreetMap).
-   **Responsive Design**: Collapsible sidebar and mobile-friendly layout.
-   **Custom Controls**: Zoom and bearing controls matching the design.

## Architecture

### Map Library Choice: MapLibre GL JS
I chose **MapLibre GL JS** over Leaflet and OpenLayers for the following reasons:
1.  **Performance**: It uses WebGL, which is critical for rendering "1000+ markers/polygons" smoothly. Leaflet struggles with large vector datasets without complex plugins (e.g., PixiJS).
2.  **Modern Stack**: It fits perfectly with a modern React + TypeScript stack.
3.  **Vector Tiles**: Future-proofs the application if we switch from WMS to Vector Tiles for even better performance.
4.  **Tradeoff**: WMS support is raster-based. I ensured the WMS service supports `EPSG:3857` (Web Mercator) to avoid client-side reprojection issues.

### State Management
-   **Zustand**: Used for UI state (Sidebar, Active Tool) and Map instance management. It is lighter than Redux and easier to use than Context for frequent updates.

### Folder Structure
```
src/
├── components/
│   ├── layout/    # Sidebar, Layout wrappers
│   └── map/       # MapView, Controls, SearchBar
├── store/         # Zustand stores
└── ...
```

## Performance Strategy
-   **WebGL Rendering**: All vector data (drawings) are rendered via WebGL.
-   **Debouncing**: Search inputs and map move events (if used for fetching) are debounced.
-   **Code Splitting**: Vite automatically splits chunks. MapLibre is large, so it's loaded only when the Map component mounts.

## Testing Strategy
-   **Playwright**: End-to-End tests cover critical user flows:
    -   Map rendering
    -   Sidebar interaction
    -   Search functionality
    -   Zoom controls

## Getting Started

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Run Development Server**
    ```bash
    npm run dev
    ```

3.  **Run Tests**
    ```bash
    npx playwright test
    ```

## Tradeoffs & Decisions
-   **Nominatim**: Used for geocoding as it's free. For a commercial app, I would suggest Mapbox Geocoding or Google Places for better accuracy.
-   **MapboxDraw**: Used for drawing. It's powerful but adds bundle size. For simple needs, a custom implementation might be lighter, but Draw is robust.

## Time Spent
-   **Planning**: 15 mins
-   **Setup**: 10 mins
-   **Core Implementation**: 45 mins
-   **Bonus Features**: 30 mins
-   **Testing & Polish**: 20 mins
-   **Total**: ~2 hours
