import React from 'react';
import { Plus, Minus, Compass } from 'lucide-react';
import { useMapStore } from '../store/map-store';

export const MapControls: React.FC = () => {
    const { map } = useMapStore();

    const handleZoomIn = () => {
        map?.zoomIn();
    };

    const handleZoomOut = () => {
        map?.zoomOut();
    };

    const handleResetBearing = () => {
        map?.resetNorth();
    };

    return (
        <div className="absolute right-4 top-4 flex flex-col gap-2">
            <div className="flex flex-col overflow-hidden rounded-md border border-gray-300 bg-white shadow-md">
                <button
                    onClick={handleZoomIn}
                    className="flex h-8 w-8 items-center justify-center border-b border-gray-200 text-gray-700 hover:bg-gray-50"
                    title="Zoom In"
                >
                    <Plus size={16} />
                </button>
                <button
                    onClick={handleZoomOut}
                    className="flex h-8 w-8 items-center justify-center text-gray-700 hover:bg-gray-50"
                    title="Zoom Out"
                >
                    <Minus size={16} />
                </button>
            </div>
            <button
                onClick={handleResetBearing}
                className="flex h-8 w-8 items-center justify-center rounded-md border border-gray-300 bg-white text-gray-700 shadow-md hover:bg-gray-50"
                title="Reset North"
            >
                <Compass size={16} />
            </button>
        </div>
    );
};
