// app/api/quads/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { QuadService } from '../../../services/quadService';

// GET - Récupérer tous les quads disponibles avec filtres
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    
    const filters = {
      location: searchParams.get('location') || undefined,
      minPrice: searchParams.get('minPrice') ? parseFloat(searchParams.get('minPrice')!) : undefined,
      maxPrice: searchParams.get('maxPrice') ? parseFloat(searchParams.get('maxPrice')!) : undefined,
      brand: searchParams.get('brand') || undefined,
      power: searchParams.get('power') ? parseInt(searchParams.get('power')!) : undefined
    };

    const quads = await QuadService.getAvailableQuads(filters);
    
    return NextResponse.json({
      success: true,
      data: quads,
      count: quads.length
    });
    
  } catch (error: any) {
    console.error('Erreur lors de la récupération des quads:', error);
    
    return NextResponse.json({
      success: false,
      error: error.message || 'Erreur lors de la récupération des quads'
    }, { status: 500 });
  }
}