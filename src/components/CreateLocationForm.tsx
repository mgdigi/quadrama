"use client";
import React, { useState } from 'react';
import { Upload, X, Plus } from 'lucide-react';

// Types
type QuadStatus = 'ACTIVE' | 'INACTIVE' | 'PENDING_VALIDATION' | 'REJECTED';

interface QuadFormData {
    title: string;
    description: string;
    brand: string;
    model: string;
    year: number;
    engine: string;
    power: number;
    duration: string;
    price: number;
    location: string;
    address: string;
    features: string[];
    status: QuadStatus;
    isAvailable: boolean;
}

// Composant FormField
const FormField = ({
    label,
    type = 'text',
    value,
    onChange,
    placeholder,
    required = false,
    className = ''
}: {
    label: string;
    type?: string;
    value?: string | number;
    onChange?: (value: string) => void;
    placeholder?: string;
    required?: boolean;
    className?: string;
}) => {
    return (
        <div className={className}>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            {type === 'textarea' ? (
                <textarea
                    value={value}
                    onChange={(e) => onChange?.(e.target.value)}
                    placeholder={placeholder}
                    required={required}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900"
                />
            ) : (
                <input
                    type={type}
                    value={value}
                    onChange={(e) => onChange?.(e.target.value)}
                    placeholder={placeholder}
                    required={required}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900"
                />
            )}
        </div>
    );
};

// Composant principal CreateQuadForm
export default function CreateQuadForm() {
    const [formData, setFormData] = useState<QuadFormData>({
        title: '',
        description: '',
        brand: '',
        model: '',
        year: new Date().getFullYear(),
        engine: '',
        power: 0,
        duration: '',
        price: 0,
        location: '',
        address: '',
        features: [],
        status: 'PENDING_VALIDATION',
        isAvailable: true
    });

    const [images, setImages] = useState<File[]>([]);
    const [imagePreviews, setImagePreviews] = useState<string[]>([]);
    const [newFeature, setNewFeature] = useState('');

    const handleChange = (field: keyof QuadFormData) => (value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        if (files.length + images.length > 4) {
            alert('Vous pouvez télécharger maximum 4 images');
            return;
        }

        setImages(prev => [...prev, ...files]);

        files.forEach(file => {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreviews(prev => [...prev, reader.result as string]);
            };
            reader.readAsDataURL(file);
        });
    };

    const removeImage = (index: number) => {
        setImages(prev => prev.filter((_, i) => i !== index));
        setImagePreviews(prev => prev.filter((_, i) => i !== index));
    };

    const addFeature = () => {
        if (newFeature.trim() && !formData.features.includes(newFeature.trim())) {
            setFormData(prev => ({
                ...prev,
                features: [...prev.features, newFeature.trim()]
            }));
            setNewFeature('');
        }
    };

    const removeFeature = (feature: string) => {
        setFormData(prev => ({
            ...prev,
            features: prev.features.filter(f => f !== feature)
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', formData, images);
        // TODO: Implement form submission with images
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-50 to-purple-50 py-12 px-4">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-3xl shadow-xl p-8">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold text-gray-900 mb-2">Créer une annonce de Quad</h1>
                        <p className="text-gray-600">Remplissez les informations pour mettre votre quad en location</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Informations générales */}
                        <div className="space-y-6">
                            <h2 className="text-2xl font-bold text-gray-900 border-b border-gray-200 pb-3">
                                Informations générales
                            </h2>

                            <FormField
                                label="Titre de l'annonce"
                                type="text"
                                value={formData.title}
                                onChange={handleChange('title')}
                                placeholder="Ex: Yamaha Raptor 700R - Excellent état"
                                required
                            />

                            <FormField
                                label="Description"
                                type="textarea"
                                value={formData.description}
                                onChange={handleChange('description')}
                                placeholder="Décrivez votre quad en détail..."
                                required
                            />
                        </div>

                        {/* Spécifications techniques */}
                        <div className="space-y-6">
                            <h2 className="text-2xl font-bold text-gray-900 border-b border-gray-200 pb-3">
                                Spécifications techniques
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <FormField
                                    label="Marque"
                                    type="text"
                                    value={formData.brand}
                                    onChange={handleChange('brand')}
                                    placeholder="Ex: Yamaha, Honda, Can-Am"
                                    required
                                />

                                <FormField
                                    label="Modèle"
                                    type="text"
                                    value={formData.model}
                                    onChange={handleChange('model')}
                                    placeholder="Ex: Raptor 700R"
                                    required
                                />

                                <FormField
                                    label="Année"
                                    type="number"
                                    value={formData.year}
                                    onChange={handleChange('year')}
                                    placeholder="2024"
                                    required
                                />

                                <FormField
                                    label="Cylindrée"
                                    type="text"
                                    value={formData.engine}
                                    onChange={handleChange('engine')}
                                    placeholder="Ex: 450cc"
                                    required
                                />

                                <FormField
                                    label="Puissance (CV)"
                                    type="number"
                                    value={formData.power}
                                    onChange={handleChange('power')}
                                    placeholder="50"
                                    required
                                />
                            </div>
                        </div>

                        {/* Prix et disponibilité */}
                        <div className="space-y-6">
                            <h2 className="text-2xl font-bold text-gray-900 border-b border-gray-200 pb-3">
                                Prix et disponibilité
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <FormField
                                    label="Durée"
                                    type="text"
                                    value={formData.duration}
                                    onChange={handleChange('duration')}
                                    placeholder="Ex: 1 jour, 2 heures"
                                    required
                                />

                                <FormField
                                    label="Prix (€)"
                                    type="number"
                                    value={formData.price}
                                    onChange={handleChange('price')}
                                    placeholder="100"
                                    required
                                />
                            </div>

                            <div className="flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl p-4">
                                <input
                                    type="checkbox"
                                    id="isAvailable"
                                    checked={formData.isAvailable}
                                    onChange={(e) => setFormData(prev => ({ ...prev, isAvailable: e.target.checked }))}
                                    className="w-5 h-5 text-green-600 rounded focus:ring-2 focus:ring-green-500"
                                />
                                <label htmlFor="isAvailable" className="text-sm font-semibold text-gray-900">
                                    Disponible à la location immédiatement
                                </label>
                            </div>
                        </div>

                        {/* Localisation */}
                        <div className="space-y-6">
                            <h2 className="text-2xl font-bold text-gray-900 border-b border-gray-200 pb-3">
                                Localisation
                            </h2>

                            <FormField
                                label="Ville/Zone"
                                type="text"
                                value={formData.location}
                                onChange={handleChange('location')}
                                placeholder="Ex: Lac Rose"
                                required
                            />

                            <FormField
                                label="Adresse complète"
                                type="text"
                                value={formData.address}
                                onChange={handleChange('address')}
                                placeholder="Ex: Route de Lac Rose, Dakar"
                            />

                        </div>

                        {/* Équipements */}
                        <div className="space-y-6">
                            <h2 className="text-2xl font-bold text-gray-900 border-b border-gray-200 pb-3">
                                Équipements et caractéristiques
                            </h2>

                            <div className="flex gap-3">
                                <input
                                    type="text"
                                    value={newFeature}
                                    onChange={(e) => setNewFeature(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addFeature())}
                                    placeholder="Ex: GPS, Casque inclus, Transmission automatique..."
                                    className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                                />
                                <button
                                    type="button"
                                    onClick={addFeature}
                                    className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors flex items-center gap-2"
                                >
                                    <Plus className="w-5 h-5" />
                                    Ajouter
                                </button>
                            </div>

                            {formData.features.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {formData.features.map((feature, index) => (
                                        <span
                                            key={index}
                                            className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2"
                                        >
                                            {feature}
                                            <button
                                                type="button"
                                                onClick={() => removeFeature(feature)}
                                                className="hover:bg-purple-200 rounded-full p-0.5 transition-colors"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Upload Images */}
                        <div className="space-y-6">
                            <h2 className="text-2xl font-bold text-gray-900 border-b border-gray-200 pb-3">
                                Photos du quad <span className="text-red-500">*</span>
                            </h2>
                            <p className="text-sm text-gray-600">Téléchargez 4 photos de votre quad (différents angles)</p>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {imagePreviews.map((preview, index) => (
                                    <div key={index} className="relative aspect-square rounded-xl overflow-hidden border-2 border-gray-200">
                                        <img src={preview} alt={`Preview ${index + 1}`} className="w-full h-full object-cover" />
                                        <button
                                            type="button"
                                            onClick={() => removeImage(index)}
                                            className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1.5 transition-colors"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}

                                {images.length < 4 && (
                                    <label className="aspect-square border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-purple-500 hover:bg-purple-50 transition-colors">
                                        <Upload className="w-8 h-8 text-gray-400 mb-2" />
                                        <span className="text-sm text-gray-600 font-medium">Ajouter photo</span>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageUpload}
                                            className="hidden"
                                            multiple
                                        />
                                    </label>
                                )}
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-6">
                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-orange-500 to-yellow-400 hover:from-orange-600 hover:to-yellow-500 text-white py-4 px-8 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
                            >
                                Créer l'annonce
                            </button>
                            <p className="text-sm text-gray-500 text-center mt-4">
                                Votre annonce sera soumise à validation avant d'être publiée
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}