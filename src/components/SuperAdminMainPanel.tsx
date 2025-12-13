"use client";
import React, { useState } from 'react';
import SidebarMenu from './SidebarMenu';
import ListQuadsPage from './ListQuadsPage';
import CreateLocationForm from './CreateLocationForm';
import ListCommandePage from './ListCommandePage';
import { Menu, X } from 'lucide-react';

// Placeholder components for superadmin
const EntreprisesPage = ({ onViewChange }: { onViewChange: (view: string) => void }) => {
    // Simulation de données - à remplacer par une vraie requête API
    const entreprises = [
        {
            id: "1",
            name: "Aventure Quads Dakar",
            sector: "Location de quads",
            location: "Almadies, Dakar",
            employees: 15,
            status: "active",
            createdAt: "2024-01-15",
            image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=200&fit=crop",
        },
        {
            id: "2",
            name: "Quad Safari Sénégal",
            sector: "Tourisme",
            location: "Saly, Mbour",
            employees: 8,
            status: "active",
            createdAt: "2024-01-10",
            image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=200&fit=crop",
        },
        {
            id: "3",
            name: "Extreme Quad Lac Rose",
            sector: "Location de véhicules",
            location: "Lac Rose, Dakar",
            employees: 12,
            status: "pending",
            createdAt: "2024-01-20",
            image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=200&fit=crop",
        },
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case "active":
                return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
            case "pending":
                return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
            case "inactive":
                return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300";
            default:
                return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300";
        }
    };

    const getStatusText = (status: string) => {
        switch (status) {
            case "active":
                return "Active";
            case "pending":
                return "En attente";
            case "inactive":
                return "Inactive";
            default:
                return status;
        }
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Gestion des entreprises
                </h2>
                <button
                    onClick={() => onViewChange('new-entreprise')}
                    className="bg-orange-600 hover:bg-orange-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                >
                    Nouvelle entreprise
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {entreprises.map((entreprise) => (
                    <div key={entreprise.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                        <div className="relative h-32">
                            <img
                                src={entreprise.image}
                                alt={entreprise.name}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute top-2 right-2">
                                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(entreprise.status)}`}>
                                    {getStatusText(entreprise.status)}
                                </span>
                            </div>
                        </div>

                        <div className="p-4">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                {entreprise.name}
                            </h3>

                            <div className="space-y-1 mb-4">
                                <p className="text-sm text-gray-600">
                                    <strong>Secteur:</strong> {entreprise.sector}
                                </p>
                                <p className="text-sm text-gray-600">
                                    <strong>Localisation:</strong> {entreprise.location}
                                </p>
                                <p className="text-sm text-gray-600">
                                    <strong>Employés:</strong> {entreprise.employees}
                                </p>
                                <p className="text-sm text-gray-500">
                                    Créée le {new Date(entreprise.createdAt).toLocaleDateString('fr-FR')}
                                </p>
                            </div>

                            <div className="flex flex-col space-y-2">
                                <div className="flex space-x-2">
                                    <button className="flex-1 bg-orange-600 hover:bg-orange-700 text-white text-sm font-medium py-2 px-3 rounded-md transition-colors">
                                        Détails
                                    </button>
                                    <button className="flex-1 bg-gray-600 hover:bg-gray-700 text-white text-sm font-medium py-2 px-3 rounded-md transition-colors">
                                        Modifier
                                    </button>
                                </div>
                                <button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white text-sm font-medium py-2 px-3 rounded-md transition-colors">
                                    Suspendre
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

                {entreprises.length === 0 && (
                    <div className="col-span-full text-center py-12">
                        <p className="text-gray-500 dark:text-gray-400">
                            Aucune entreprise enregistrée
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

const AdhesionsPage = () => {
    // Simulation de données - à remplacer par une vraie requête API
    const adhesions = [
        {
            id: "1",
            companyName: "Quad Adventure Mali",
            contactName: "Amadou Diallo",
            email: "contact@quadmali.com",
            phone: "+223 70 12 34 56",
            location: "Bamako, Mali",
            requestedAt: "2024-01-15",
            status: "pending",
        },
        {
            id: "2",
            companyName: "Desert Quad Tours",
            contactName: "Fatima Ben Ali",
            email: "info@desertquad.ma",
            phone: "+212 6 12 34 56 78",
            location: "Marrakech, Maroc",
            requestedAt: "2024-01-12",
            status: "approved",
        },
        {
            id: "3",
            companyName: "Safari Quad Côte d'Ivoire",
            contactName: "Koffi Kouassi",
            email: "safari@quadci.com",
            phone: "+225 01 02 03 04",
            location: "Abidjan, Côte d'Ivoire",
            requestedAt: "2024-01-20",
            status: "rejected",
        },
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case "pending":
                return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
            case "approved":
                return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
            case "rejected":
                return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300";
            default:
                return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300";
        }
    };

    const getStatusText = (status: string) => {
        switch (status) {
            case "pending":
                return "En attente";
            case "approved":
                return "Approuvée";
            case "rejected":
                return "Rejetée";
            default:
                return status;
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900">
                        Demandes d'adhésion
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {adhesions.map((adhesion) => (
                        <div key={adhesion.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-lg font-semibold text-gray-900">
                                    {adhesion.companyName}
                                </h3>
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(adhesion.status)}`}>
                                    {getStatusText(adhesion.status)}
                                </span>
                            </div>

                            <div className="space-y-2 mb-6">
                                <p className="text-sm text-gray-600">
                                    <strong>Contact:</strong> {adhesion.contactName}
                                </p>
                                <p className="text-sm text-gray-600">
                                    <strong>Email:</strong> {adhesion.email}
                                </p>
                                <p className="text-sm text-gray-600">
                                    <strong>Téléphone:</strong> {adhesion.phone}
                                </p>
                                <p className="text-sm text-gray-600">
                                    <strong>Localisation:</strong> {adhesion.location}
                                </p>
                                <p className="text-sm text-gray-500">
                                    Demandé le {new Date(adhesion.requestedAt).toLocaleDateString('fr-FR')}
                                </p>
                            </div>

                            <div className="flex flex-col space-y-2">
                                {adhesion.status === 'pending' && (
                                    <>
                                        <button className="w-full bg-green-600 hover:bg-green-700 text-white text-sm font-medium py-3 px-4 rounded-lg transition-colors">
                                            Approuver
                                        </button>
                                        <button className="w-full bg-red-600 hover:bg-red-700 text-white text-sm font-medium py-3 px-4 rounded-lg transition-colors">
                                            Rejeter
                                        </button>
                                    </>
                                )}
                                <button className="w-full bg-orange-600 hover:bg-orange-700 text-white text-sm font-medium py-3 px-4 rounded-lg transition-colors">
                                    Détails
                                </button>
                            </div>
                        </div>
                    ))}

                    {adhesions.length === 0 && (
                        <div className="col-span-full text-center py-12">
                            <p className="text-gray-500 text-lg">
                                Aucune demande d'adhésion
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const NewEntreprisePage = ({ onViewChange }: { onViewChange: (view: string) => void }) => {
    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900">
                        Nouvelle entreprise
                    </h2>
                </div>

                <div className="bg-white rounded-lg shadow-lg p-8">
                    <form className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-3">
                                    Nom de l'entreprise *
                                </label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-lg placeholder-black"
                                    placeholder="Entrez le nom de l'entreprise"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-3">
                                    Secteur d'activité *
                                </label>
                                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-lg text-black">
                                    <option value="">Sélectionnez un secteur</option>
                                    <option value="location-quads">Location de quads</option>
                                    <option value="tourisme">Tourisme</option>
                                    <option value="transport">Transport</option>
                                    <option value="autre">Autre</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-3">
                                    Localisation *
                                </label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-lg placeholder-black"
                                    placeholder="Ville, Pays"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-3">
                                    Nombre d'employés
                                </label>
                                <input
                                    type="number"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-lg placeholder-black"
                                    placeholder="0"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-3">
                                Description
                            </label>
                            <textarea
                                rows={5}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-lg placeholder-black"
                                placeholder="Décrivez l'entreprise..."
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-3">
                                    Email de contact *
                                </label>
                                <input
                                    type="email"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-lg placeholder-black"
                                    placeholder="contact@entreprise.com"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-3">
                                    Téléphone
                                </label>
                                <input
                                    type="tel"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-lg placeholder-black"
                                    placeholder="+221 XX XXX XX XX"
                                />
                            </div>
                        </div>

                        <div className="flex justify-end space-x-6 pt-6">
                            <button
                                type="button"
                                onClick={() => onViewChange('entreprises')}
                                className="px-6 py-3 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors"
                            >
                                Annuler
                            </button>
                            <button
                                type="submit"
                                className="px-6 py-3 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors"
                            >
                                Créer l'entreprise
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default function SuperAdminMainPanel() {
    const [activeView, setActiveView] = useState('entreprises');
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const superAdminMenuItems = [
        { label: 'Entreprises', view: 'entreprises' },
        { label: 'Nouvelle entreprise', view: 'new-entreprise' },
        { label: 'Adhésions', view: 'adhesions' },
    ];

    const renderContent = () => {
        switch (activeView) {
            case 'entreprises':
                return <EntreprisesPage onViewChange={setActiveView} />;
            case 'new-entreprise':
                return <NewEntreprisePage onViewChange={setActiveView} />;
            case 'adhesions':
                return <AdhesionsPage />;
            default:
                return <EntreprisesPage onViewChange={setActiveView} />;
        }
    };

    const handleViewChange = (view: string) => {
        setActiveView(view);
        setSidebarOpen(false); // Close sidebar on mobile after selection
    };

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Mobile menu button */}
            <div className="lg:hidden fixed top-4 left-4 z-50">
                <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="bg-orange-600 text-white p-2 rounded-md shadow-lg hover:bg-orange-700 transition-colors"
                >
                    {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Sidebar */}
            <div className={`
                fixed lg:static inset-y-0 left-0 z-40 transform transition-transform duration-300 ease-in-out
                ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            `}>
                <SidebarMenu
                    activeView={activeView}
                    onViewChange={handleViewChange}
                    menuItems={superAdminMenuItems}
                    title="Menu Super Admin"
                    subtitle="Administration générale"
                />
            </div>

            {/* Overlay for mobile */}
            {sidebarOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Main content */}
            <div className="flex-1 overflow-auto lg:ml-0">
                <div className="pt-16 lg:pt-6 px-4 lg:px-6">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
}