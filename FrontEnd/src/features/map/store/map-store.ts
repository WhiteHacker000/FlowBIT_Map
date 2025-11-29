import { create } from 'zustand';
import { Map as MapLibreMap } from 'maplibre-gl';
import MapboxDraw from '@mapbox/mapbox-gl-draw';

interface MapState {
    map: MapLibreMap | null;
    draw: MapboxDraw | null;
    setMap: (map: MapLibreMap | null) => void;
    setDraw: (draw: MapboxDraw | null) => void;
}

export const useMapStore = create<MapState>((set) => ({
    map: null,
    draw: null,
    setMap: (map) => set({ map }),
    setDraw: (draw) => set({ draw }),
}));
