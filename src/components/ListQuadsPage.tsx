"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import QuadCard from './QuadCard';
import Breadcrumb from './Breadcrumb';
import { MapPin, Settings, Calendar, DollarSign } from 'lucide-react';

export default function ListQuadsPage() {
  // TODO: Replace with actual data fetching
  const quads = [
    {
      id: 1,
      name: 'Yamaha Raptor 700',
      type: 'Sport',
      price: '15000 FCFA/h',
      status: 'Disponible',
      specs: '700cc, 4x4, Automatique',
      location: 'Almadies, Dakar',
      description: 'Quad sportif haute performance avec moteur 700cc et transmission automatique. Idéal pour les balades sportives.',
      features: ['Moteur 700cc', 'Transmission automatique', '4x4', 'Freins à disque', 'Suspension réglable'],
      image: '/quad-yamaha.jpg',
      availability: 'Disponible immédiatement',
      maintenance: 'Dernière révision: 15/11/2024'
    },
    {
      id: 2,
      name: 'Honda TRX 450R',
      type: 'Racing',
      price: '12000 FCFA/h',
      status: 'Loué',
      specs: '450cc, Manuel, Performance',
      location: 'Saly, Mbour',
      description: 'Quad de course avec moteur 450cc et transmission manuelle. Parfait pour les amateurs de sensations fortes.',
      features: ['Moteur 450cc', 'Transmission manuelle', 'Freins racing', 'Échappement sport', 'Siège racing'],
      image: '/quad-honda.jpg',
      availability: 'Réservé jusqu\'au 20/12/2024',
      maintenance: 'Dernière révision: 10/12/2024'
    },
    {
      id: 3,
      name: 'Suzuki LTZ 400',
      type: 'Trail',
      price: '10000 FCFA/h',
      status: 'Disponible',
      specs: '400cc, 4x4, Robuste',
      location: 'Lac Rose, Dakar',
      description: 'Quad tout-terrain robuste avec moteur 400cc et transmission 4x4. Adapté aux terrains difficiles.',
      features: ['Moteur 400cc', 'Transmission 4x4', 'Protection carter', 'Jantes tout-terrain', 'Garde au sol élevée'],
      image: '/quad-suzuki.jpg',
      availability: 'Disponible immédiatement',
      maintenance: 'Dernière révision: 05/12/2024'
    },
    {
      id: 4,
      name: 'meee LTZ 400',
      type: 'Trail',
      price: '10000 FCFA/h',
      status: 'Disponible',
      specs: '400cc, 4x4, Robuste',
      location: 'Lac Rose, Dakar',
      description: 'Quad tout-terrain robuste avec moteur 400cc et transmission 4x4. Adapté aux terrains difficiles.',
      features: ['Moteur 400cc', 'Transmission 4x4', 'Protection carter', 'Jantes tout-terrain', 'Garde au sol élevée'],
      image: '/quad-suzuki.jpg',
      availability: 'Disponible immédiatement',
      maintenance: 'Dernière révision: 05/12/2024'
    },
    {
      id: 5,
      name: 'Suzuki LTZ 400',
      type: 'Trail',
      price: '10000 FCFA/h',
      status: 'Disponible',
      specs: '400cc, 4x4, Robuste',
      location: 'Lac Rose, Dakar',
      description: 'Quad tout-terrain robuste avec moteur 400cc et transmission 4x4. Adapté aux terrains difficiles.',
      features: ['Moteur 400cc', 'Transmission 4x4', 'Protection carter', 'Jantes tout-terrain', 'Garde au sol élevée'],
      image: '/quad-suzuki.jpg',
      availability: 'Disponible immédiatement',
      maintenance: 'Dernière révision: 05/12/2024'
    },
    {
      id: 6,
      name: 'Suzuki LTZ 400',
      type: 'Trail',
      price: '10000 FCFA/h',
      status: 'Disponible',
      specs: '400cc, 4x4, Robuste',
      location: 'Lac Rose, Dakar',
      description: 'Quad tout-terrain robuste avec moteur 400cc et transmission 4x4. Adapté aux terrains difficiles.',
      features: ['Moteur 400cc', 'Transmission 4x4', 'Protection carter', 'Jantes tout-terrain', 'Garde au sol élevée'],
      image: '/quad-suzuki.jpg',
      availability: 'Disponible immédiatement',
      maintenance: 'Dernière révision: 05/12/2024'
    },
  ];


  return (
    <div className="p-6">
      {/* Breadcrumb */}
      <Breadcrumb items={[
        { label: 'Accueil', href: '/' },
        { label: 'Admin', href: '/admin' },
        { label: 'Quads' }
      ]} />
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Liste des quads
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {quads.map((quad) => (
          <div key={quad.id}>
            <QuadCard
              quad={{
                name: quad.name,
                type: quad.type,
                price: quad.price
              }}
              id={quad.id}
              context="admin"
            />
            <div className="mt-2 p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">
                <strong>Spécifications:</strong> {quad.specs}
              </p>
              <p className="text-sm text-gray-600 mb-2">
                <strong>Localisation:</strong> {quad.location}
              </p>
              <p className="text-sm text-gray-600 mb-2">
                <strong>Statut:</strong>
                <span className={`ml-2 px-2 py-1 rounded-full text-xs font-semibold ${quad.status === 'Disponible'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
                  }`}>
                  {quad.status}
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
