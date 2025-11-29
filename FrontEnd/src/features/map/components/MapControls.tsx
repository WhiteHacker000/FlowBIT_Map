import React from 'react';
import { Plus, Minus, Compass, Navigation } from 'lucide-react';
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
        <div className="absolute right-6 bottom-8 flex flex-col gap-3 z-10">
            {/* Zoom Controls */}
            <div className="flex flex-col overflow-hidden rounded-2xl glass-panel shadow-lg shadow-neutral-900/5">
                <button
                    onClick={handleZoomIn}
                    className="flex h-10 w-10 items-center justify-center border-b border-neutral-200/50 text-neutral-700 hover:bg-brand-50 hover:text-brand-600 transition-all duration-200 active:bg-brand-100"
                    title="Zoom In"
                >
                    <Plus size={20} strokeWidth={2.5} />
                </button>
                <button
                    onClick={handleZoomOut}
                    className="flex h-10 w-10 items-center justify-center text-neutral-700 hover:bg-brand-50 hover:text-brand-600 transition-all duration-200 active:bg-brand-100"
                    title="Zoom Out"
                >
                    <Minus size={20} strokeWidth={2.5} />
                </button>
            </div>

            {/* Navigation Controls */}
            <div className="flex flex-col gap-3">
                <button
                    onClick={handleResetBearing}
                    className="flex h-10 w-10 items-center justify-center rounded-2xl glass-panel text-neutral-700 shadow-lg shadow-neutral-900/5 hover:bg-brand-50 hover:text-brand-600 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
                    title="Reset North"
                >
                    <Compass size={20} strokeWidth={2.5} />
                </button>

                <button
                    className="flex h-10 w-10 items-center justify-center rounded-2xl glass-panel text-neutral-700 shadow-lg shadow-neutral-900/5 hover:bg-brand-50 hover:text-brand-600 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
                    title="My Location"
                >
                    <Navigation size={18} strokeWidth={2.5} />
                </button>
            </div>
        </div>
    );
};
