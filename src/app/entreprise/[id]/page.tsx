"use client";

import { useState, useEffect } from 'react';
import Navbar from "@/components/Navbar";
import QuadCard from "@/components/QuadCard";
import FilterBar from "@/components/filtre";
import Breadcrumb from "@/components/Breadcrumb";

interface EntrepriseDetailPageProps {
    params: Promise<{ id: string }>;
}

export default function EntrepriseDetailPage({ params }: EntrepriseDetailPageProps) {
    const [entrepriseId, setEntrepriseId] = useState<string>('');
    const [filteredQuads, setFilteredQuads] = useState<any[]>([]);

    useEffect(() => {
        params.then(({ id }) => {
            setEntrepriseId(id);
        });
    }, [params]);

    // Simulation de données - à remplacer par une vraie requête API
    const entreprise = {
        id: entrepriseId,
        name: `Entreprise ${entrepriseId}`,
        sector: "Technologie",
        location: "Paris, France",
        description: "Entreprise leader dans le domaine des quads électriques.",
        employees: 150,
    };

    const quads = [
        { id: 1, name: "Quad Sport 500cc", type: "Sport", price: 65000, location: "Lac Rose", engine: "500cc", transmission: "Manual", year: "2023", rating: 4.5, reviews: 10 },
        { id: 2, name: "Quad Utilitaire 400cc", type: "Utility", price: 60000, location: "Almadies", engine: "400cc", transmission: "Automatic", year: "2022", rating: 4.3, reviews: 8 },
        { id: 3, name: "Quad Électrique E-Quad", type: "Electric", price: 70000, location: "Saly", engine: "Electric", transmission: "CVT", year: "2023", rating: 4.7, reviews: 12 },
    ];

    // Initialize filtered quads
    useEffect(() => {
        setFilteredQuads(quads);
    }, [entrepriseId]);

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            {/* Header */}
            <div className="pt-20 pb-12 px-4 max-w-7xl mx-auto">
                <Breadcrumb items={[
                    { label: 'Accueil', href: '/' },
                    { label: 'Partenaires', href: '/' },
                    { label: entreprise.name }
                ]} />
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">{entreprise.name}</h1>
                    <p className="text-gray-600 text-lg">Découvrez tous les quads disponibles chez ce partenaire</p>
                </div>
            </div>

            {/* Entreprise Info */}
            <div className="max-w-7xl mx-auto px-8 mb-8">
                <div className="bg-white rounded-2xl shadow-md p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">Informations</h3>
                            <div className="space-y-2">
                                <p className="text-gray-600"><strong>Secteur:</strong> {entreprise.sector}</p>
                                <p className="text-gray-600"><strong>Localisation:</strong> {entreprise.location}</p>
                                <p className="text-gray-600"><strong>Employés:</strong> {entreprise.employees}</p>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                            <p className="text-gray-600">{entreprise.description}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filter Section */}
            <div className="max-w-7xl mx-auto px-8 pt-8 mb-16">
                <FilterBar
                    quads={quads}
                    onFilteredQuadsChange={setFilteredQuads}
                />
            </div>

            {/* Quads Section */}
            <div className="max-w-7xl mx-auto px-8 pb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Quads disponibles</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-16">
                    {filteredQuads.map((quad) => (
                        <QuadCard
                            key={quad.id}
                            quad={quad}
                            id={quad.id}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
