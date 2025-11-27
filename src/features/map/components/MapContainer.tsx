import React from 'react';
import { MapView } from './MapView';
import { MapControls } from './MapControls';

export const MapContainer: React.FC = () => {
    return (
        <div className="relative h-full w-full bg-gray-100">
            <MapView />
            <MapControls />
        </div>
    );
};
