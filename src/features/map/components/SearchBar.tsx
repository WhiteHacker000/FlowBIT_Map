import React, { useState } from 'react';
import { Search, Loader2, Edit3 } from 'lucide-react';
import { useMapStore } from '../store/map-store';

interface SearchResult {
    place_id: number;
    display_name: string;
    lat: string;
    lon: string;
}

export const SearchBar: React.FC = () => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<SearchResult[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [showResults, setShowResults] = useState(false);
    const { map } = useMapStore();

    const handleSearch = async (searchQuery: string) => {
        if (!searchQuery.trim()) {
            setResults([]);
            setShowResults(false);
            return;
        }

        setIsLoading(true);
        setShowResults(true);
        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}&limit=5`,
                {
                    headers: {
                        'User-Agent': 'FlowbitMapChallenge/1.0'
                    }
                }
            );
            const data = await response.json();
            setResults(data);
        } catch (error) {
            console.error('Search failed', error);
            setResults([]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setQuery(value);

        // Debounce search
        const timeoutId = setTimeout(() => {
            handleSearch(value);
        }, 500);

        return () => clearTimeout(timeoutId);
    };

    const handleSelect = (result: SearchResult) => {
        if (map) {
            map.flyTo({
                center: [parseFloat(result.lon), parseFloat(result.lat)],
                zoom: 13,
                duration: 2000,
            });
        }
        setQuery(result.display_name);
        setShowResults(false);
    };

    return (
        <div className="relative">
            <div className="relative">
                <input
                    type="text"
                    value={query}
                    onChange={handleInputChange}
                    onFocus={() => query && setShowResults(true)}
                    placeholder="Search for a city, town... or draw area on map"
                    className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-10 text-sm text-gray-700 placeholder-gray-400 focus:border-brand-orange focus:outline-none focus:ring-1 focus:ring-brand-orange"
                />
                <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                <Edit3 className="absolute right-3 top-2.5 text-gray-400" size={16} />
                {isLoading && (
                    <Loader2 className="absolute right-3 top-2.5 animate-spin text-brand-orange" size={18} />
                )}
            </div>

            {showResults && results.length > 0 && (
                <div className="absolute z-10 mt-1 w-full rounded-lg border border-gray-200 bg-white shadow-lg">
                    {results.map((result) => (
                        <button
                            key={result.place_id}
                            onClick={() => handleSelect(result)}
                            className="w-full border-b border-gray-100 p-3 text-left text-sm text-gray-700 last:border-b-0 hover:bg-gray-50"
                        >
                            <div className="line-clamp-2">{result.display_name}</div>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};
