"use client";
import React, { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Menu, X, Phone, ChevronDown, ChevronUp, Star, MapPin } from 'lucide-react';


export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const router = useRouter();
    const pathname = usePathname();

    const isAdminPage = pathname.includes('/admin') || pathname.includes('/superadmin');

    const handleNavigation = (section: string) => {
        if (section.startsWith('/')) {
            router.push(section);
        } else {
            router.push(`/${section}`);
        }
    };

    return (
        <nav className="bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg fixed w-full z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <button onClick={() => handleNavigation('#accueil')} className="flex items-center space-x-2 hover:opacity-80 transition">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                            <span className="text-orange-600 font-bold text-xl">A</span>
                        </div>
                        <span className="text-2xl font-bold">AmQuad</span>
                    </button>

                    {/* Desktop Menu - Only show on non-admin pages */}
                    {!isAdminPage && (
                        <div className="hidden md:flex items-center space-x-8">
                            <button onClick={() => handleNavigation('#accueil')} className="hover:text-orange-200 transition font-medium">Accueil</button>
                            <button onClick={() => handleNavigation('#forfaits')} className="hover:text-orange-200 transition font-medium">Forfaits</button>
                            <button onClick={() => handleNavigation('#galerie')} className="hover:text-orange-200 transition font-medium">Galerie</button>
                            <button onClick={() => handleNavigation('#reserver')} className="hover:text-orange-200 transition font-medium">Réserver</button>
                            <button onClick={() => handleNavigation('#contact')} className="hover:text-orange-200 transition font-medium">Contact</button>
                            <a href="tel:+221773546426" className="flex items-center hover:text-orange-200 transition">
                                <Phone className="w-4 h-4 mr-2" />
                                +221 77 354 64 26
                            </a>
                            <button
                                onClick={() => handleNavigation('/adhesion')}
                                className="bg-white text-orange-600 px-6 py-2 rounded-full font-bold hover:bg-orange-100 transition transform hover:scale-105 mr-4"
                            >
                                DEMANDE D'ADHÉSION
                            </button>
                            <button onClick={() => handleNavigation('/login')} className="bg-white text-orange-600 px-6 py-2 rounded-full font-bold hover:bg-orange-100 transition transform hover:scale-105">
                                SE CONNECTER
                            </button>
                        </div>
                    )}

                    {/* Phone number for admin pages */}
                    {isAdminPage && (
                        <div className="hidden md:flex items-center">
                            <a href="tel:+221773546426" className="flex items-center hover:text-orange-200 transition">
                                <Phone className="w-4 h-4 mr-2" />
                                +221 77 354 64 26
                            </a>
                        </div>
                    )}

                    {/* Mobile menu button - Only show on non-admin pages */}
                    {!isAdminPage && (
                        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    )}

                    {/* Phone number for mobile admin pages */}
                    {isAdminPage && (
                        <div className="md:hidden">
                            <a href="tel:+221773546426" className="flex items-center hover:text-orange-200 transition">
                                <Phone className="w-4 h-4 mr-2" />
                                +221 77 354 64 26
                            </a>
                        </div>
                    )}
                </div>

                {/* Mobile Menu - Only show on non-admin pages */}
                {isOpen && !isAdminPage && (
                    <div className="md:hidden bg-gradient-to-r from-orange-600 to-red-600 border-t border-orange-500">
                        <div className="px-4 py-4 flex flex-col space-y-3">
                            <button onClick={() => { setIsOpen(false); handleNavigation('#accueil'); }} className="hover:text-orange-200 transition text-left py-2">Accueil</button>
                            <button onClick={() => { setIsOpen(false); handleNavigation('#forfaits'); }} className="hover:text-orange-200 transition text-left py-2">Forfaits</button>
                            <button onClick={() => { setIsOpen(false); handleNavigation('#galerie'); }} className="hover:text-orange-200 transition text-left py-2">Galerie</button>
                            <button onClick={() => { setIsOpen(false); handleNavigation('#reserver'); }} className="hover:text-orange-200 transition text-left py-2">Réserver</button>
                            <button onClick={() => { setIsOpen(false); handleNavigation('#contact'); }} className="hover:text-orange-200 transition text-left py-2">Contact</button>
                            <a href="tel:+221773546426" onClick={() => setIsOpen(false)} className="flex items-center hover:text-orange-200 transition py-2">
                                <Phone className="w-4 h-4 mr-2" />
                                +221 77 354 64 26
                            </a>
                            <button
                                onClick={() => { setIsOpen(false); handleNavigation('/adhesion'); }}
                                className="bg-white text-orange-600 px-6 py-2 rounded-full font-bold w-full mb-3 hover:bg-orange-50 transition"
                            >
                                DEMANDE D'ADHÉSION
                            </button>
                            <button onClick={() => { setIsOpen(false); handleNavigation('/login'); }} className="bg-white text-orange-600 px-6 py-2 rounded-full font-bold w-full hover:bg-orange-50 transition">
                                SE CONNECTER
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};
