"use client";

import React, { useState, useEffect, useMemo } from 'react';
import Navbar from "@/components/Navbar";
import QuadCard from "@/components/QuadCard";
import FilterBar from "@/components/filtre";
import Breadcrumb from "@/components/Breadcrumb";

interface LocationPageProps {
    params: Promise<{ name: string }>;
}

export default function LocationPage({ params }: LocationPageProps) {
    const [locationName, setLocationName] = useState<string>('');
    const [filteredQuads, setFilteredQuads] = useState<any[]>([]);

    useEffect(() => {
        params.then(({ name }) => {
            setLocationName(decodeURIComponent(name));
        });
    }, [params]);

    const premiumQuads = [
        // Dakar
        { id: 1, name: "Yamaha Raptor 700", type: "Sport", location: "Dakar", price: 50000, engine: "700cc", transmission: "Manual", year: "2023", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400", rating: 4.5, reviews: 10 },
        { id: 2, name: "Honda TRX 450R", type: "Racing", location: "Dakar", price: 45000, engine: "450cc", transmission: "Automatic", year: "2022", image: "https://images.unsplash.com/photo-1558980663-3685c1d673c4?w=400", rating: 4.3, reviews: 8 },
        { id: 3, name: "Kawasaki KFX 450R", type: "Sport", location: "Dakar", price: 55000, engine: "450cc", transmission: "Automatic", year: "2023", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400", rating: 4.7, reviews: 12 },

        // Saint-Louis
        { id: 4, name: "Suzuki LTZ 400", type: "Trail", location: "Saint-Louis", price: 40000, engine: "400cc", transmission: "Manual", year: "2022", image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400", rating: 4.4, reviews: 6 },
        { id: 5, name: "Polaris Sportsman 570", type: "Utility", location: "Saint-Louis", price: 48000, engine: "570cc", transmission: "CVT", year: "2023", image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400", rating: 4.6, reviews: 9 },

        // Ziguinchor
        { id: 6, name: "Can-Am Outlander 650", type: "Touring", location: "Ziguinchor", price: 52000, engine: "650cc", transmission: "Automatic", year: "2022", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400", rating: 4.8, reviews: 15 },
        { id: 7, name: "Arctic Cat 500", type: "Performance", location: "Ziguinchor", price: 47000, engine: "500cc", transmission: "Manual", year: "2023", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400", rating: 4.5, reviews: 11 },
        { id: 8, name: "Bombardier Quest 650", type: "Adventure", location: "Ziguinchor", price: 53000, engine: "650cc", transmission: "Automatic", year: "2022", image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400", rating: 4.9, reviews: 18 }
    ];

    const locationQuads = useMemo(() => premiumQuads.filter(quad => quad.location === locationName), [locationName]);

    // Initialize filtered quads when location changes
    useEffect(() => {
        setFilteredQuads(locationQuads);
    }, [locationName]);

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            {/* Header */}
            <div className="pt-20 pb-8 px-4 max-w-7xl mx-auto">
                <Breadcrumb items={[
                    { label: 'Accueil', href: '/' },
                    { label: 'Quads', href: '/' },
                    { label: locationName }
                ]} />
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Quads à {locationName}</h1>
                    <p className="text-gray-600 text-lg">Découvrez tous les quads disponibles dans cette localité</p>
                </div>
            </div>

            {/* Filter Section */}
            <section className="pb-8 px-4 max-w-7xl mx-auto">
                <FilterBar
                    quads={locationQuads}
                    onFilteredQuadsChange={setFilteredQuads}
                />
            </section>

            {/* Quads Grid */}
            <section className="pb-16 px-4 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredQuads.map((quad, index) => (
                        <QuadCard key={index} quad={quad} id={quad.id} />
                    ))}
                </div>
                {locationQuads.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-gray-500 text-lg">Aucun quad disponible dans cette localité pour le moment.</p>
                    </div>
                )}
            </section>
        </div>
    );
}
