// services/pusherService.ts
import Pusher from 'pusher';

const pusher = new Pusher({
  appId: process.env.PUSHER_APP_ID!,
  key: process.env.PUSHER_KEY!,
  secret: process.env.PUSHER_SECRET!,
  cluster: process.env.PUSHER_CLUSTER!,
  useTLS: true
});

export class PusherService {
  // Envoyer un message via Pusher
  static async sendMessage(conversationId: string, message: any) {
    try {
      await pusher.trigger(`conversation-${conversationId}`, 'new-message', {
        message,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error('Erreur lors de l\'envoi du message Pusher:', error);
      throw error;
    }
  }

  // Notifier une nouvelle réservation
  static async notifyNewReservation(reservation: any, recipientId: string) {
    try {
      await pusher.trigger(`user-${recipientId}`, 'new-reservation', {
        reservation,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error('Erreur lors de la notification de réservation:', error);
      throw error;
    }
  }

  // Notifier un changement de statut de réservation
  static async notifyReservationStatus(reservation: any, recipientId: string) {
    try {
      await pusher.trigger(`user-${recipientId}`, 'reservation-status', {
        reservation,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error('Erreur lors de la notification de statut:', error);
      throw error;
    }
  }

  // Authentification pour les canaux privés
  static authenticate(socketId: string, channelName: string, userId: string) {
    try {
      return pusher.authenticate(socketId, channelName, {
        user_id: userId
      });
    } catch (error) {
      console.error('Erreur lors de l\'authentification Pusher:', error);
      throw error;
    }
  }
}

export default pusher;