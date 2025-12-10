// services/adminService.ts
import { prisma } from '../lib/prisma';

export class AdminService {
  // Gérer les utilisateurs (suspendre/activer)
  static async manageUser(userId: string, action: 'SUSPEND' | 'ACTIVATE' | 'BAN') {
    try {
      let newStatus: 'ACTIVE' | 'SUSPENDED' | 'BANNED';
      
      switch (action) {
        case 'SUSPEND':
          newStatus = 'SUSPENDED';
          break;
        case 'ACTIVATE':
          newStatus = 'ACTIVE';
          break;
        case 'BAN':
          newStatus = 'BANNED';
          break;
        default:
          throw new Error('Action non valide');
      }

      const updatedUser = await prisma.user.update({
        where: { id: userId },
        data: { status: newStatus }
      });

      return {
        user: {
          id: updatedUser.id,
          name: updatedUser.name,
          email: updatedUser.email,
          role: updatedUser.role,
          status: updatedUser.status
        },
        action
      };
    } catch (error) {
      console.error('Erreur lors de la gestion de l\'utilisateur:', error);
      throw error;
    }
  }

  // Valider/rejeter un quad
  static async manageQuad(quadId: string, action: 'APPROVE' | 'REJECT', adminNotes?: string) {
    try {
      let newStatus: 'ACTIVE' | 'REJECTED';
      let isAvailable = true;

      switch (action) {
        case 'APPROVE':
          newStatus = 'ACTIVE';
          break;
        case 'REJECT':
          newStatus = 'REJECTED';
          isAvailable = false;
          break;
        default:
          throw new Error('Action non valide');
      }

      const updatedQuad = await prisma.quad.update({
        where: { id: quadId },
        data: { 
          status: newStatus,
          isAvailable,
          // Note: vous pourriez ajouter un champ adminNotes au schéma
        }
      });

      return {
        quad: updatedQuad,
        action,
        adminNotes
      };
    } catch (error) {
      console.error('Erreur lors de la gestion du quad:', error);
      throw error;
    }
  }

  // Supprimer un quad
  static async deleteQuad(quadId: string) {
    try {
      await prisma.quad.delete({
        where: { id: quadId }
      });

      return { message: 'Quad supprimé avec succès' };
    } catch (error) {
      console.error('Erreur lors de la suppression du quad:', error);
      throw error;
    }
  }

  // Récupérer tous les utilisateurs avec filtres
  static async getUsers(filters: {
    role?: 'CLIENT' | 'OWNER' | 'ADMIN';
    status?: 'ACTIVE' | 'SUSPENDED' | 'BANNED';
    search?: string;
    page?: number;
    limit?: number;
  }) {
    try {
      const where: any = {};

      if (filters.role) {
        where.role = filters.role;
      }

      if (filters.status) {
        where.status = filters.status;
      }

      if (filters.search) {
        where.OR = [
          { name: { contains: filters.search, mode: 'insensitive' } },
          { email: { contains: filters.search, mode: 'insensitive' } }
        ];
      }

      const skip = filters.page ? (filters.page - 1) * (filters.limit || 10) : 0;
      const take = filters.limit || 10;

      const [users, total] = await Promise.all([
        prisma.user.findMany({
          where,
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            status: true,
            isVerified: true,
            createdAt: true,
            updatedAt: true,
            _count: {
              select: {
                ownedQuads: true,
                clientReservations: true,
                ownerReservations: true
              }
            }
          },
          skip,
          take,
          orderBy: { createdAt: 'desc' }
        }),
        prisma.user.count({ where })
      ]);

      return {
        users,
        pagination: {
          total,
          page: filters.page || 1,
          limit: take,
          pages: Math.ceil(total / take)
        }
      };
    } catch (error) {
      console.error('Erreur lors de la récupération des utilisateurs:', error);
      throw error;
    }
  }

  // Récupérer tous les quads avec filtres
  static async getQuads(filters: {
    status?: 'ACTIVE' | 'INACTIVE' | 'PENDING_VALIDATION' | 'REJECTED';
    isAvailable?: boolean;
    search?: string;
    page?: number;
    limit?: number;
  }) {
    try {
      const where: any = {};

      if (filters.status) {
        where.status = filters.status;
      }

      if (filters.isAvailable !== undefined) {
        where.isAvailable = filters.isAvailable;
      }

      if (filters.search) {
        where.OR = [
          { title: { contains: filters.search, mode: 'insensitive' } },
          { brand: { contains: filters.search, mode: 'insensitive' } },
          { model: { contains: filters.search, mode: 'insensitive' } },
          { location: { contains: filters.search, mode: 'insensitive' } }
        ];
      }

      const skip = filters.page ? (filters.page - 1) * (filters.limit || 10) : 0;
      const take = filters.limit || 10;

      const [quads, total] = await Promise.all([
        prisma.quad.findMany({
          where,
          include: {
            owner: {
              select: {
                id: true,
                name: true,
                email: true
              }
            },
            _count: {
              select: {
                reservations: true
              }
            }
          },
          skip,
          take,
          orderBy: { createdAt: 'desc' }
        }),
        prisma.quad.count({ where })
      ]);

      return {
        quads,
        pagination: {
          total,
          page: filters.page || 1,
          limit: take,
          pages: Math.ceil(total / take)
        }
      };
    } catch (error) {
      console.error('Erreur lors de la récupération des quads:', error);
      throw error;
    }
  }

  // Récupérer toutes les réservations
  static async getReservations(filters: {
    status?: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'CANCELLED' | 'COMPLETED';
    search?: string;
    page?: number;
    limit?: number;
  }) {
    try {
      const where: any = {};

      if (filters.status) {
        where.status = filters.status;
      }

      if (filters.search) {
        where.OR = [
          { 
            client: {
              OR: [
                { name: { contains: filters.search, mode: 'insensitive' } },
                { email: { contains: filters.search, mode: 'insensitive' } }
              ]
            }
          },
          { 
            owner: {
              OR: [
                { name: { contains: filters.search, mode: 'insensitive' } },
                { email: { contains: filters.search, mode: 'insensitive' } }
              ]
            }
          },
          { 
            quad: {
              OR: [
                { title: { contains: filters.search, mode: 'insensitive' } },
                { brand: { contains: filters.search, mode: 'insensitive' } },
                { model: { contains: filters.search, mode: 'insensitive' } }
              ]
            }
          }
        ];
      }

      const skip = filters.page ? (filters.page - 1) * (filters.limit || 10) : 0;
      const take = filters.limit || 10;

      const [reservations, total] = await Promise.all([
        prisma.reservation.findMany({
          where,
          include: {
            client: {
              select: {
                id: true,
                name: true,
                email: true
              }
            },
            owner: {
              select: {
                id: true,
                name: true,
                email: true
              }
            },
            quad: {
              select: {
                id: true,
                title: true,
                brand: true,
                model: true
              }
            }
          },
          skip,
          take,
          orderBy: { createdAt: 'desc' }
        }),
        prisma.reservation.count({ where })
      ]);

      return {
        reservations,
        pagination: {
          total,
          page: filters.page || 1,
          limit: take,
          pages: Math.ceil(total / take)
        }
      };
    } catch (error) {
      console.error('Erreur lors de la récupération des réservations:', error);
      throw error;
    }
  }

  // Statistiques générales
  static async getDashboardStats() {
    try {
      const [
        totalUsers,
        totalClients,
        totalOwners,
        totalAdmins,
        totalQuads,
        activeQuads,
        pendingQuads,
        totalReservations,
        pendingReservations,
        acceptedReservations
      ] = await Promise.all([
        prisma.user.count(),
        prisma.user.count({ where: { role: 'CLIENT' } }),
        prisma.user.count({ where: { role: 'OWNER' } }),
        prisma.user.count({ where: { role: 'ADMIN' } }),
        prisma.quad.count(),
        prisma.quad.count({ where: { status: 'ACTIVE', isAvailable: true } }),
        prisma.quad.count({ where: { status: 'PENDING_VALIDATION' } }),
        prisma.reservation.count(),
        prisma.reservation.count({ where: { status: 'PENDING' } }),
        prisma.reservation.count({ where: { status: 'ACCEPTED' } })
      ]);

      // Revenus du mois en cours
      const currentMonth = new Date();
      currentMonth.setDate(1);
      currentMonth.setHours(0, 0, 0, 0);

      const monthlyRevenue = await prisma.reservation.aggregate({
        where: {
          status: 'ACCEPTED',
          createdAt: { gte: currentMonth }
        },
        _sum: {
          totalPrice: true
        }
      });

      return {
        users: {
          total: totalUsers,
          clients: totalClients,
          owners: totalOwners,
          admins: totalAdmins
        },
        quads: {
          total: totalQuads,
          active: activeQuads,
          pending: pendingQuads
        },
        reservations: {
          total: totalReservations,
          pending: pendingReservations,
          accepted: acceptedReservations,
          monthlyRevenue: monthlyRevenue._sum.totalPrice || 0
        }
      };
    } catch (error) {
      console.error('Erreur lors de la récupération des statistiques:', error);
      throw error;
    }
  }
}