import Link from "next/link";
import { MapPin, Building2, Users, ArrowRight } from "lucide-react";

interface EntrepriseCardProps {
    id?: number;
    name: string;
    sector: string;
    location: string;
    employees?: number;
}

export default function EntrepriseCard({ id, name, sector, location, employees }: EntrepriseCardProps) {
    return (
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow aspect-square">
            {/* Header avec icône */}
            <div className="p-6 pb-4">
                <div className="flex items-center justify-center mb-4">
                    <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
                        <Building2 className="w-8 h-8 text-orange-600" />
                    </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 text-center mb-2">{name}</h3>
                <p className="text-gray-600 text-center text-sm">{sector}</p>
            </div>

            {/* Contenu */}
            <div className="px-6 pb-4">
                <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-center gap-2 text-gray-600">
                        <MapPin className="w-4 h-4 text-orange-500" />
                        <span className="text-sm">{location}</span>
                    </div>
                    {employees && (
                        <div className="flex items-center justify-center gap-2 text-gray-600">
                            <Users className="w-4 h-4 text-orange-500" />
                            <span className="text-sm">{employees} employés</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Bouton d'action */}
            <div className="p-6 pt-0">
                <Link href={`/entreprise/${id}`}>
                    <button className="w-full border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-6 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2">
                        Voir les quads
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </Link>
            </div>
        </div>
    );
}