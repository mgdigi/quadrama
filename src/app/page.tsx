"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import QuadCard from "@/components/QuadCard";
import EntrepriseCard from "@/components/EntrepriseCard";
import MediaGallery from "@/components/MediaGallery";
import LocationCard from "@/components/localite";
import FilterBar from "@/components/filtre";
import { useQuadsContext } from "@/context";

export default function QuadRentalApp() {
  const { quads, isLoading, error, fetchQuads } = useQuadsContext();
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [filteredQuads, setFilteredQuads] = useState<any[]>([]);
  const [admins, setAdmins] = useState<any[]>([]);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const playVideo = async () => {
      if (videoRef.current) {
        try {
          await videoRef.current.play();
        } catch (error) {
          console.log('Video autoplay failed');
        }
      }
    };
    const timer = setTimeout(playVideo, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Charger les propriétaires
  useEffect(() => {
    const fetchOwners = async () => {
      try {
        const response = await fetch('/api/owners');
        const data = await response.json();
        if (data.success) {
          setAdmins(data.data);
        }
      } catch (err) {
        console.error('Erreur chargement propriétaires:', err);
      }
    };
    fetchOwners();
  }, []);

  // Transformer les quads pour le format QuadCard
  const premiumQuads = quads.map((quad: any) => ({
    id: quad.id,
    name: quad.title,
    type: quad.brand,
    location: quad.location,
    price: quad.pricePerDay,
    engine: quad.engine,
    transmission: "Manual",
    year: quad.year?.toString(),
    image: quad.images?.[0],
    rating: 4.5,
    reviews: 10
  }));

  // Mettre à jour les quads filtrés
  useEffect(() => {
    setFilteredQuads(premiumQuads);
  }, [quads]);

  const locations = Array.from(new Set(premiumQuads.map(q => q.location))).map(location => {
    const quadsInLocation = premiumQuads.filter(q => q.location === location);
    return {
      name: location,
      image: 'https://images.unsplash.com/photo-1558980663-3685c1d673c4?w=800&h=600&fit=crop',
      quadsCount: quadsInLocation.length,
      priceFrom: Math.min(...quadsInLocation.map(q => q.price)),
      rating: 4.5,
      description: `Découvrez les meilleurs quads à ${location}.`
    };
  });

  const displayedQuads = selectedLocation ? filteredQuads.filter(q => q.location === selectedLocation) : filteredQuads;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Video Section */}
      <div id="accueil" className="pt-20">
        <div className="relative h-[70vh] overflow-hidden">
          <video
            ref={videoRef}
            loop
            muted
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover"
            onError={(e) => {
              console.error('Video failed to load:', e);
              // Fallback to gradient background
              e.currentTarget.style.display = 'none';
              e.currentTarget.parentElement!.style.background = 'linear-gradient(to-br, #374151, #1f2937)';
            }}
            onLoadStart={() => console.log('Video load started')}
            onCanPlay={() => console.log('Video can play')}
            onPlay={() => console.log('Video started playing')}
            onPause={() => console.log('Video paused')}
            onLoadedData={() => console.log('Video data loaded')}
          >
            <source src="/video/moi.mp4" type="video/mp4" />
            Votre navigateur ne supporte pas la vidéo.
          </video>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white z-10 px-4">
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 animate-pulse"> QUAD ADVENTURE</h1>
              <p className="text-lg sm:text-xl md:text-2xl mb-8">Vivez l'expérience ultime au Sénégal</p>
              <button className="bg-orange-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-bold hover:bg-orange-700 transform hover:scale-110 transition shadow-2xl">
                DÉCOUVRIR NOS QUADS
              </button>
            </div>
          </div>
          <div className="absolute inset-0 bg-black opacity-40"></div>
        </div>
      </div>

      {/* Filter Section */}
      <section className="py-8 px-4 max-w-7xl mx-auto">
        <FilterBar
          quads={premiumQuads}
          onFilteredQuadsChange={setFilteredQuads}
        />
      </section>

      {/* Premium Quads Section */}
      <section id="forfaits" className="py-12 sm:py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-4">Quads Premium</h2>
          <p className="text-gray-600 text-base sm:text-lg">Les meilleurs quads pour une expérience inoubliable</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedQuads.map((quad, index) => (
            <QuadCard key={index} quad={quad} id={quad.id} />
          ))}
        </div>
      </section>

      {/* Locations Section */}
      <section className="py-12 sm:py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-4">Explorer par Localité</h2>
          <p className="text-gray-600 text-base sm:text-lg">Découvrez les quads disponibles dans différentes régions du Sénégal</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {locations.map((location, index) => (
            <LocationCard key={index} location={location} />
          ))}
        </div>
        {selectedLocation && (
          <div className="mt-8 text-center">
            <button
              onClick={() => setSelectedLocation(null)}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
            >
              Afficher tous les quads
            </button>
          </div>
        )}
      </section>

      {/* Admins Section */}
      <section className="py-12 sm:py-16 px-4 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-4">Nos Partenaires</h2>
            <p className="text-gray-600 text-base sm:text-lg">Découvrez les entreprises partenaires et leurs flottes</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {admins.map((admin) => (
              <EntrepriseCard
                key={admin.id}
                id={admin.id}
                name={admin.name}
                sector={admin.sector}
                location={admin.location}
                employees={admin.quads}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galerie" className="py-12 sm:py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-4">Galerie</h2>
          <p className="text-gray-600 text-base sm:text-lg">Nos plus belles aventures en images</p>
        </div>
        <MediaGallery />
      </section>

      {/* Publicité Section */}
      <section id="reserver" className="py-12 sm:py-16 px-4 bg-gradient-to-r from-orange-600 to-red-600">
        <div className="max-w-7xl mx-auto text-center text-white">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">Prêt pour l'aventure ?</h2>
          <p className="text-lg sm:text-xl mb-8">Réservez maintenant et profitez de 20% de réduction sur votre première location !</p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button className="bg-white text-orange-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transform hover:scale-105 transition shadow-xl">
              RÉSERVER MAINTENANT
            </button>
            <a href="tel:+221773546426" className="flex items-center bg-transparent border-2 border-white text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white hover:text-orange-600 transition">
              <Phone className="w-5 h-5 mr-2" />
              +221 77 354 64 26
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">© 2024 QuadXtreme Sénégal. Tous droits réservés.</p>
          <p className="text-gray-500 mt-2">Dakar, Sénégal | +221 77 354 64 26</p>
        </div>
      </footer>
    </div>
  );
}