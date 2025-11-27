import React, { useEffect, useRef } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { useMapStore } from '../store/map-store';

export const MapView: React.FC = () => {
    const mapContainer = useRef<HTMLDivElement>(null);
    const { setMap } = useMapStore();

    useEffect(() => {
        if (!mapContainer.current) return;

        const map = new maplibregl.Map({
            container: mapContainer.current,
            style: {
                version: 8,
                sources: {
                    'wms-aerial': {
                        type: 'raster',
                        tiles: [
                            'https://www.wms.nrw.de/geobasis/wms_nw_dop?bbox={bbox-epsg-3857}&format=image/png&service=WMS&version=1.1.1&request=GetMap&srs=EPSG:3857&transparent=true&width=256&height=256&layers=nw_dop_rgb'
                        ],
                        tileSize: 256
                    },
                    'osm-labels': {
                        type: 'raster',
                        tiles: [
                            'https://a.tile.openstreetmap.org/{z}/{x}/{y}.png'
                        ],
                        tileSize: 256,
                        attribution: '&copy; OpenStreetMap contributors'
                    }
                },
                layers: [
                    {
                        id: 'aerial-imagery',
                        type: 'raster',
                        source: 'wms-aerial',
                        paint: {
                            'raster-opacity': 1
                        }
                    },
                    {
                        id: 'osm-labels-layer',
                        type: 'raster',
                        source: 'osm-labels',
                        paint: {
                            'raster-opacity': 0.4  // Semi-transparent labels overlay
                        }
                    }
                ]
            },
            center: [6.9603, 50.9375], // Cologne coordinates
            zoom: 13
        });

        // Add navigation controls
        map.addControl(new maplibregl.NavigationControl(), 'top-right');

        map.on('load', () => {
            setMap(map);
        });

        return () => {
            map.remove();
            setMap(null);
        };
    }, [setMap]);

    return <div ref={mapContainer} className="h-full w-full" />;
};
