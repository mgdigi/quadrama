// middlewares/auth.ts
import { NextRequest, NextResponse } from 'next/server';
import * as jwt from 'jsonwebtoken';
import { UserModel } from '../models/userModel';

interface JWTPayload {
  userId: string;
  email: string;
  role: string;
}

export const authenticate = async (req: NextRequest) => {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return { error: 'Token manquant', status: 401 };
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'default-secret') as JWTPayload;
    
    const user = await UserModel.findById(decoded.userId);

    if (!user) {
      return { error: 'Utilisateur non trouvé', status: 401 };
    }

    if (user.status !== 'ACTIVE') {
      return { error: 'Compte suspendu', status: 403 };
    }

    return { user, token: decoded };
  } catch (error) {
    console.error('Erreur d\'authentification:', error);
    return { error: 'Token invalide', status: 401 };
  }
};

export const authorize = (...roles: string[]) => {
  return (req: NextRequest, user: any) => {
    if (!user || !roles.includes(user.role)) {
      return { error: 'Accès non autorisé', status: 403 };
    }
    return { success: true };
  };
};

export const requireAuth = (roles?: string[]) => {
  return async (req: NextRequest) => {
    const authResult = await authenticate(req);
    
    if (authResult.error) {
      return NextResponse.json(
        { error: authResult.error },
        { status: authResult.status }
      );
    }

    const { user } = authResult;
    
    if (!user) {
      return NextResponse.json(
        { error: 'Utilisateur non trouvé' },
        { status: 401 }
      );
    }

    // Vérification du rôle si spécifié
    if (roles && !roles.includes(user.role)) {
      return NextResponse.json(
        { error: 'Accès non autorisé' },
        { status: 403 }
      );
    }

    return { user };
  };
};