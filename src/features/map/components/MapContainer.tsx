import React from 'react';
import { MapView } from './MapView';
import { MapControls } from './MapControls';

export const MapContainer: React.FC = () => {
    return (
        <div className="relative h-full w-full">
            <MapView />
            <MapControls />
        </div>
    );
};
