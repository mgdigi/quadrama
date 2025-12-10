// app/api/auth/register/client/route.ts
import { NextRequest, NextResponse } from 'next/server';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import { prisma } from  '@/src/lib/prisma';
import { z } from 'zod';
import { registerClientSchema } from '@/src/schemas/auth';
import { UserModel } from '@/src/models/userModel';


export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    const validatedData = registerClientSchema.parse(body);
    
    const existingUser = await UserModel.findByEmail(validatedData.email);

    if (existingUser) {
      return NextResponse.json({
        success: false,
        error: 'Cet email est déjà utilisé'
      }, { status: 400 });
    }

  
    const hashedPassword = await bcrypt.hash(validatedData.password, 12);

    
    const user = await UserModel.createClient(
  {
    ...validatedData,
     password: hashedPassword

  }    
    );

  
    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'default-secret',
      { expiresIn: '1d' }
    );

    return NextResponse.json({
      success: true,
      message: 'Inscription client réussie',
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          status: user.status,
          isVerified: user.isVerified,
          createdAt: user.createdAt
        },
        token
      }
    }, { status: 201 });
    
  } catch (error: any) {
    console.error('Erreur inscription client:', error);
    
    if (error.name === 'ZodError') {
      return NextResponse.json({
        success: false,
        error: 'Données invalides',
        details: error.errors
      }, { status: 400 });
    }
    
    return NextResponse.json({
      success: false,
      error: error.message || 'Erreur lors de l\'inscription'
    }, { status: 500 });
  }
}