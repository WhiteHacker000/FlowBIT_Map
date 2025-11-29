# Project Planning & User Flow

## 1. Initial Thought Process & Structure Decision

When planning the **FlowBIT Map** project, we needed a scalable, maintainable, and high-performance architecture. The decision-making process focused on separating concerns (UI vs. Map Logic) and ensuring efficient state management.

### Structure Decision Diagram

This diagram illustrates how we moved from the initial requirements to the final modular structure.

```mermaid
graph TD
    A[Requirement: Interactive Map App] --> B{Key Challenges}
    B --> C[State Management]
    B --> D[Map Performance]
    B --> E[UI/UX Design]

    C --> F[Decision: Zustand]
    F --> F1[Why? Lightweight, no provider hell]
    
    D --> G[Decision: MapLibre GL]
    G --> G1[Why? WebGL performance, open source]
    
    E --> H[Decision: Tailwind CSS]
    H --> H1[Why? Rapid styling, modern look]

    subgraph "Final Folder Structure"
        I[src/]
        I --> J[features/]
        J --> K[map/ (Map Logic)]
        J --> L[layout/ (Sidebar, UI)]
        I --> M[store/ (Global State)]
    end

    F --> I
    G --> I
    H --> I
```

---

## 2. User Flow Diagram

This diagram maps out the user's journey through the application, from opening the app to performing key actions like searching and drawing.

```mermaid
flowchart TD
    Start((Start)) --> Init[Load Application]
    Init --> MapLoad{Map Loaded?}
    
    MapLoad -- No --> Error[Show Error / Loading]
    MapLoad -- Yes --> Idle[Idle State]

    Idle --> Action1[User Search]
    Idle --> Action2[User Draws]
    Idle --> Action3[Toggle Sidebar]

    subgraph "Search Flow"
        Action1 --> Type[Type Location]
        Type --> API[Call Nominatim API]
        API --> Results[Show Dropdown]
        Results --> Select[Select Location]
        Select --> Fly[Fly to Coordinates]
        Fly --> Idle
    end

    subgraph "Drawing Flow"
        Action2 --> SelectTool[Select Tool (Polygon/Line)]
        SelectTool --> Draw[Draw on Map]
        Draw --> Finish[Finish Drawing]
        Finish --> Save[Auto-save to LocalStorage]
        Save --> Idle
    end

    subgraph "UI Flow"
        Action3 --> Toggle[Update UI Store]
        Toggle --> Animate[Animate Sidebar]
        Animate --> Idle
    end
```

---

## 3. Evolution of Architecture

1.  **Phase 1: Monolithic Component**
    *   *Initial Thought:* Put everything in `App.tsx`.
    *   *Problem:* Hard to maintain, state logic mixed with UI.

2.  **Phase 2: Component Separation**
    *   *Action:* Split into `Sidebar` and `Map`.
    *   *Problem:* Prop drilling for state (e.g., opening sidebar from map controls).

3.  **Phase 3: Feature-Based Architecture (Final)**
    *   *Action:* Introduced `features/map` and `features/layout`.
    *   *Action:* Added global state with **Zustand**.
    *   *Result:* Clean separation of concerns, scalable codebase.
