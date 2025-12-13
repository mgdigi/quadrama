"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Building } from 'lucide-react';
import Navbar from "@/components/Navbar";
import Breadcrumb from "@/components/Breadcrumb";

export default function LoginPage() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        phone: ''
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // TODO: Implement login logic
        console.log('Login attempt:', formData);
        // Temporary: redirect to owner messages
        router.push('/owner/messages');
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <div className="pt-24 pb-12 px-4">
                <div className="max-w-md mx-auto">
                    <Breadcrumb items={[
                        { label: 'Accueil', href: '/' },
                        { label: 'Connexion' }
                    ]} />

                    {/* Login Card */}
                    <div className="bg-white rounded-2xl shadow-lg p-8">
                        {/* Header */}
                        <div className="text-center mb-8">
                            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Building className="w-8 h-8 text-orange-600" />
                            </div>
                            <h1 className="text-2xl font-bold text-gray-900 mb-2">
                                Connexion Entreprise
                            </h1>
                            <p className="text-gray-600">
                                Accédez à votre espace administrateur
                            </p>
                        </div>

                        {/* Login Form */}
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Email *
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 placeholder-black text-lg"
                                    placeholder="votre@email.com"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Numéro de téléphone *
                                </label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 placeholder-black text-lg"
                                    placeholder="+221 XX XXX XX XX"
                                />
                            </div>

                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                <label className="flex items-center">
                                    <input
                                        type="checkbox"
                                        className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                                    />
                                    <span className="ml-2 text-sm text-gray-600">
                                        Se souvenir de moi
                                    </span>
                                </label>
                                <Link
                                    href="/forgot-password"
                                    className="text-sm text-orange-600 hover:text-orange-700 text-left sm:text-right"
                                >
                                    Mot de passe oublié ?
                                </Link>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-4 rounded-lg transition-colors text-lg"
                            >
                                Se connecter
                            </button>
                        </form>

                        {/* Divider */}
                        <div className="mt-8 mb-6">
                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-gray-300"></div>
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-2 bg-white text-gray-500">ou</span>
                                </div>
                            </div>
                        </div>

                        {/* Register Link */}
                        <div className="text-center">
                            <p className="text-gray-600 mb-4">
                                Pas encore inscrit ?
                            </p>
                            <Link
                                href="/adhesion"
                                className="block w-full bg-white border-2 border-orange-600 text-orange-600 hover:bg-orange-50 font-bold py-3 px-4 rounded-lg transition-colors text-lg text-center"
                            >
                                Faire une demande d'adhésion
                            </Link>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="text-center mt-8">
                        <p className="text-sm text-gray-500">
                            En vous connectant, vous acceptez nos{' '}
                            <Link href="/terms" className="text-orange-600 hover:text-orange-700">
                                conditions d'utilisation
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}