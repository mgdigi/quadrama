"use client";
import React from 'react';
import QuadCard from './QuadCard';
import Breadcrumb from './Breadcrumb';
import { useQuadsContext } from '@/context';

export default function ListQuadsPage() {
  const { quads, isLoading, error, refetch } = useQuadsContext();

  if (isLoading) {
    return (
      <div className="p-6">
        <Breadcrumb items={[
          { label: 'Accueil', href: '/' },
          { label: 'Admin', href: '/admin' },
          { label: 'Quads' }
        ]} />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Liste des quads
        </h2>
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <Breadcrumb items={[
          { label: 'Accueil', href: '/' },
          { label: 'Admin', href: '/admin' },
          { label: 'Quads' }
        ]} />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Liste des quads
        </h2>
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
          <button onClick={refetch} className="ml-4 text-blue-600 underline">Réessayer</button>
        </div>
      </div>
    );
  }

  // Map API data to QuadCard format
  const mapQuadData = (quad: any) => ({
    name: quad.title,
    type: quad.brand,
    location: quad.location,
    engine: quad.engine,
    transmission: 'Manual',
    year: quad.year?.toString(),
    rating: 4.5,
    reviews: 25,
    price: quad.pricePerHour || quad.pricePerDay / 24,
    verified: quad.isAvailable,
    image: quad.images?.[0] || '/quad-default.jpg'
  });

  return (
    <div className="p-6">
      {/* Breadcrumb */}
      <Breadcrumb items={[
        { label: 'Accueil', href: '/' },
        { label: 'Admin', href: '/admin' },
        { label: 'Quads' }
      ]} />
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Liste des quads ({quads.length})
      </h2>
      
      {quads.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">Aucun quad trouvé.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {quads.map((quad: any) => (
            <div key={quad.id}>
              <QuadCard
                quad={mapQuadData(quad)}
                id={quad.id}
                context="admin"
              />
              <div className="mt-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                  <strong>Marque/Modèle:</strong> {quad.brand} {quad.model}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                  <strong>Puissance:</strong> {quad.power} CV
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  <strong>Localisation:</strong> {quad.location}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  <strong>Statut:</strong>
                  <span className={`ml-2 px-2 py-1 rounded-full text-xs font-semibold ${
                    quad.status === 'ACTIVE'
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      : quad.status === 'INACTIVE'
                      ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                  }`}>
                    {quad.status === 'ACTIVE' ? 'Actif' :
                     quad.status === 'INACTIVE' ? 'Inactif' :
                     quad.status === 'PENDING_VALIDATION' ? 'En validation' : 'Rejeté'}
                  </span>
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <strong>Prix/jour:</strong> {quad.pricePerDay?.toLocaleString()} FCFA
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
