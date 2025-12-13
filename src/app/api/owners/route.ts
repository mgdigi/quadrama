import { NextRequest, NextResponse } from 'next/server';
import { UserModel } from '../../../models/userModel';
import { QuadModel } from '../../../models/quadModel';

// GET - Récupérer tous les propriétaires actifs
export async function GET(req: NextRequest) {
  try {
    // Pour l'instant, pas d'authentification requise pour voir les propriétaires
    const owners = await UserModel.getAllUsers();

    // Filtrer seulement les propriétaires actifs
    const activeOwners = owners.filter(user => user.role === 'OWNER' && user.status === 'ACTIVE');

    // Récupérer le nombre de quads pour chaque propriétaire
    const formattedOwners = await Promise.all(activeOwners.map(async (owner) => {
      const quads = await QuadModel.getByOwnerId(owner.id);
      return {
        id: owner.id,
        name: owner.name,
        location: 'Dakar, Sénégal', // Valeur par défaut, peut être étendue
        quads: quads.length, // Nombre de quads
        sector: 'Location de quads'
      };
    }));

    return NextResponse.json({
      success: true,
      data: formattedOwners,
      count: formattedOwners.length
    });

  } catch (error: any) {
    console.error('Erreur lors de la récupération des propriétaires:', error);

    return NextResponse.json({
      success: false,
      error: error.message || 'Erreur lors de la récupération des propriétaires'
    }, { status: 500 });
  }
}