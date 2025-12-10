import prisma from "../lib/prisma";
import * as bcrypt from 'bcryptjs';
import { RegisterClientInput, RegisterOwnerInput, LoginInput } from "../schemas/auth";

// Types pour les enums de Prisma
export type Role = 'CLIENT' | 'OWNER' | 'ADMIN';
export type UserStatus = 'ACTIVE' | 'SUSPENDED' | 'BANNED';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  phone?: string | null;
  avatar?: string | null;
  role: Role;
  status: UserStatus;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  avatar?: string | null;
  role: Role;
  status: UserStatus;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserWithAuth extends UserProfile {
  token?: string;
}

export class UserModel {

  static async findById(userId: string): Promise<User | null> {
    try {
      const user = await prisma.user.findUnique({
        where: { id: userId }
      });
      return user as User | null;
    } catch (error) {
      console.error('Erreur lors de la recherche de l\'utilisateur par ID:', error);
      throw error;
    }
  }

  static async findByEmail(email: string): Promise<User | null> {
    try {
      const user = await prisma.user.findUnique({
        where: { email }
      });
      return user as User | null;
    } catch (error) {
      console.error('Erreur lors de la recherche de l\'utilisateur par email:', error);
      throw error;
    }
  }

  static async findByEmailWithPassword(email: string): Promise<User | null> {
    try {
      // Cette méthode inclut le mot de passe pour l'authentification
      const user = await prisma.user.findUnique({
        where: { email },
        select: {
          id: true,
          name: true,
          email: true,
          password: true,
          phone: true,
          avatar: true,
          role: true,
          status: true,
          isVerified: true,
          createdAt: true,
          updatedAt: true
        }
      });
      return user as User | null;
    } catch (error) {
      console.error('Erreur lors de la recherche de l\'utilisateur avec mot de passe:', error);
      throw error;
    }
  }

  static async createClient(data: RegisterClientInput): Promise<User> {
    try {
      const hashedPassword = await bcrypt.hash(data.password, 12);

      const user = await prisma.user.create({
        data: {
          name: data.name,
          email: data.email,
          password: hashedPassword,
          phone: data.phone || null,
          role: 'CLIENT' as Role,
          status: 'ACTIVE' as UserStatus,
          isVerified: false
        }
      });

      return user as User;
    } catch (error) {
      console.error('Erreur lors de la création du client:', error);
      throw error;
    }
  }

  static async createOwner(data: RegisterOwnerInput): Promise<User> {
    try {
      const hashedPassword = await bcrypt.hash(data.password, 12);

      const user = await prisma.user.create({
        data: {
          name: data.name,
          email: data.email,
          password: hashedPassword,
          phone: data.phone || null,
          role: 'OWNER' as Role,
          status: 'ACTIVE' as UserStatus,
          isVerified: false
        }
      });

      return user as User;
    } catch (error) {
      console.error('Erreur lors de la création du propriétaire:', error);
      throw error;
    }
  }

  static async updateProfile(userId: string, data: { 
    name?: string; 
    phone?: string; 
    avatar?: string 
  }): Promise<UserProfile> {
    try {
      const user = await prisma.user.update({
        where: { id: userId },
        data
      });

      return {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        avatar: user.avatar,
        role: user.role,
        status: user.status,
        isVerified: user.isVerified,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      };
    } catch (error) {
      console.error('Erreur lors de la mise à jour du profil:', error);
      throw error;
    }
  }

  static async updatePassword(userId: string, newPassword: string): Promise<void> {
    try {
      const hashedPassword = await bcrypt.hash(newPassword, 12);
      await prisma.user.update({
        where: { id: userId },
        data: { password: hashedPassword }
      });
    } catch (error) {
      console.error('Erreur lors de la mise à jour du mot de passe:', error);
      throw error;
    }
  }

  static async verifyPassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
    try {
      return await bcrypt.compare(plainPassword, hashedPassword);
    } catch (error) {
      console.error('Erreur lors de la vérification du mot de passe:', error);
      throw error;
    }
  }

  static async getUserProfile(userId: string): Promise<UserProfile> {
    try {
      const user = await prisma.user.findUnique({
        where: { id: userId }
      });

      if (!user) {
        throw new Error('Utilisateur non trouvé');
      }

      return {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        avatar: user.avatar,
        role: user.role,
        status: user.status,
        isVerified: user.isVerified,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      };
    } catch (error) {
      console.error('Erreur lors de la récupération du profil:', error);
      throw error;
    }
  }

  static async getAllUsers(): Promise<UserProfile[]> {
    try {
      const users = await prisma.user.findMany({
        orderBy: {
          createdAt: 'desc'
        }
      });

      return users.map(user => ({
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        avatar: user.avatar,
        role: user.role,
        status: user.status,
        isVerified: user.isVerified,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      }));
    } catch (error) {
      console.error('Erreur lors de la récupération de tous les utilisateurs:', error);
      throw error;
    }
  }

  static async updateUserStatus(userId: string, status: UserStatus): Promise<UserProfile> {
    try {
      const user = await prisma.user.update({
        where: { id: userId },
        data: { status }
      });

      return {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        avatar: user.avatar,
        role: user.role,
        status: user.status,
        isVerified: user.isVerified,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      };
    } catch (error) {
      console.error('Erreur lors de la mise à jour du statut utilisateur:', error);
      throw error;
    }
  }

  static async deleteUser(userId: string): Promise<void> {
    try {
      await prisma.user.delete({
        where: { id: userId }
      });
    } catch (error) {
      console.error('Erreur lors de la suppression de l\'utilisateur:', error);
      throw error;
    }
  }

  static async verifyEmail(userId: string): Promise<UserProfile> {
    try {
      const user = await prisma.user.update({
        where: { id: userId },
        data: { isVerified: true }
      });

      return {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        avatar: user.avatar,
        role: user.role,
        status: user.status,
        isVerified: user.isVerified,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      };
    } catch (error) {
      console.error('Erreur lors de la vérification de l\'email:', error);
      throw error;
    }
  }
}