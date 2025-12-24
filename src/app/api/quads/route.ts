// app/api/quads/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { QuadService } from '../../../services/quadService';
import { quadSchema } from '../../../schemas/quad';

// GET - Récupérer tous les quads (disponibles ou tous)
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    
  
    const allQuads = searchParams.get('all') === 'true';
    
    if (allQuads) {
      const quads = await QuadService.getAllQuads();
      return NextResponse.json({
        success: true,
        data: quads,
        count: quads.length
      });
    }
    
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


export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
  
    const validatedData = quadSchema.parse(body);
    
   
    const ownerId = body.ownerId; 
    
    if (!ownerId) {
      return NextResponse.json({
        success: false,
        error: 'ID du propriétaire requis'
      }, { status: 400 });
    }
    
    const quad = await QuadService.createQuad(ownerId, validatedData);
    
    return NextResponse.json({
      success: true,
      data: quad,
      message: 'Quad créé avec succès'
    }, { status: 201 });
    
  } catch (error: any) {
    console.error('Erreur lors de la création du quad:', error);
    
    if (error.name === 'ZodError') {
      return NextResponse.json({
        success: false,
        error: 'Données invalides',
        details: error.errors
      }, { status: 400 });
    }
    
    return NextResponse.json({
      success: false,
      error: error.message || 'Erreur lors de la création du quad'
    }, { status: 500 });
  }
}