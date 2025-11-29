import React, { useEffect, useState } from 'react';
import { Hexagon, Route, Trash2, MousePointer2 } from 'lucide-react';
import { useMapStore } from '../store/map-store';

export const DrawControls: React.FC = () => {
    const { draw, map } = useMapStore();
    const [mode, setMode] = useState<string>('simple_select');

    useEffect(() => {
        if (!map) return;

        const handleDrawModeChange = (e: any) => {
            setMode(e.mode);
        };

        map.on('draw.modechange', handleDrawModeChange);

        return () => {
            map.off('draw.modechange', handleDrawModeChange);
        };
    }, [map]);

    const changeMode = (newMode: string) => {
        if (!draw) return;
        draw.changeMode(newMode);
        setMode(newMode);
    };

    const handleDelete = () => {
        if (!draw) return;
        draw.trash();
    };

    if (!draw) return null;

    return (
        <div className="absolute left-1/2 bottom-8 -translate-x-1/2 flex gap-2 z-10">
            <div className="flex items-center p-1.5 rounded-2xl glass-panel shadow-lg shadow-neutral-900/5">
                <button
                    onClick={() => changeMode('simple_select')}
                    className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200 ${mode === 'simple_select'
                            ? 'bg-brand-50 text-brand-600 shadow-sm'
                            : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
                        }`}
                    title="Select"
                >
                    <MousePointer2 size={20} strokeWidth={2.5} />
                </button>

                <div className="mx-1.5 h-6 w-px bg-neutral-200/50" />

                <button
                    onClick={() => changeMode('draw_polygon')}
                    className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200 ${mode === 'draw_polygon'
                            ? 'bg-brand-50 text-brand-600 shadow-sm'
                            : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
                        }`}
                    title="Draw Area (Polygon)"
                >
                    <Hexagon size={20} strokeWidth={2.5} />
                </button>

                <button
                    onClick={() => changeMode('draw_line_string')}
                    className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200 ${mode === 'draw_line_string'
                            ? 'bg-brand-50 text-brand-600 shadow-sm'
                            : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
                        }`}
                    title="Draw Path (Line)"
                >
                    <Route size={20} strokeWidth={2.5} />
                </button>

                <div className="mx-1.5 h-6 w-px bg-neutral-200/50" />

                <button
                    onClick={handleDelete}
                    className="flex h-10 w-10 items-center justify-center rounded-xl text-neutral-600 hover:bg-red-50 hover:text-red-600 transition-all duration-200"
                    title="Delete Selected"
                >
                    <Trash2 size={20} strokeWidth={2.5} />
                </button>
            </div>
        </div>
    );
};
