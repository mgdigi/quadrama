// services/auth.ts
import * as jwt from 'jsonwebtoken';
import { RegisterClientInput, RegisterOwnerInput, LoginInput } from '../schemas/auth';
import { UserModel, UserProfile, User } from '../models/userModel';

export class AuthService {
  // Inscription client
  static async registerClient(data: RegisterClientInput): Promise<{ user: UserProfile; token: string }> {
    try {
     
      const existingUser = await UserModel.findByEmail(data.email);
      if (existingUser) {
        throw new Error('Cet email est déjà utilisé');
      }

      // Créer l'utilisateur
      const user = await UserModel.createClient(data);

      // Générer le token JWT
      const token = this.generateToken(user.id, user.email, user.role);

      const userProfile: UserProfile = {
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

      return { user: userProfile, token };
    } catch (error) {
      console.error('Erreur lors de l\'inscription client:', error);
      throw error;
    }
  }

  // Inscription propriétaire
  static async registerOwner(data: RegisterOwnerInput): Promise<{ user: UserProfile; token: string }> {
    try {
      // Vérifier si l'email existe déjà
      const existingUser = await UserModel.findByEmail(data.email);
      if (existingUser) {
        throw new Error('Cet email est déjà utilisé');
      }

      // Créer l'utilisateur
      const user = await UserModel.createOwner(data);

      // Générer le token JWT
      const token = this.generateToken(user.id, user.email, user.role);

      const userProfile: UserProfile = {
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

      return { user: userProfile, token };
    } catch (error) {
      console.error('Erreur lors de l\'inscription propriétaire:', error);
      throw error;
    }
  }

  // Connexion
  static async login(data: LoginInput): Promise<{ user: UserProfile; token: string }> {
    try {
      // Trouver l'utilisateur par email avec le mot de passe
      const user = await UserModel.findByEmailWithPassword(data.email);

      if (!user) {
        throw new Error('Email ou mot de passe incorrect');
      }

      // Vérifier le statut du compte
      if (user.status !== 'ACTIVE') {
        throw new Error('Compte suspendu');
      }

      // Vérifier le mot de passe
      const isPasswordValid = await UserModel.verifyPassword(data.password, user.password);
      if (!isPasswordValid) {
        throw new Error('Email ou mot de passe incorrect');
      }

      // Générer le token JWT
      const token = this.generateToken(user.id, user.email, user.role);

      const userProfile: UserProfile = {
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

      return { user: userProfile, token };
    } catch (error) {
      console.error('Erreur lors de la connexion:', error);
      throw error;
    }
  }

  // Connexion admin
  static async adminLogin(data: LoginInput): Promise<{ user: UserProfile; token: string }> {
    try {
      // Trouver l'utilisateur par email avec le mot de passe
      const user = await UserModel.findByEmailWithPassword(data.email);

      if (!user || user.role !== 'ADMIN') {
        throw new Error('Email ou mot de passe incorrect');
      }

      // Vérifier le statut du compte
      if (user.status !== 'ACTIVE') {
        throw new Error('Compte suspendu');
      }

      // Vérifier le mot de passe
      const isPasswordValid = await UserModel.verifyPassword(data.password, user.password);
      if (!isPasswordValid) {
        throw new Error('Email ou mot de passe incorrect');
      }

      // Générer le token JWT
      const token = this.generateToken(user.id, user.email, user.role);

      const userProfile: UserProfile = {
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

      return { user: userProfile, token };
    } catch (error) {
      console.error('Erreur lors de la connexion admin:', error);
      throw error;
    }
  }

  // Génération de token JWT
  private static generateToken(userId: string, email: string, role: string): string {
    const payload = {
      userId,
      email,
      role
    };

    return jwt.sign(payload, process.env.JWT_SECRET || 'default-secret', { expiresIn: '1d' });
  }

  // Vérification du token JWT
  static verifyToken(token: string): any {
    try {
      return jwt.verify(token, process.env.JWT_SECRET!);
    } catch (error) {
      throw new Error('Token invalide');
    }
  }

  // Récupération du profil utilisateur
  static async getUserProfile(userId: string): Promise<UserProfile> {
    try {
      const userProfile = await UserModel.getUserProfile(userId);
      return userProfile;
    } catch (error) {
      console.error('Erreur lors de la récupération du profil:', error);
      throw error;
    }
  }

  // Mise à jour du profil
  static async updateProfile(userId: string, data: { name?: string; phone?: string; avatar?: string }): Promise<UserProfile> {
    try {
      const userProfile = await UserModel.updateProfile(userId, data);
      return userProfile;
    } catch (error) {
      console.error('Erreur lors de la mise à jour du profil:', error);
      throw error;
    }
  }

  // Changement de mot de passe
  static async changePassword(userId: string, currentPassword: string, newPassword: string): Promise<void> {
    try {
      const user = await UserModel.findById(userId);
      if (!user) {
        throw new Error('Utilisateur non trouvé');
      }

      // Récupérer l'utilisateur avec le mot de passe pour la vérification
      const userWithPassword = await UserModel.findByEmailWithPassword(user.email);
      if (!userWithPassword) {
        throw new Error('Utilisateur non trouvé');
      }

      const isCurrentPasswordValid = await UserModel.verifyPassword(currentPassword, userWithPassword.password);
      if (!isCurrentPasswordValid) {
        throw new Error('Mot de passe actuel incorrect');
      }

      await UserModel.updatePassword(userId, newPassword);
    } catch (error) {
      console.error('Erreur lors du changement de mot de passe:', error);
      throw error;
    }
  }

  // Vérification de l'email
  static async verifyEmail(userId: string): Promise<UserProfile> {
    try {
      return await UserModel.verifyEmail(userId);
    } catch (error) {
      console.error('Erreur lors de la vérification de l\'email:', error);
      throw error;
    }
  }

  // Récupération de tous les utilisateurs (admin)
  static async getAllUsers(): Promise<UserProfile[]> {
    try {
      return await UserModel.getAllUsers();
    } catch (error) {
      console.error('Erreur lors de la récupération de tous les utilisateurs:', error);
      throw error;
    }
  }

  // Mise à jour du statut utilisateur (admin)
  static async updateUserStatus(userId: string, status: 'ACTIVE' | 'SUSPENDED' | 'BANNED'): Promise<UserProfile> {
    try {
      return await UserModel.updateUserStatus(userId, status);
    } catch (error) {
      console.error('Erreur lors de la mise à jour du statut utilisateur:', error);
      throw error;
    }
  }
}