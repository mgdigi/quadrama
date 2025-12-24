"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { ImageUploader } from "@/components/ui/ImageUploader";
import { useQuads } from "@/hooks";

export default function NewQuadPage() {
    const router = useRouter();
    const { createQuad } = useQuads();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [images, setImages] = useState<string[]>([]);
    const [formData, setFormData] = useState({
        title: "",
        brand: "",
        model: "",
        engine: "",
        power: "",
        pricePerDay: "",
        pricePerHour: "",
        description: "",
        features: "",
        location: "",
        address: "",
        year: new Date().getFullYear().toString(),
        minRental: "1",
        maxRental: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleImagesUploaded = (urls: string[]) => {
        setImages(urls);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (images.length === 0) {
            alert("Veuillez ajouter au moins une image");
            return;
        }

        setIsSubmitting(true);

        try {
            // TODO: Récupérer l'ownerId depuis la session utilisateur
            const ownerId = "temp-owner-id"; // À remplacer par l'ID réel

            await createQuad({
                title: formData.title,
                description: formData.description,
                brand: formData.brand,
                model: formData.model,
                year: parseInt(formData.year),
                engine: formData.engine,
                power: parseInt(formData.power),
                pricePerDay: parseFloat(formData.pricePerDay),
                pricePerHour: formData.pricePerHour ? parseFloat(formData.pricePerHour) : undefined,
                location: formData.location,
                address: formData.address || undefined,
                images: images,
                features: formData.features.split('\n').filter(f => f.trim()),
                minRental: parseInt(formData.minRental) || 1,
                maxRental: formData.maxRental ? parseInt(formData.maxRental) : undefined,
                ownerId: ownerId,
            });

            router.push("/admin/quads");
        } catch (error: any) {
            alert(error.message || "Erreur lors de la création du quad");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <Navbar />
            <div className="container mx-auto px-4 py-8">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                        Nouveau Quad
                    </h1>

                    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 space-y-6">
                        {/* Section Images */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Images du quad *
                            </label>
                            <ImageUploader
                                folder="quads"
                                onUploadComplete={handleImagesUploaded}
                                maxFiles={5}
                                existingImages={images}
                            />
                            <p className="text-sm text-gray-500 mt-1">
                                Ajoutez jusqu'à 5 images. La première sera l'image principale.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Titre du quad *
                                </label>
                                <input
                                    type="text"
                                    id="title"
                                    name="title"
                                    required
                                    value={formData.title}
                                    onChange={handleChange}
                                    placeholder="Ex: Yamaha Raptor 700"
                                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                                />
                            </div>

                            <div>
                                <label htmlFor="brand" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Marque *
                                </label>
                                <input
                                    type="text"
                                    id="brand"
                                    name="brand"
                                    required
                                    value={formData.brand}
                                    onChange={handleChange}
                                    placeholder="Ex: Yamaha"
                                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                                />
                            </div>

                            <div>
                                <label htmlFor="model" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Modèle *
                                </label>
                                <input
                                    type="text"
                                    id="model"
                                    name="model"
                                    required
                                    value={formData.model}
                                    onChange={handleChange}
                                    placeholder="Ex: Raptor 700"
                                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                                />
                            </div>

                            <div>
                                <label htmlFor="year" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Année *
                                </label>
                                <input
                                    type="number"
                                    id="year"
                                    name="year"
                                    required
                                    min="2000"
                                    max={new Date().getFullYear() + 1}
                                    value={formData.year}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                                />
                            </div>

                            <div>
                                <label htmlFor="engine" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Moteur *
                                </label>
                                <input
                                    type="text"
                                    id="engine"
                                    name="engine"
                                    required
                                    placeholder="Ex: 700cc"
                                    value={formData.engine}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                                />
                            </div>

                            <div>
                                <label htmlFor="power" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Puissance (CV) *
                                </label>
                                <input
                                    type="number"
                                    id="power"
                                    name="power"
                                    required
                                    min="1"
                                    placeholder="Ex: 45"
                                    value={formData.power}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                                />
                            </div>

                            <div>
                                <label htmlFor="pricePerDay" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Prix par jour (FCFA) *
                                </label>
                                <input
                                    type="number"
                                    id="pricePerDay"
                                    name="pricePerDay"
                                    required
                                    min="0"
                                    placeholder="Ex: 50000"
                                    value={formData.pricePerDay}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                                />
                            </div>

                            <div>
                                <label htmlFor="pricePerHour" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Prix par heure (FCFA)
                                </label>
                                <input
                                    type="number"
                                    id="pricePerHour"
                                    name="pricePerHour"
                                    min="0"
                                    placeholder="Ex: 10000"
                                    value={formData.pricePerHour}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                                />
                            </div>

                            <div>
                                <label htmlFor="location" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Localisation *
                                </label>
                                <input
                                    type="text"
                                    id="location"
                                    name="location"
                                    required
                                    placeholder="Ex: Dakar"
                                    value={formData.location}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                                />
                            </div>

                            <div>
                                <label htmlFor="address" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Adresse complète
                                </label>
                                <input
                                    type="text"
                                    id="address"
                                    name="address"
                                    placeholder="Ex: Almadies, Dakar"
                                    value={formData.address}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Description *
                            </label>
                            <textarea
                                id="description"
                                name="description"
                                required
                                rows={4}
                                placeholder="Décrivez votre quad..."
                                value={formData.description}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                            />
                        </div>

                        <div>
                            <label htmlFor="features" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Équipements (un par ligne)
                            </label>
                            <textarea
                                id="features"
                                name="features"
                                rows={4}
                                placeholder="Moteur 4 temps refroidi par air&#10;Transmission automatique CVT&#10;Suspension indépendante"
                                value={formData.features}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                            />
                        </div>

                        <div className="flex justify-end space-x-4">
                            <button
                                type="button"
                                onClick={() => router.back()}
                                className="px-4 py-2 text-gray-700 dark:text-gray-300 bg-gray-200 dark:bg-gray-700 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                            >
                                Annuler
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmitting || images.length === 0}
                                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? "Création en cours..." : "Créer le quad"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}