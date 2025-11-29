# Data Architecture & Schema

## Overview

FlowBIT Map uses a client-side storage architecture. Since there is no backend database, the application persists user data (drawings) directly in the browser's `LocalStorage`. The data format follows the **GeoJSON** standard.

---

## Entity-Relationship (ER) Diagram

The following diagram illustrates the relationship between the storage mechanism and the data entities.

```mermaid
erDiagram
    LocalStorage ||--|| FeatureCollection : stores
    FeatureCollection ||--|{ Feature : contains
    Feature ||--|| Geometry : has
    Feature ||--|| Properties : has

    LocalStorage {
        string key "mapbox-gl-draw-cold"
        string value "JSON String"
    }

    FeatureCollection {
        string type "FeatureCollection"
    }

    Feature {
        string id "UUID"
        string type "Feature"
    }

    Geometry {
        string type "Polygon | LineString | Point"
        array coordinates "[[lon, lat], ...]"
    }

    Properties {
        object metadata "Custom attributes"
    }
```

---

## Schema Definition

This table details the structure of the JSON object stored in LocalStorage.

| Entity | Field | Type | Description |
| :--- | :--- | :--- | :--- |
| **Root** | `type` | String | Always "FeatureCollection" |
| | `features` | Array | List of drawn shapes |
| **Feature** | `id` | String | Unique identifier for the shape |
| | `type` | String | Always "Feature" |
| | `geometry` | Object | Spatial data (coordinates) |
| | `properties` | Object | Metadata (color, name, etc.) |
| **Geometry** | `type` | String | Shape type (Polygon, LineString, Point) |
| | `coordinates` | Array | Array of [longitude, latitude] pairs |

---

## Example Data Payload

This is an example of the actual JSON string stored in the browser.

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "id": "8f9d2a1b",
      "type": "Feature",
      "properties": {},
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [7.465, 51.514],
            [7.466, 51.514],
            [7.466, 51.515],
            [7.465, 51.515],
            [7.465, 51.514]
          ]
        ]
      }
    }
  ]
}
```
