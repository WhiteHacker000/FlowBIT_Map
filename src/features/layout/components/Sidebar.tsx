import React from 'react';
import { ChevronLeft, Upload, Layers, Map as MapIcon } from 'lucide-react';
import { useUIStore } from '../store/ui-store';
import { SearchBar } from '../../map/components/SearchBar';

export const Sidebar: React.FC = () => {
    const { isSidebarOpen, toggleSidebar } = useUIStore();

    if (!isSidebarOpen) {
        return (
            <div className="relative flex h-full w-16 flex-col items-center py-6 glass-panel border-r border-white/20 z-20">
                <div className="mb-8">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-brand-500 to-accent-purple flex items-center justify-center shadow-lg shadow-brand-500/30">
                        <MapIcon className="text-white" size={20} />
                    </div>
                </div>
                <button
                    onClick={toggleSidebar}
                    className="absolute -right-3 top-20 flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-md text-neutral-600 hover:text-brand-600 transition-all duration-200 hover:scale-110"
                    aria-label="Toggle Sidebar"
                >
                    <ChevronLeft size={14} className="rotate-180" />
                </button>
            </div>
        );
    }

    return (
        <div className="relative flex h-full w-80 flex-col glass-panel border-r border-white/20 z-20 transition-all duration-300 ease-in-out">
            {/* Header */}
            <div className="relative overflow-hidden p-6 pb-8">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-50/50 via-white/0 to-transparent pointer-events-none" />
                <div className="relative z-10">
                    <div className="mb-4 flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-purple shadow-lg shadow-brand-500/20">
                            <Layers className="text-white" size={20} />
                        </div>
                        <div>
                            <h1 className="text-lg font-bold text-neutral-900 leading-tight">FlowBIT Map</h1>
                            <p className="text-xs font-medium text-brand-600">Object Detection</p>
                        </div>
                    </div>

                    <h2 className="text-2xl font-bold text-neutral-900 leading-tight mb-2">
                        Define Area
                    </h2>
                    <p className="text-sm text-neutral-500 leading-relaxed">
                        Select the area where you want to apply object detection models.
                    </p>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-6 pb-6">
                <div className="space-y-6">
                    {/* Search Section */}
                    <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
                        <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-neutral-400">
                            Search Location
                        </label>
                        <SearchBar />
                    </div>

                    {/* Upload Section */}
                    <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
                        <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-neutral-400">
                            Import Data
                        </label>
                        <button className="group relative flex w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-neutral-200 bg-neutral-50/50 p-8 text-center transition-all duration-300 hover:border-brand-400 hover:bg-brand-50/30">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:shadow-md">
                                <Upload size={20} className="text-brand-500" />
                            </div>
                            <div>
                                <div className="text-sm font-semibold text-neutral-900">Upload Shapefile</div>
                                <div className="mt-1 text-xs text-neutral-500">
                                    Drag & drop or <span className="text-brand-600 font-medium">browse</span>
                                </div>
                            </div>
                        </button>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-neutral-100 bg-white/30">
                <div className="flex items-center justify-between text-xs text-neutral-400">
                    <span>v1.0.0</span>
                    <span>Powered by Gemini</span>
                </div>
            </div>

            {/* Toggle Button */}
            <button
                onClick={toggleSidebar}
                className="absolute -right-3 top-20 flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-md text-neutral-600 hover:text-brand-600 transition-all duration-200 hover:scale-110 z-30"
                aria-label="Toggle Sidebar"
            >
                <ChevronLeft size={14} />
            </button>
        </div>
    );
};
