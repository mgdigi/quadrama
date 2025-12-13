import React from 'react';
import Link from 'next/link';
import { Star, ArrowRight } from 'lucide-react';

type Location = {
    image: string;
    name: string;
    quadsCount: number;
    priceFrom: number | string;
    rating: number;
    description?: string;
    [key: string]: any;
};

// Mock data for locations
const mockLocations: Location[] = [
    {
        name: "Dakar",
        image: "https://images.unsplash.com/photo-1558980663-3685c1d673c4?w=800&h=600&fit=crop",
        quadsCount: 15,
        priceFrom: 50000,
        rating: 4.5,
        description: "Découvrez les meilleurs quads à Dakar, la capitale vibrante du Sénégal."
    },
    {
        name: "Saint-Louis",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
        quadsCount: 8,
        priceFrom: 45000,
        rating: 4.3,
        description: "Explorez les dunes de Saint-Louis avec nos quads tout-terrain."
    },
    {
        name: "Ziguinchor",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        quadsCount: 12,
        priceFrom: 55000,
        rating: 4.7,
        description: "Aventurez-vous dans la région de Ziguinchor avec nos quads premium."
    }
];

// Composant LocationCard
const LocationCard = ({ location }: { location: Location }) => {
    return (
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            {/* Image avec overlay */}
            <div className="relative h-80 overflow-hidden">
                <img
                    src={location.image}
                    alt={location.name}
                    className="w-full h-full object-cover"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                {/* Contenu sur l'image */}
                <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-4xl font-bold text-white mb-3">{location.name}</h3>
                    <div className="flex items-center gap-3 flex-wrap">
                        <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold">
                            {location.quadsCount} Quads
                        </span>
                        <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold">
                            From ${location.priceFrom}/day
                        </span>
                        <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            {location.rating}
                        </span>
                    </div>
                </div>
            </div>

            {/* Description et bouton */}
            <div className="p-6">
                <p className="text-gray-600 text-base leading-relaxed mb-6">
                    {location.description}
                </p>
                <Link href={`/location/${encodeURIComponent(location.name)}`}>
                    <button className="w-full border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-6 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 group">
                        Explore Quads
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default LocationCard;