// middlewares/validation.ts
import { ZodSchema } from 'zod';
import { NextRequest, NextResponse } from 'next/server';

export const validate = (schema: ZodSchema) => {
  return async (req: NextRequest) => {
    try {
      let data: any = {};

      // Valider le body JSON si présent
      if (req.method !== 'GET' && req.method !== 'DELETE') {
        try {
          const body = await req.json();
          data = body;
        } catch (e) {
          // Si pas de body JSON valide, continuer avec un objet vide
          data = {};
        }
      }

      // Valider les paramètres de query
      const url = new URL(req.url);
      const params = Object.fromEntries(url.searchParams.entries());
      
      const validatedData = schema.parse({
        body: data,
        query: params
      });

      return { data: validatedData, isValid: true };
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return NextResponse.json(
          {
            error: 'Données invalides',
            details: error.errors.map((err: any) => ({
              field: err.path.join('.'),
              message: err.message
            }))
          },
          { status: 400 }
        );
      }

      return NextResponse.json(
        { error: 'Erreur de validation' },
        { status: 500 }
      );
    }
  };
};

// Middleware pour nettoyer les données d'entrée
export const sanitize = (req: NextRequest) => {
  const url = new URL(req.url);
  const params = new URLSearchParams(url.search);
  
  // Nettoyer les paramètres de query
  for (const [key, value] of params.entries()) {
    const cleanValue = value
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '') // Supprimer les scripts
      .replace(/<[^>]*>/g, '') // Supprimer les balises HTML
      .trim();
    params.set(key, cleanValue);
  }
  
  return params;
};