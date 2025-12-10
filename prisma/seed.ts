// prisma/seed.ts
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Début du seeding...');

  // Créer un utilisateur admin
  const adminPassword = await bcrypt.hash('admin123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@quadrama.com' },
    update: {},
    create: {
      name: 'Admin QuadraMa',
      email: 'admin@quadrama.com',
      password: adminPassword,
      role: 'ADMIN',
      status: 'ACTIVE',
      isVerified: true,
      phone: '+33123456789'
    }
  });

  // Créer un propriétaire de test
  const ownerPassword = await bcrypt.hash('owner123', 12);
  const owner = await prisma.user.upsert({
    where: { email: 'owner@quadrama.com' },
    update: {},
    create: {
      name: 'Jean Dupont',
      email: 'owner@quadrama.com',
      password: ownerPassword,
      role: 'OWNER',
      status: 'ACTIVE',
      isVerified: true,
      phone: '+33987654321'
    }
  });

  // Créer un client de test
  const clientPassword = await bcrypt.hash('client123', 12);
  const client = await prisma.user.upsert({
    where: { email: 'client@quadrama.com' },
    update: {},
    create: {
      name: 'Marie Martin',
      email: 'client@quadrama.com',
      password: clientPassword,
      role: 'CLIENT',
      status: 'ACTIVE',
      isVerified: true,
      phone: '+33666777888'
    }
  });

  // Créer quelques quads de test
  const quad1 = await prisma.quad.upsert({
    where: { id: 'quad-1' },
    update: {},
    create: {
      id: 'quad-1',
      ownerId: owner.id,
      title: 'Yamaha Raptor 700',
      description: 'Excellent quad tout terrain, parfait pour les aventures en forêt et montagne.',
      brand: 'Yamaha',
      model: 'Raptor 700',
      year: 2022,
      engine: '686cc',
      power: 45,
      pricePerDay: 85.50,
      pricePerHour: 12.00,
      location: 'Lyon',
      address: '123 Rue de la Montagne, 69000 Lyon',
      latitude: 45.7640,
      longitude: 4.8357,
      images: [
        'https://example.com/quad1-1.jpg',
        'https://example.com/quad1-2.jpg'
      ],
      features: ['GPS', 'Casque inclus', 'Assurance'],
      status: 'ACTIVE',
      isAvailable: true,
      minRental: 2,
      maxRental: 168
    }
  });

  const quad2 = await prisma.quad.upsert({
    where: { id: 'quad-2' },
    update: {},
    create: {
      id: 'quad-2',
      ownerId: owner.id,
      title: 'Honda TRX 420',
      description: 'Quad familial confortable, idéal pour les promenades tranquilles.',
      brand: 'Honda',
      model: 'TRX 420',
      year: 2021,
      engine: '420cc',
      power: 32,
      pricePerDay: 65.00,
      pricePerHour: 9.50,
      location: 'Lyon',
      address: '123 Rue de la Montagne, 69000 Lyon',
      latitude: 45.7640,
      longitude: 4.8357,
      images: [
        'https://example.com/quad2-1.jpg',
        'https://example.com/quad2-2.jpg'
      ],
      features: ['Climatisation', 'GPS', 'Support téléphone'],
      status: 'ACTIVE',
      isAvailable: true,
      minRental: 1,
      maxRental: 120
    }
  });

  // Créer quelques réservations de test
  const reservation1 = await prisma.reservation.create({
    data: {
      clientId: client.id,
      ownerId: owner.id,
      quadId: quad1.id,
      startDate: new Date('2024-02-15T10:00:00Z'),
      endDate: new Date('2024-02-17T18:00:00Z'),
      duration: 56, // 2 jours + 8 heures
      totalPrice: 198.50,
      status: 'PENDING',
      message: 'Bonjour, je souhaiterais réserver ce quad pour un week-end en famille.',
      clientNotes: 'Premier voyage en quad, très excité!'
    }
  });

  const reservation2 = await prisma.reservation.create({
    data: {
      clientId: client.id,
      ownerId: owner.id,
      quadId: quad2.id,
      startDate: new Date('2024-01-20T09:00:00Z'),
      endDate: new Date('2024-01-20T17:00:00Z'),
      duration: 8,
      totalPrice: 76.00,
      status: 'ACCEPTED',
      message: 'J\'aurais besoin de ce quad pour une journée.',
      clientNotes: 'Visite de la région'
    }
  });

  // Créer une conversation de test
  const conversation = await prisma.conversation.create({
    data: {
      reservationId: reservation1.id,
      participantIds: [client.id, owner.id],
      lastMessage: 'Bonjour, je souhaiterais réserver ce quad pour un week-end en famille.',
      lastMessageAt: new Date(),
      isActive: true
    }
  });

  // Créer quelques messages de test
  await prisma.message.create({
    data: {
      conversationId: conversation.id,
      senderId: client.id,
      content: 'Bonjour, je souhaiterais réserver ce quad pour un week-end en famille.',
      messageType: 'text',
      isRead: false
    }
  });

  await prisma.message.create({
    data: {
      conversationId: conversation.id,
      senderId: owner.id,
      content: 'Bonjour Marie! Ce quad sera disponible pour ces dates. Avez-vous des questions particulières?',
      messageType: 'text',
      isRead: true
    }
  });

  console.log('✅ Seeding terminé avec succès!');
  console.log('👤 Utilisateurs créés:');
  console.log(`   - Admin: admin@quadrama.com (admin123)`);
  console.log(`   - Propriétaire: owner@quadrama.com (owner123)`);
  console.log(`   - Client: client@quadrama.com (client123)`);
  console.log('🛵 Quads créés: 2');
  console.log('📋 Réservations créées: 2');
  console.log('💬 Conversations créées: 1');
}

main()
  .catch((e) => {
    console.error('❌ Erreur lors du seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });