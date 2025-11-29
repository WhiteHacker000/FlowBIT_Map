import React, { useEffect, useRef } from 'react';
import maplibregl from 'maplibre-gl';
import MapboxDraw from '@mapbox/mapbox-gl-draw';
import { useMapStore } from '../store/map-store';

export const MapView: React.FC = () => {
    const mapContainer = useRef<HTMLDivElement>(null);
    const { setMap, setDraw } = useMapStore();

    useEffect(() => {
        if (!mapContainer.current) return;

        const map = new maplibregl.Map({
            container: mapContainer.current,
            attributionControl: false,
            fadeDuration: 0, // Faster tile appearance
            renderWorldCopies: false, // Optimization
            maxTileCacheSize: 100, // Cache more tiles
            style: {
                version: 8,
                sources: {
                    'wms-aerial': {
                        type: 'raster',
                        tiles: [
                            'https://www.wms.nrw.de/geobasis/wms_nw_dop?bbox={bbox-epsg-3857}&format=image/jpeg&service=WMS&version=1.1.1&request=GetMap&srs=EPSG:3857&width=512&height=512&layers=nw_dop_rgb'
                        ],
                        tileSize: 512 // Reduces requests by 75%
                    },
                    'osm-labels': {
                        type: 'raster',
                        tiles: [
                            'https://a.tile.openstreetmap.org/{z}/{x}/{y}.png'
                        ],
                        tileSize: 256
                    }
                },
                layers: [
                    {
                        id: 'aerial-imagery',
                        type: 'raster',
                        source: 'wms-aerial',
                        paint: {
                            'raster-opacity': 1,
                            'raster-fade-duration': 0
                        }
                    },
                    {
                        id: 'osm-labels-layer',
                        type: 'raster',
                        source: 'osm-labels',
                        paint: {
                            'raster-opacity': 0.4,
                            'raster-fade-duration': 0
                        }
                    }
                ]
            },
            center: [6.9603, 50.9375], // Cologne coordinates
            zoom: 13
        });

        // Add navigation controls
        // Navigation controls are handled by custom MapControls component

        map.on('load', () => {
            setMap(map);

            // Initialize Draw
            const draw = new MapboxDraw({
                displayControlsDefault: false, // We will use custom controls
                styles: [
                    // ACTIVE (being drawn)
                    // line stroke
                    {
                        "id": "gl-draw-line",
                        "type": "line",
                        "filter": ["all", ["==", "$type", "LineString"], ["!=", "mode", "static"]],
                        "layout": {
                            "line-cap": "round",
                            "line-join": "round"
                        },
                        "paint": {
                            "line-color": "#3b82f6", // brand-500
                            "line-dasharray": [0.2, 2],
                            "line-width": 2
                        }
                    },
                    // polygon fill
                    {
                        "id": "gl-draw-polygon-fill",
                        "type": "fill",
                        "filter": ["all", ["==", "$type", "Polygon"], ["!=", "mode", "static"]],
                        "paint": {
                            "fill-color": "#3b82f6",
                            "fill-outline-color": "#3b82f6",
                            "fill-opacity": 0.1
                        }
                    },
                    // polygon mid points
                    {
                        "id": "gl-draw-polygon-midpoint",
                        "type": "circle",
                        "filter": ["all", ["==", "$type", "Point"], ["==", "meta", "midpoint"]],
                        "paint": {
                            "circle-radius": 3,
                            "circle-color": "#f97316"
                        }
                    },
                    // polygon outline stroke
                    {
                        "id": "gl-draw-polygon-stroke-active",
                        "type": "line",
                        "filter": ["all", ["==", "$type", "Polygon"], ["!=", "mode", "static"]],
                        "layout": {
                            "line-cap": "round",
                            "line-join": "round"
                        },
                        "paint": {
                            "line-color": "#3b82f6",
                            "line-dasharray": [0.2, 2],
                            "line-width": 2
                        }
                    },
                    // vertex point halos
                    {
                        "id": "gl-draw-polygon-and-line-vertex-halo-active",
                        "type": "circle",
                        "filter": ["all", ["==", "meta", "vertex"], ["==", "$type", "Point"], ["!=", "mode", "static"]],
                        "paint": {
                            "circle-radius": 5,
                            "circle-color": "#FFF"
                        }
                    },
                    // vertex points
                    {
                        "id": "gl-draw-polygon-and-line-vertex-active",
                        "type": "circle",
                        "filter": ["all", ["==", "meta", "vertex"], ["==", "$type", "Point"], ["!=", "mode", "static"]],
                        "paint": {
                            "circle-radius": 3,
                            "circle-color": "#3b82f6",
                        }
                    },

                    // STATIC (finished)
                    // line stroke
                    {
                        "id": "gl-draw-line-static",
                        "type": "line",
                        "filter": ["all", ["==", "$type", "LineString"], ["==", "mode", "static"]],
                        "layout": {
                            "line-cap": "round",
                            "line-join": "round"
                        },
                        "paint": {
                            "line-color": "#3b82f6",
                            "line-width": 3
                        }
                    },
                    // polygon fill
                    {
                        "id": "gl-draw-polygon-fill-static",
                        "type": "fill",
                        "filter": ["all", ["==", "$type", "Polygon"], ["==", "mode", "static"]],
                        "paint": {
                            "fill-color": "#3b82f6",
                            "fill-outline-color": "#3b82f6",
                            "fill-opacity": 0.1
                        }
                    },
                    // polygon outline
                    {
                        "id": "gl-draw-polygon-stroke-static",
                        "type": "line",
                        "filter": ["all", ["==", "$type", "Polygon"], ["==", "mode", "static"]],
                        "layout": {
                            "line-cap": "round",
                            "line-join": "round"
                        },
                        "paint": {
                            "line-color": "#3b82f6",
                            "line-width": 3
                        }
                    }
                ]
            });

            map.addControl(draw as unknown as maplibregl.IControl);
            setDraw(draw);
        });

        return () => {
            map.remove();
            setMap(null);
        };
    }, [setMap, setDraw]);

    return <div ref={mapContainer} className="h-full w-full" style={{ height: '100%', width: '100%' }} />;
};
