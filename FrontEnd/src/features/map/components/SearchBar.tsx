import React, { useState } from 'react';
import { Search, Loader2, MapPin } from 'lucide-react';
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
        <div className="relative z-50">
            <div className="relative group">
                <input
                    type="text"
                    value={query}
                    onChange={handleInputChange}
                    onFocus={() => query && setShowResults(true)}
                    placeholder="Search city or place..."
                    className="input-modern pl-11 pr-10 shadow-sm transition-shadow duration-200 hover:shadow-md"
                />
                <div className="absolute left-3.5 top-2.5 text-neutral-400 transition-colors duration-200 group-focus-within:text-brand-500">
                    <Search size={18} />
                </div>
                {isLoading && (
                    <div className="absolute right-3.5 top-2.5 animate-spin text-brand-500">
                        <Loader2 size={18} />
                    </div>
                )}
            </div>

            {showResults && results.length > 0 && (
                <div className="absolute mt-2 w-full overflow-hidden rounded-xl glass-panel animate-slide-up">
                    {results.map((result) => (
                        <button
                            key={result.place_id}
                            onClick={() => handleSelect(result)}
                            className="flex w-full items-start gap-3 border-b border-neutral-100/50 p-3 text-left text-sm text-neutral-700 last:border-b-0 hover:bg-brand-50/50 transition-colors duration-150"
                        >
                            <MapPin size={16} className="mt-0.5 shrink-0 text-brand-400" />
                            <span className="line-clamp-2">{result.display_name}</span>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};
