"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Heart, MapPin, Gauge, Settings, Calendar, Star } from 'lucide-react';

type Quad = {
  name: string;
  type?: string;
  location?: string;
  engine?: string;
  transmission?: string;
  year?: string;
  rating?: number;
  reviews?: number;
  price: number | string;
  verified?: boolean;
  image?: string;
};

export default function QuadCard({ quad: propQuad, id, context }: { quad?: Quad; id?: string | number; context?: string }) {
  const [isFavorite, setIsFavorite] = useState(false);

  const DEFAULT_QUAD_IMAGE = 'https://images.unsplash.com/photo-1558980663-3685c1d673c4?w=800&h=600&fit=crop';

  const defaultQuad: Quad = {
    name: 'Yamaha Raptor 700R',
    location: 'Lac Rose',
    engine: '450cc',
    transmission: 'Automatic',
    year: '2023',
    rating: 4.9,
    reviews: 127,
    price: 65,
    verified: true,
    image: DEFAULT_QUAD_IMAGE
  };

  const quad = propQuad ? { ...defaultQuad, ...propQuad } : defaultQuad;
  const ratingValue = Math.floor(quad.rating ?? 0);
  const imageUrl = quad.image && quad.image.trim() !== '' ? quad.image : DEFAULT_QUAD_IMAGE;

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden w-full max-w-sm h-96 hover:shadow-xl transition-shadow mx-auto">
      <div className="relative w-full h-40">
        <img
          src={imageUrl}
          alt={quad.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.src = DEFAULT_QUAD_IMAGE;
          }}
        />

        {/* Badge Best Seller */}
        <div className="absolute top-4 left-4">
          <span className="bg-orange-500 text-white px-4 py-1.5 rounded-full text-sm font-semibold">
            Best Seller
          </span>
        </div>

        {/* Bouton Favoris */}
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-4 right-4 bg-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors shadow-md"
        >
          <Heart
            className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
          />
        </button>

        {/* Badge Available */}
        <div className="absolute bottom-4 left-4">
          <span className="bg-green-500 text-white px-4 py-1.5 rounded-full text-sm font-semibold flex items-center gap-2">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
            Available
          </span>
        </div>
      </div>

      <div className="p-3">
        {/* Titre et Badge Verified */}
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-base font-bold text-gray-900">{quad.name}</h3>
          <div className="flex items-center gap-1 text-yellow-500 flex-shrink-0">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm font-medium">Verified</span>
          </div>
        </div>

        {/* Localisation */}
        <div className="flex items-center gap-1.5 text-gray-600 mb-2">
          <MapPin className="w-4 h-4" />
          <span className="text-sm">{quad.location}</span>
        </div>

        {/* Spécifications */}
        <div className="flex items-center gap-4 mb-2 text-sm text-gray-700">
          <div className="flex items-center gap-1.5">
            <Gauge className="w-4 h-4" />
            <span>{quad.engine}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Settings className="w-4 h-4" />
            <span>{quad.transmission}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            <span>{quad.year}</span>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${i < ratingValue
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-300'
                }`}
            />
          ))}
          <span className="text-sm font-semibold text-gray-900 ml-1">
            {quad.rating}
          </span>
          <span className="text-sm text-gray-500">({quad.reviews})</span>
        </div>

        {/* Prix et Bouton */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-gray-900">${quad.price}</span>
            <span className="text-gray-600">/day</span>
          </div>
          <Link href={`/quad/${id}${context ? `?from=${context}` : ''}`}>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-xl font-semibold transition-colors">
              View Details
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}