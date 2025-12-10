import { z } from "zod";
import prisma from "../lib/prisma";
import { QuadInput } from "../schemas/quad";

// Types pour les enums de Prisma
export type Role = 'CLIENT' | 'OWNER' | 'ADMIN';
export type QuadStatus = 'ACTIVE' | 'INACTIVE' | 'PENDING_VALIDATION' | 'REJECTED';
export type UserStatus = 'ACTIVE' | 'SUSPENDED' | 'BANNED';

export interface QuadWithOwner {
  id: string;
  ownerId: string;
  title: string;
  description: string;
  brand: string;
  model: string;
  year: number;
  engine: string;
  power: number;
  pricePerDay: number;
  pricePerHour?: number | null;
  location: string;
  address?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  images: string[];
  features: string[];
  status: QuadStatus;
  isAvailable: boolean;
  minRental: number;
  maxRental?: number | null;
  createdAt: Date;
  updatedAt: Date;
  owner: {
    id: string;
    name: string;
    email: string;
  };
}

export class QuadModel {

   static async getById(quadId: string): Promise<QuadWithOwner | null> {
    try{
        const quad = await prisma.quad.findUnique({
            where : {id: quadId},
            include: {
                owner: {
                    select: {
                        id: true,
                        name: true,
                        email: true
                    }
                }
            }
        })
        return quad as QuadWithOwner | null
    } catch (error) {
        console.error('Erreur lors de la récupération du quad:', error);
        throw error;
    }
   }

   static async getAll(): Promise<QuadWithOwner[]> {
     try {
        const quads  = await prisma.quad.findMany({
            include: {
                owner: {
                    select: {
                        id: true,
                        name: true,
                        email: true
                    }
                }
            }
        })
        return quads as QuadWithOwner[]
     } catch (error) {
        console.error('Erreur lors de la récupération des quads:', error);
        throw error;
     }
    }

    static async create(data: QuadInput, ownerId: string): Promise<QuadWithOwner> {
    try {
        const quad = await prisma.quad.create({
            data: {
                ...data,
                ownerId,
                status: 'PENDING_VALIDATION' as QuadStatus,
                isAvailable: true
            },
            include: {
                owner: {
                    select: {
                        id: true,
                        name: true,
                        email: true
                    }
                }
            }
        })
        return quad as QuadWithOwner
    } catch (error) {
        console.error('Erreur lors de la création du quad:', error);
        throw error;
    }
   }

   static async update(quadId: string, data: Partial<QuadInput>): Promise<QuadWithOwner> {
    try {
        const quad = await prisma.quad.update({
            where: { id: quadId },
            data,
            include: {
                owner: {
                    select: {
                        id: true,
                        name: true,
                        email: true
                    }
                }
            }
        })
        return quad as QuadWithOwner
    } catch (error) {
        console.error('Erreur lors de la mise à jour du quad:', error);
        throw error;
    }
   }

   static async delete(quadId: string): Promise<void> {
    try {
        await prisma.quad.delete({
            where: { id: quadId }
        })
    } catch (error) {
        console.error('Erreur lors de la suppression du quad:', error);
        throw error;
    }
   }

   static async getByOwnerId(ownerId: string): Promise<QuadWithOwner[]> {
    try {
        const quads = await prisma.quad.findMany({
            where: { ownerId },
            include: {
                owner: {
                    select: {
                        id: true,
                        name: true,
                        email: true
                    }
                }
            },
            orderBy: {
                createdAt: 'desc'
            }
        })
        return quads as QuadWithOwner[]
    } catch (error) {
        console.error('Erreur lors de la récupération des quads du propriétaire:', error);
        throw error;
    }
   }

   static async getAvailableQuads(filters: {
     location?: string;
     minPrice?: number;
     maxPrice?: number;
     brand?: string;
     power?: number;
   } = {}): Promise<QuadWithOwner[]> {
    try {
        const where: any = {
            status: 'ACTIVE' as QuadStatus,
            isAvailable: true
        };

        // Filtres
        if (filters.location) {
            where.location = {
                contains: filters.location,
                mode: 'insensitive'
            };
        }

        if (filters.minPrice || filters.maxPrice) {
            where.pricePerDay = {};
            if (filters.minPrice) where.pricePerDay.gte = filters.minPrice;
            if (filters.maxPrice) where.pricePerDay.lte = filters.maxPrice;
        }

        if (filters.brand) {
            where.brand = {
                contains: filters.brand,
                mode: 'insensitive'
            };
        }

        if (filters.power) {
            where.power = { gte: filters.power };
        }

        const quads = await prisma.quad.findMany({
            where,
            include: {
                owner: {
                    select: {
                        id: true,
                        name: true,
                        email: true
                    }
                }
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        return quads as QuadWithOwner[]
    } catch (error) {
        console.error('Erreur lors de la récupération des quads disponibles:', error);
        throw error;
    }
   }

}