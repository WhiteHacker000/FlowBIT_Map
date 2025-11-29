# FlowBIT Map - Project Report

**Project Name:** FlowBIT Map  
**Version:** 1.0.0  
**Date:** November 29, 2025

---

## 1. Project Overview

FlowBIT Map is a high-performance geospatial application built with **React** and **TypeScript**. It allows users to view high-resolution aerial imagery, search for locations, and draw geometric shapes on the map.

**Key Features:**
*   **Interactive Map:** Uses MapLibre GL for smooth WebGL rendering.
*   **Drawing Tools:** Create polygons, lines, and points.
*   **Persistence:** Drawings are automatically saved to LocalStorage.
*   **Geocoding:** Real-time location search using OpenStreetMap.

---

## 2. Setup & Installation

Follow these steps to run the project locally.

### Prerequisites
*   Node.js (v18+)
*   npm (v9+)

### Step-by-Step Guide

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/WhiteHacker000/FlowBIT_Map.git
    cd FlowBIT_Map
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Start the Application**
    ```bash
    npm run dev
    ```

4.  **View in Browser**
    Open `http://localhost:5173` in your web browser.

---

## 3. Architecture & Schema

The application follows a modular architecture using **Zustand** for state management.

### System Overview
*   **Frontend:** React + TypeScript + Vite
*   **Map Engine:** MapLibre GL JS
*   **State Management:** Zustand (UI Store & Map Store)
*   **Storage:** Browser LocalStorage (No backend database required)

### Application Structure Diagram

```
┌─────────────────────────────────────────────────────────┐
│                     Browser (Client)                     │
├─────────────────────────────────────────────────────────┤
│  React Frontend (TypeScript + Vite)                     │
│  ┌────────────────────────────────────────────────────┐ │
│  │ App Component                                      │ │
│  │ ├── Sidebar                                        │ │
│  │ ├── MapContainer                                   │ │
│  │ │   ├── MapView                                    │ │
│  │ │   ├── DrawControls                               │ │
│  │ │   ├── SearchBar                                  │ │
│  │ │   └── MapControls                                │ │
│  │ └── Global UI/Map State (Zustand)                  │ │
│  └────────────────────────────────────────────────────┘ │
│                     │                                   │
│                     ▼                                   │
│        MapLibre GL + Mapbox Draw (WebGL Rendering)      │
│                     │                                   │
│                     ▼                                   │
│                 LocalStorage                            │
└─────────────────────┬───────────────────┬─────────────────┘
                      │                   │
            NRW WMS Tiles         OSM Nominatim API
```

### Data Schema (LocalStorage)

The application persists user drawings in the browser's LocalStorage using the **GeoJSON** format.

**Storage Key:** `mapbox-gl-draw-cold`

> **Note:** For a detailed Entity-Relationship (ER) diagram and full schema definition, please refer to **[ER_DIAGRAM_AND_SCHEMA.md](./ER_DIAGRAM_AND_SCHEMA.md)**.

---

## 4. API Documentation

The application integrates with two public APIs. No API keys are required for standard usage.

### A. WMS Tile Service (Map Imagery)
**Provider:** NRW Geobasis  
**Purpose:** Fetches the satellite/aerial map tiles.

*   **Endpoint:** `GET https://www.wms.nrw.de/geobasis/wms_nw_dop`
*   **Parameters:**
    *   `SERVICE`: `WMS`
    *   `REQUEST`: `GetMap`
    *   `LAYERS`: `nw_dop_rgb`
    *   `BBOX`: `{minx},{miny},{maxx},{maxy}` (Bounding Box coordinates)

### B. Geocoding API (Search)
**Provider:** OpenStreetMap (Nominatim)  
**Purpose:** Converts city names into map coordinates.

*   **Endpoint:** `GET https://nominatim.openstreetmap.org/search`
*   **Example Request:**
    ```http
    GET https://nominatim.openstreetmap.org/search?q=Berlin&format=json
    ```

*   **Example Response:**
    ```json
    [
      {
        "place_id": 282207956,
        "lat": "52.5200066",
        "lon": "13.404954",
        "display_name": "Berlin, Germany",
        "type": "administrative"
      }
    ]
    ```

---

## 5. Technology Stack

| Category | Technology |
| :--- | :--- |
| **Framework** | React 18.2 |
| **Language** | TypeScript 5.3 |
| **Styling** | Tailwind CSS 3.4 |
| **Build Tool** | Vite 5.1 |
| **Testing** | Playwright |
