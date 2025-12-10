// controllers/authController.ts
import { NextRequest, NextResponse } from 'next/server';
import { AuthService } from '../services/auth';
import { registerClientSchema, registerOwnerSchema, loginSchema } from '../schemas/auth';

// Contrôleur pour l'inscription client
export async function registerClient(req: NextRequest) {
  try {
    const body = await req.json();
    const validatedData = registerClientSchema.parse(body);
    const result = await AuthService.registerClient(validatedData);
    
    return NextResponse.json({
      success: true,
      message: 'Inscription réussie',
      data: result
    }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      error: error.message || 'Erreur lors de l\'inscription'
    }, { status: 400 });
  }
}

// Contrôleur pour l'inscription propriétaire
export async function registerOwner(req: NextRequest) {
  try {
    const body = await req.json();
    const validatedData = registerOwnerSchema.parse(body);
    const result = await AuthService.registerOwner(validatedData);
    
    return NextResponse.json({
      success: true,
      message: 'Inscription propriétaire réussie',
      data: result
    }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      error: error.message || 'Erreur lors de l\'inscription propriétaire'
    }, { status: 400 });
  }
}

// Contrôleur pour la connexion
export async function login(req: NextRequest) {
  try {
    const body = await req.json();
    const validatedData = loginSchema.parse(body);
    const result = await AuthService.login(validatedData);
    
    return NextResponse.json({
      success: true,
      message: 'Connexion réussie',
      data: result
    });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      error: error.message || 'Erreur lors de la connexion'
    }, { status: 401 });
  }
}

// Contrôleur pour la connexion admin
export async function adminLogin(req: NextRequest) {
  try {
    const body = await req.json();
    const validatedData = loginSchema.parse(body);
    const result = await AuthService.adminLogin(validatedData);
    
    return NextResponse.json({
      success: true,
      message: 'Connexion admin réussie',
      data: result
    });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      error: error.message || 'Erreur lors de la connexion admin'
    }, { status: 401 });
  }
}

// Contrôleur pour récupérer le profil utilisateur
export async function getProfile(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('userId');
    
    if (!userId) {
      return NextResponse.json({
        success: false,
        error: 'ID utilisateur manquant'
      }, { status: 400 });
    }

    const user = await AuthService.getUserProfile(userId);
    
    return NextResponse.json({
      success: true,
      data: user
    });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      error: error.message || 'Erreur lors de la récupération du profil'
    }, { status: 404 });
  }
}

// Contrôleur pour mettre à jour le profil
export async function updateProfile(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('userId');
    
    if (!userId) {
      return NextResponse.json({
        success: false,
        error: 'ID utilisateur manquant'
      }, { status: 400 });
    }

    const body = await req.json();
    const user = await AuthService.updateProfile(userId, body);
    
    return NextResponse.json({
      success: true,
      message: 'Profil mis à jour avec succès',
      data: user
    });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      error: error.message || 'Erreur lors de la mise à jour du profil'
    }, { status: 400 });
  }
}