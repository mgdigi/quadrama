// services/quadService.ts
import { QuadInput } from '../schemas/quad';
import { QuadModel, QuadWithOwner } from '../models/quadModel';
import { UserModel, Role } from '../models/userModel';


export class QuadService {
  
  static async createQuad(ownerId: string, data: QuadInput): Promise<QuadWithOwner> {
    try {
      // Vérifier que l'utilisateur est bien un propriétaire
      const owner = await UserModel.findById(ownerId);
      if (!owner || owner.role !== 'OWNER') {
        throw new Error('Seuls les propriétaires peuvent créer des quads');
      }

      const quad = await QuadModel.create(data, ownerId);
      return quad;
    } catch (error) {
      console.error('Erreur lors de la création du quad:', error);
      throw error;
    }
  }

  static async updateQuad(quadId: string, ownerId: string, data: Partial<QuadInput>): Promise<QuadWithOwner> {
    try {
      const quad = await QuadModel.getById(quadId);
      if (!quad) {
        throw new Error('Quad non trouvé');
      }

      if (quad.ownerId !== ownerId) {
        throw new Error('Vous ne pouvez modifier que vos propres quads');
      }

      const updatedQuad = await QuadModel.update(quadId, data);
      return updatedQuad;
    } catch (error) {
      console.error('Erreur lors de la modification du quad:', error);
      throw error;
    }
  }

  static async getOwnerQuads(ownerId: string): Promise<QuadWithOwner[]> {
    try {
      const quads = await QuadModel.getByOwnerId(ownerId);
      return quads;
    } catch (error) {
      console.error('Erreur lors de la récupération des quads:', error);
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
      const quads = await QuadModel.getAvailableQuads(filters);
      return quads;
    } catch (error) {
      console.error('Erreur lors de la récupération des quads:', error);
      throw error;
    }
  }

  static async getQuadById(quadId: string): Promise<QuadWithOwner> {
    try {
      const quad = await QuadModel.getById(quadId);
      if (!quad) {
        throw new Error('Quad non trouvé');
      }
      return quad;
    } catch (error) {
      console.error('Erreur lors de la récupération du quad:', error);
      throw error;
    }
  }

  static async deleteQuad(quadId: string, ownerId: string): Promise<void> {
    try {
      const quad = await QuadModel.getById(quadId);
      if (!quad) {
        throw new Error('Quad non trouvé');
      }

      if (quad.ownerId !== ownerId) {
        throw new Error('Vous ne pouvez supprimer que vos propres quads');
      }

      await QuadModel.delete(quadId);
    } catch (error) {
      console.error('Erreur lors de la suppression du quad:', error);
      throw error;
    }
  }

  static async getAllQuads(): Promise<QuadWithOwner[]> {
    try {
      return await QuadModel.getAll();
    } catch (error) {
      console.error('Erreur lors de la récupération de tous les quads:', error);
      throw error;
    }
  }
}