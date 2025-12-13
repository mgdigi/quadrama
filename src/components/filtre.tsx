"use client";

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Search, SlidersHorizontal, Grid3x3, List, ChevronDown } from 'lucide-react';

interface Quad {
    id: number;
    name: string;
    type: string;
    location: string;
    price: number;
    engine: string;
    transmission: string;
    year: string;
    image?: string;
    rating?: number;
    reviews?: number;
}

interface FilterBarProps {
    quads: Quad[];
    onFilteredQuadsChange: (filteredQuads: Quad[]) => void;
    onViewModeChange?: (viewMode: string) => void;
}

// Composant FilterBar
const FilterBar = ({ quads, onFilteredQuadsChange, onViewModeChange }: FilterBarProps) => {
    const [showFilters, setShowFilters] = useState(true);
    const [viewMode, setViewMode] = useState('grid'); // 'grid' ou 'list'
    const prevFilteredQuadsRef = useRef<Quad[] | null>(null);
    const onFilteredQuadsChangeRef = useRef(onFilteredQuadsChange);

    const [filters, setFilters] = useState({
        search: '',
        location: 'all',
        enginePower: 'any',
        quadType: 'all',
        minRating: 'any'
    });

    const handleFilterChange = (key: string, value: string) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const handleViewModeChange = (mode: string) => {
        setViewMode(mode);
        if (onViewModeChange) {
            onViewModeChange(mode);
        }
    };

    // Function to apply filters
    const applyFilters = (quadsToFilter: Quad[], currentFilters: typeof filters) => {
        // Check if any filter is active
        const hasActiveFilters = currentFilters.search ||
            currentFilters.location !== 'all' ||
            currentFilters.enginePower !== 'any' ||
            currentFilters.quadType !== 'all' ||
            currentFilters.minRating !== 'any';

        if (!hasActiveFilters) {
            return quadsToFilter; // Return the same reference if no filters
        }

        return quadsToFilter.filter(quad => {
            // Search filter
            if (currentFilters.search) {
                const searchTerm = currentFilters.search.toLowerCase();
                const matchesSearch = quad.name.toLowerCase().includes(searchTerm) ||
                    quad.location.toLowerCase().includes(searchTerm) ||
                    quad.type.toLowerCase().includes(searchTerm);
                if (!matchesSearch) return false;
            }

            // Location filter
            if (currentFilters.location !== 'all') {
                if (quad.location.toLowerCase() !== currentFilters.location.toLowerCase()) return false;
            }

            // Engine power filter
            if (currentFilters.enginePower !== 'any') {
                const engineCC = parseInt(quad.engine.replace('cc', ''));
                switch (currentFilters.enginePower) {
                    case '250-400':
                        if (engineCC < 250 || engineCC > 400) return false;
                        break;
                    case '400-500':
                        if (engineCC < 400 || engineCC > 500) return false;
                        break;
                    case '500-700':
                        if (engineCC < 500 || engineCC > 700) return false;
                        break;
                    case '700+':
                        if (engineCC < 700) return false;
                        break;
                }
            }

            // Quad type filter
            if (currentFilters.quadType !== 'all') {
                if (quad.type.toLowerCase() !== currentFilters.quadType.toLowerCase()) return false;
            }

            // Min rating filter
            if (currentFilters.minRating !== 'any') {
                const minRating = parseFloat(currentFilters.minRating);
                if (!quad.rating || quad.rating < minRating) return false;
            }

            return true;
        });
    };

    // Apply filters whenever filters or quads change
    const filteredQuads = useMemo(() => applyFilters(quads, filters), [quads, filters]);

    useEffect(() => {
        onFilteredQuadsChangeRef.current = onFilteredQuadsChange;
    }, [onFilteredQuadsChange]);

    useEffect(() => {
        const prevString = JSON.stringify(prevFilteredQuadsRef.current);
        const currentString = JSON.stringify(filteredQuads);
        if (prevString !== currentString) {
            prevFilteredQuadsRef.current = filteredQuads;
            onFilteredQuadsChangeRef.current(filteredQuads);
        }
    }, [filteredQuads]);

    const handleApplyFilters = () => {
        // Filters are applied automatically, but this can be used for additional actions
        console.log('Filters applied:', filters);
    };

    return (
        <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
            {/* Barre de recherche et boutons */}
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4 mb-6">
                {/* Barre de recherche */}
                <div className="flex-1 relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search by name, location, or type..."
                        value={filters.search}
                        onChange={(e) => handleFilterChange('search', e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-700 placeholder-gray-400"
                    />
                </div>

                {/* Boutons secondaires */}
                <div className="flex items-center gap-2 flex-wrap">
                    {/* Bouton Filters */}
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className="bg-gray-800 hover:bg-gray-900 text-white px-4 lg:px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 text-sm lg:text-base"
                    >
                        <SlidersHorizontal className="w-4 h-4 lg:w-5 lg:h-5" />
                        <span className="hidden sm:inline">Filters</span>
                        <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
                    </button>

                    {/* Boutons de vue */}
                    <div className="flex items-center gap-2 border border-gray-200 rounded-xl p-1">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`p-2 rounded-lg transition-colors ${viewMode === 'grid'
                                ? 'bg-orange-500 text-white'
                                : 'text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            <Grid3x3 className="w-4 h-4 lg:w-5 lg:h-5" />
                        </button>
                        <button
                            onClick={() => setViewMode('list')}
                            className={`p-2 rounded-lg transition-colors ${viewMode === 'list'
                                ? 'bg-orange-500 text-white'
                                : 'text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            <List className="w-4 h-4 lg:w-5 lg:h-5" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Filtres déroulants */}
            {showFilters && (
                <div className="border-t border-gray-200 pt-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                        {/* Location */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                                Location
                            </label>
                            <div className="relative">
                                <select
                                    value={filters.location}
                                    onChange={(e) => handleFilterChange('location', e.target.value)}
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-700 font-medium"
                                >
                                    <option value="all">All Locations</option>
                                    <option value="dakar">Dakar</option>
                                    <option value="saint-louis">Saint-Louis</option>
                                    <option value="ziguinchor">Ziguinchor</option>
                                </select>
                                <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-600 pointer-events-none" />
                            </div>
                        </div>

                        {/* Engine Power */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                                Engine Power
                            </label>
                            <div className="relative">
                                <select
                                    value={filters.enginePower}
                                    onChange={(e) => handleFilterChange('enginePower', e.target.value)}
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-700 font-medium"
                                >
                                    <option value="any">Any Power</option>
                                    <option value="250-400">250cc - 400cc</option>
                                    <option value="400-500">400cc - 500cc</option>
                                    <option value="500-700">500cc - 700cc</option>
                                    <option value="700+">700cc+</option>
                                </select>
                                <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-600 pointer-events-none" />
                            </div>
                        </div>

                        {/* Quad Type */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                                Quad Type
                            </label>
                            <div className="relative">
                                <select
                                    value={filters.quadType}
                                    onChange={(e) => handleFilterChange('quadType', e.target.value)}
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-700 font-medium"
                                >
                                    <option value="all">All Types</option>
                                    <option value="sport">Sport</option>
                                    <option value="utility">Utility</option>
                                    <option value="racing">Racing</option>
                                    <option value="youth">Youth</option>
                                </select>
                                <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-600 pointer-events-none" />
                            </div>
                        </div>

                        {/* Min Rating */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-900 mb-2">
                                Min Rating
                            </label>
                            <div className="relative">
                                <select
                                    value={filters.minRating}
                                    onChange={(e) => handleFilterChange('minRating', e.target.value)}
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-700 font-medium"
                                >
                                    <option value="any">Any Rating</option>
                                    <option value="3">3+ Stars</option>
                                    <option value="4">4+ Stars</option>
                                    <option value="4.5">4.5+ Stars</option>
                                    <option value="4.8">4.8+ Stars</option>
                                </select>
                                <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-600 pointer-events-none" />
                            </div>
                        </div>
                    </div>

                    {/* Bouton Apply Filters */}
                    <div className="flex justify-end">
                        <button
                            onClick={handleApplyFilters}
                            className="bg-gradient-to-r from-orange-500 to-yellow-400 hover:from-orange-600 hover:to-yellow-500 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-md hover:shadow-lg"
                        >
                            Apply Filters
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
export default FilterBar;
