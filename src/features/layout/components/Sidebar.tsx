import React from 'react';
import { ChevronLeft, Upload } from 'lucide-react';
import { useUIStore } from '../store/ui-store';
import { SearchBar } from '../../map/components/SearchBar';

export const Sidebar: React.FC = () => {
    const { isSidebarOpen, toggleSidebar } = useUIStore();

    if (!isSidebarOpen) {
        return (
            <div className="relative flex h-full w-16 flex-col border-r border-gray-200 bg-white">
                <button
                    onClick={toggleSidebar}
                    className="absolute -right-3 top-8 flex h-6 w-6 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 shadow-sm hover:text-gray-900"
                    aria-label="Toggle Sidebar"
                >
                    <ChevronLeft size={14} className="rotate-180" />
                </button>
            </div>
        );
    }

    return (
        <div className="relative flex h-full w-80 flex-col bg-white shadow-lg">
            {/* Header */}
            <div className="border-b border-gray-100 p-6">
                <div className="mb-2 flex items-center gap-2">
                    <div className="h-1 w-1 rotate-45 bg-brand-orange"></div>
                    <span className="text-sm font-medium text-brand-orange">Define Area of Interest</span>
                </div>
                <h2 className="text-xl font-semibold text-gray-900">
                    Define the area(s){' '}
                    <span className="font-normal text-gray-600">
                        where you will apply your object count & detection model
                    </span>
                </h2>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
                <div className="mb-6">
                    <p className="mb-3 text-sm font-medium text-gray-700">Options:</p>

                    {/* Search Section */}
                    <div className="mb-4">
                        <SearchBar />
                    </div>

                    {/* Upload Section */}
                    <div className="mt-4">
                        <button className="flex w-full items-center gap-3 rounded-lg border-2 border-dashed border-gray-200 bg-amber-50 p-4 text-left transition-colors hover:border-gray-300 hover:bg-amber-100">
                            <Upload size={20} className="text-gray-400" />
                            <span className="text-sm text-gray-600">Uploading a shape file</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Toggle Button */}
            <button
                onClick={toggleSidebar}
                className="absolute -right-3 top-8 flex h-6 w-6 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 shadow-sm hover:text-gray-900"
                aria-label="Toggle Sidebar"
            >
                <ChevronLeft size={14} />
            </button>
        </div>
    );
};
