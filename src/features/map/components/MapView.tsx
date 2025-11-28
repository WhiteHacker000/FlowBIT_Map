import React, { useEffect, useRef } from 'react';
import maplibregl from 'maplibre-gl';
import { useMapStore } from '../store/map-store';

export const MapView: React.FC = () => {
    const mapContainer = useRef<HTMLDivElement>(null);
    const { setMap } = useMapStore();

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
        });

        return () => {
            map.remove();
            setMap(null);
        };
    }, [setMap]);

    return <div ref={mapContainer} className="h-full w-full" style={{ height: '100%', width: '100%' }} />;
};
