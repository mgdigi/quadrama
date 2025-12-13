"use client";

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Heart, MapPin, Gauge, Settings, Calendar } from 'lucide-react';
import Navbar from "@/components/Navbar";
import MediaGallery from "@/components/MediaGallery";
import { BookingPanel } from '@/components/reservationquad';
import Breadcrumb from "@/components/Breadcrumb";

interface QuadDetailPageProps {
    params: Promise<{ id: string }>;
}
export default function QuadDetailPage() {
    const [isFavorite, setIsFavorite] = useState(false);
    const [selectedImage, setSelectedImage] = useState(0);
    const searchParams = useSearchParams();
    const context = searchParams.get('from');
    const isAdminContext = context === 'admin';

    const quad = {
        name: 'Yamaha Raptor 700R',
        location: 'Lac Rose',
        engine: '450cc',
        transmission: 'Automatic',
        year: '2023',
        rating: 4.9,
        reviews: 127,
        price: 65,
        verified: true,
        images: [
            'https://images.unsplash.com/photo-1558980663-3685c1d673c4?w=1200&h=800&fit=crop',
            'https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=1200&h=800&fit=crop',
            'https://images.unsplash.com/photo-1591768793355-74d04bb6608f?w=1200&h=800&fit=crop',
            'https://images.unsplash.com/photo-1615750185825-9451bb1866b7?w=1200&h=800&fit=crop'
        ]
    };

    return (
        <div className="min-h-screen bg-gray-50">


            {/* Breadcrumb */}
            <div className="max-w-7xl mx-auto px-6 py-4">
                <Breadcrumb items={
                    isAdminContext ? [
                        { label: 'Accueil', href: '/' },
                        { label: 'Admin', href: '/admin' },
                        { label: 'Quads', href: '/admin/quads' },
                        { label: quad.name }
                    ] : [
                        { label: 'Accueil', href: '/' },
                        { label: 'Quads', href: '/' },
                        { label: quad.name }
                    ]
                } />
            </div>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 pb-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Image Gallery and Info */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                            {/* Main Image */}
                            <div className="relative h-[500px] bg-gray-100">
                                <img
                                    src={quad.images[selectedImage]}
                                    alt={quad.name}
                                    className="w-full h-full object-cover"
                                />
                                <button
                                    onClick={() => setIsFavorite(!isFavorite)}
                                    className="absolute top-6 right-6 bg-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors shadow-lg"
                                >
                                    <Heart
                                        className={`w-6 h-6 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
                                    />
                                </button>
                            </div>

                            {/* Thumbnails */}
                            <div className="p-6 grid grid-cols-4 gap-4">
                                {quad.images.map((image, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedImage(index)}
                                        className={`relative aspect-square rounded-xl overflow-hidden transition-all ${selectedImage === index
                                            ? 'ring-4 ring-orange-500'
                                            : 'hover:opacity-75'
                                            }`}
                                    >
                                        <img
                                            src={image}
                                            alt={`View ${index + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Quad Details */}
                        <div className="mt-8 bg-white rounded-2xl shadow-md p-6">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">{quad.name}</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Spécifications</h3>
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2">
                                            <Gauge className="w-5 h-5 text-gray-600" />
                                            <span className="text-gray-700">{quad.engine}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Settings className="w-5 h-5 text-gray-600" />
                                            <span className="text-gray-700">{quad.transmission}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Calendar className="w-5 h-5 text-gray-600" />
                                            <span className="text-gray-700">{quad.year}</span>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Localisation</h3>
                                    <div className="flex items-center gap-2">
                                        <MapPin className="w-5 h-5 text-gray-600" />
                                        <span className="text-gray-700">{quad.location}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                                <p className="text-gray-700">
                                    Découvrez ce quad {quad.name} en excellent état. Parfait pour les aventures tout-terrain avec ses spécifications impressionnantes et sa fiabilité éprouvée.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Booking Panel - Composant externe */}
                    <div className="lg:col-span-1">
                        <BookingPanel quad={quad} />
                    </div>
                </div>
            </main>
        </div>
    );
}