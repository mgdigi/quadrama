// services/reservationService.ts
import { prisma } from '../lib/prisma';
import { z } from 'zod';

// Schéma pour la création d'une réservation
export const reservationSchema = z.object({
  quadId: z.string().min(1, 'ID du quad requis'),
  startDate: z.string().datetime('Date de début invalide'),
  endDate: z.string().datetime('Date de fin invalide'),
  message: z.string().optional(),
  clientNotes: z.string().optional()
}).refine((data) => {
  const startDate = new Date(data.startDate);
  const endDate = new Date(data.endDate);
  return endDate > startDate;
}, {
  message: 'La date de fin doit être postérieure à la date de début',
  path: ['endDate']
});

export type ReservationInput = z.infer<typeof reservationSchema>;

export class ReservationService {
  // Créer une demande de réservation
  static async createReservation(clientId: string, data: ReservationInput) {
    try {
      // Vérifier que le quad existe et est disponible
      const quad = await prisma.quad.findUnique({
        where: { id: data.quadId },
        include: {
          owner: true
        }
      });

      if (!quad) {
        throw new Error('Quad non trouvé');
      }

      if (!quad.isAvailable || quad.status !== 'ACTIVE') {
        throw new Error('Ce quad n\'est pas disponible');
      }

      // Vérifier que le client n'est pas le propriétaire
      if (quad.ownerId === clientId) {
        throw new Error('Vous ne pouvez pas réserver votre propre quad');
      }

      const startDate = new Date(data.startDate);
      const endDate = new Date(data.endDate);
      
      // Vérifier la durée de location par rapport aux contraintes du quad
      const durationHours = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60));
      
      if (durationHours < quad.minRental) {
        throw new Error(`La durée minimum de location est de ${quad.minRental} heure(s)`);
      }
      
      if (quad.maxRental && durationHours > quad.maxRental) {
        throw new Error(`La durée maximum de location est de ${quad.maxRental} heure(s)`);
      }

      // Vérifier qu'il n'y a pas de réservation conflictuelle
      const conflictingReservation = await prisma.reservation.findFirst({
        where: {
          quadId: data.quadId,
          status: { in: ['ACCEPTED', 'PENDING'] },
          AND: [
            { startDate: { lte: endDate } },
            { endDate: { gte: startDate } }
          ]
        }
      });

      if (conflictingReservation) {
        throw new Error('Ce quad n\'est pas disponible pour les dates sélectionnées');
      }

      // Calculer le prix total
      let totalPrice: number;
      if (quad.pricePerHour && durationHours < 24) {
        totalPrice = quad.pricePerHour * durationHours;
      } else {
        const days = Math.ceil(durationHours / 24);
        totalPrice = quad.pricePerDay * days;
      }

      // Créer la réservation
      const reservation = await prisma.reservation.create({
        data: {
          clientId,
          ownerId: quad.ownerId,
          quadId: data.quadId,
          startDate,
          endDate,
          duration: durationHours,
          totalPrice,
          status: 'PENDING',
          message: data.message,
          clientNotes: data.clientNotes
        },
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
        }
      });

      return reservation;
    } catch (error) {
      console.error('Erreur lors de la création de la réservation:', error);
      throw error;
    }
  }

  // Accepter une réservation (OWNER uniquement)
  static async acceptReservation(reservationId: string, ownerId: string) {
    try {
      // Vérifier que la réservation existe et appartient au propriétaire
      const reservation = await prisma.reservation.findUnique({
        where: { id: reservationId }
      });

      if (!reservation) {
        throw new Error('Réservation non trouvée');
      }

      if (reservation.ownerId !== ownerId) {
        throw new Error('Vous ne pouvez accepter que vos propres réservations');
      }

      if (reservation.status !== 'PENDING') {
        throw new Error('Seules les réservations en attente peuvent être acceptées');
      }

      // Mettre à jour le statut
      const updatedReservation = await prisma.reservation.update({
        where: { id: reservationId },
        data: { status: 'ACCEPTED' },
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
        }
      });

      return updatedReservation;
    } catch (error) {
      console.error('Erreur lors de l\'acceptation de la réservation:', error);
      throw error;
    }
  }

  // Refuser une réservation (OWNER uniquement)
  static async rejectReservation(reservationId: string, ownerId: string, reason?: string) {
    try {
      // Vérifier que la réservation existe et appartient au propriétaire
      const reservation = await prisma.reservation.findUnique({
        where: { id: reservationId }
      });

      if (!reservation) {
        throw new Error('Réservation non trouvée');
      }

      if (reservation.ownerId !== ownerId) {
        throw new Error('Vous ne pouvez refuser que vos propres réservations');
      }

      if (reservation.status !== 'PENDING') {
        throw new Error('Seules les réservations en attente peuvent être refusées');
      }

      // Mettre à jour le statut
      const updatedReservation = await prisma.reservation.update({
        where: { id: reservationId },
        data: { 
          status: 'REJECTED',
          ownerNotes: reason
        },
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
        }
      });

      return updatedReservation;
    } catch (error) {
      console.error('Erreur lors du refus de la réservation:', error);
      throw error;
    }
  }

  // Annuler une réservation (CLIENT uniquement)
  static async cancelReservation(reservationId: string, clientId: string, reason?: string) {
    try {
      // Vérifier que la réservation existe et appartient au client
      const reservation = await prisma.reservation.findUnique({
        where: { id: reservationId }
      });

      if (!reservation) {
        throw new Error('Réservation non trouvée');
      }

      if (reservation.clientId !== clientId) {
        throw new Error('Vous ne pouvez annuler que vos propres réservations');
      }

      if (reservation.status !== 'PENDING' && reservation.status !== 'ACCEPTED') {
        throw new Error('Cette réservation ne peut plus être annulée');
      }

      // Vérifier que la réservation n'a pas déjà commencé
      const now = new Date();
      if (reservation.startDate <= now) {
        throw new Error('La réservation ne peut plus être annulée car elle a déjà commencé');
      }

      // Mettre à jour le statut
      const updatedReservation = await prisma.reservation.update({
        where: { id: reservationId },
        data: { 
          status: 'CANCELLED',
          clientNotes: reason
        },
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
        }
      });

      return updatedReservation;
    } catch (error) {
      console.error('Erreur lors de l\'annulation de la réservation:', error);
      throw error;
    }
  }

  // Récupérer les réservations d'un client
  static async getClientReservations(clientId: string) {
    try {
      const reservations = await prisma.reservation.findMany({
        where: { clientId },
        include: {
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
              model: true,
              images: true
            }
          }
        },
        orderBy: {
          createdAt: 'desc'
        }
      });

      return reservations;
    } catch (error) {
      console.error('Erreur lors de la récupération des réservations client:', error);
      throw error;
    }
  }

  // Récupérer les réservations d'un propriétaire
  static async getOwnerReservations(ownerId: string) {
    try {
      const reservations = await prisma.reservation.findMany({
        where: { ownerId },
        include: {
          client: {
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
              model: true,
              images: true
            }
          }
        },
        orderBy: {
          createdAt: 'desc'
        }
      });

      return reservations;
    } catch (error) {
      console.error('Erreur lors de la récupération des réservations propriétaire:', error);
      throw error;
    }
  }

  // Récupérer une réservation par ID
  static async getReservationById(reservationId: string) {
    try {
      const reservation = await prisma.reservation.findUnique({
        where: { id: reservationId },
        include: {
          client: {
            select: {
              id: true,
              name: true,
              email: true,
              phone: true
            }
          },
          owner: {
            select: {
              id: true,
              name: true,
              email: true,
              phone: true
            }
          },
          quad: {
            select: {
              id: true,
              title: true,
              brand: true,
              model: true,
              year: true,
              engine: true,
              power: true,
              location: true,
              address: true,
              images: true
            }
          }
        }
      });

      if (!reservation) {
        throw new Error('Réservation non trouvée');
      }

      return reservation;
    } catch (error) {
      console.error('Erreur lors de la récupération de la réservation:', error);
      throw error;
    }
  }
}