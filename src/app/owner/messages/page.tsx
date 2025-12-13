"use client";

import Navbar from "@/components/Navbar";
import { LogIn } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Breadcrumb from "@/components/Breadcrumb";

export default function OwnerMessagesPage() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Temporary: Always authenticated for demo
        setIsAuthenticated(true);
        setIsLoading(false);
    }, []);
    // Mock data for messages
    const messages = [
        { id: 1, sender: 'Client A', message: 'Bonjour, je voudrais réserver un quad.', time: '10:30', isOwner: false },
        { id: 2, sender: 'Vous', message: 'Bien sûr, quel modèle vous intéresse ?', time: '10:32', isOwner: true },
        { id: 3, sender: 'Client A', message: 'Le Quad Sport 500cc.', time: '10:35', isOwner: false },
        { id: 4, sender: 'Vous', message: 'Parfait, disponible demain.', time: '10:36', isOwner: true },
    ];

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50">
                <Navbar />
                <div className="pt-20 pb-12 px-4 max-w-7xl mx-auto">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
                        <p className="text-gray-600 mt-4">Chargement...</p>
                    </div>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-gray-50">
                <Navbar />

                <div className="pt-20 pb-12 px-4 max-w-7xl mx-auto">
                    <Breadcrumb items={[
                        { label: 'Accueil', href: '/' },
                        { label: 'Messages' }
                    ]} />
                    <div className="text-center">
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">Connexion requise</h1>
                        <p className="text-gray-600 text-lg mb-8">Vous devez être connecté pour accéder à la messagerie.</p>
                    </div>
                </div>

                <div className="max-w-md mx-auto px-8">
                    <div className="bg-white rounded-2xl shadow-md p-8 text-center">
                        <LogIn className="w-16 h-16 text-orange-500 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Connexion requise</h2>
                        <p className="text-gray-600 mb-6">
                            Vous devez être connecté pour accéder à la messagerie.
                        </p>
                        <Link
                            href="/login"
                            className="inline-block bg-gradient-to-r from-orange-500 to-yellow-400 hover:from-orange-600 hover:to-yellow-500 text-white font-bold py-3 px-6 rounded-lg transition-colors"
                        >
                            Se connecter
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <div className="pt-20 pb-12 px-4 max-w-7xl mx-auto">
                <Breadcrumb items={[
                    { label: 'Accueil', href: '/' },
                    { label: 'Messages' }
                ]} />
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Messages</h1>
                    <p className="text-gray-600 text-lg">Zone de messages entre clients et entreprise</p>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-8">
                <div className="bg-white rounded-2xl shadow-md p-6">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">Conversation avec Client A</h2>
                    <div className="space-y-4">
                        {messages.map((msg) => (
                            <div key={msg.id} className={`flex ${msg.isOwner ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${msg.isOwner ? 'bg-gradient-to-r from-orange-500 to-yellow-400 text-white' : 'bg-gray-200 text-gray-900'}`}>
                                    <p className="text-sm">{msg.message}</p>
                                    <p className="text-xs mt-1 opacity-75">{msg.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 flex">
                        <input
                            type="text"
                            placeholder="Tapez votre message..."
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                        />
                        <button className="px-6 py-2 bg-gradient-to-r from-orange-500 to-yellow-400 text-white rounded-r-lg hover:from-orange-600 hover:to-yellow-500">
                            Envoyer
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}