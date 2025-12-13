import React from 'react';
import { ShoppingCart, User, Calendar, DollarSign } from 'lucide-react';

export default function ListCommandePage() {
    // TODO: Replace with actual data fetching
    const commandes = [
        {
            id: 1,
            client: 'Marie Dupont',
            email: 'marie.dupont@email.com',
            quad: 'Yamaha Raptor 700',
            date: '2024-12-15',
            duree: '2h',
            status: 'En cours',
            total: '30000 FCFA',
            phone: '+221 77 123 45 67'
        },
        {
            id: 2,
            client: 'Jean Martin',
            email: 'jean.martin@email.com',
            quad: 'Honda TRX 450R',
            date: '2024-12-10',
            duree: '3h',
            status: 'Terminée',
            total: '36000 FCFA',
            phone: '+221 78 234 56 78'
        },
        {
            id: 3,
            client: 'Sophie Dubois',
            email: 'sophie.dubois@email.com',
            quad: 'Suzuki LTZ 400',
            date: '2024-12-20',
            duree: '1h',
            status: 'En attente',
            total: '10000 FCFA',
            phone: '+221 76 345 67 89'
        },
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'En cours':
                return 'bg-blue-100 text-blue-800';
            case 'Terminée':
                return 'bg-green-100 text-green-800';
            case 'En attente':
                return 'bg-yellow-100 text-yellow-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Liste des commandes
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {commandes.map((commande) => (
                    <div
                        key={commande.id}
                        className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition duration-300"
                    >
                        <div className="relative h-32 bg-gradient-to-br from-orange-400 to-red-500">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <ShoppingCart className="w-12 h-12 text-white" />
                            </div>
                            <div className="absolute top-3 right-3">
                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(commande.status)}`}>
                                    {commande.status}
                                </span>
                            </div>
                        </div>
                        <div className="p-5">
                            <h3 className="text-xl font-bold text-gray-800 mb-3">
                                Commande #{commande.id}
                            </h3>

                            <div className="space-y-2 mb-4">
                                <div className="flex items-center text-gray-600">
                                    <User className="w-4 h-4 mr-2" />
                                    <span className="text-sm">{commande.client}</span>
                                </div>
                                <div className="flex items-center text-gray-600">
                                    <Calendar className="w-4 h-4 mr-2" />
                                    <span className="text-sm">{commande.date} - {commande.duree}</span>
                                </div>
                                <div className="flex items-center text-gray-600">
                                    <DollarSign className="w-4 h-4 mr-2" />
                                    <span className="text-sm font-semibold text-orange-600">{commande.total}</span>
                                </div>
                            </div>

                            <div className="text-sm text-gray-500 mb-4">
                                <p><strong>Quad:</strong> {commande.quad}</p>
                                <p><strong>Tél:</strong> {commande.phone}</p>
                            </div>

                            <button className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-2 rounded-lg font-bold hover:shadow-lg transition">
                                Voir détails
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}