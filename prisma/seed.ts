import { PrismaClient, Role, QuadStatus, ReservationStatus } from '@prisma/client';
import { v2 as cloudinary } from 'cloudinary';

const prisma = new PrismaClient();

// Configuration Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Images de quads depuis Unsplash (libres de droits)
const quadImages = {
  yamaha_raptor: [
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
    'https://images.unsplash.com/photo-1558980663-3685c1d673c4?w=800',
  ],
  honda_trx: [
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800',
  ],
  suzuki_ltz: [
    'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800',
  ],
  kawasaki_kfx: [
    'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800',
  ],
  polaris: [
    'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800',
  ],
  yamaha_yfz: [
    'https://images.unsplash.com/photo-1558980664-769d59546b3d?w=800',
  ],
};

async function uploadToCloudinary(imageUrl: string, folder: string): Promise<string> {
  try {
    const result = await cloudinary.uploader.upload(imageUrl, {
      folder: `quadrama/${folder}`,
      resource_type: 'image',
    });
    console.log(`✅ Uploaded: ${result.secure_url}`);
    return result.secure_url;
  } catch (error) {
    console.error(`❌ Failed to upload ${imageUrl}:`, error);
    return imageUrl; // Fallback to original URL
  }
}

async function uploadQuadImages(images: string[]): Promise<string[]> {
  const uploadedUrls: string[] = [];
  for (const imageUrl of images) {
    const cloudinaryUrl = await uploadToCloudinary(imageUrl, 'quads');
    uploadedUrls.push(cloudinaryUrl);
  }
  return uploadedUrls;
}

async function main() {
  console.log('🌱 Seeding database...');

  try {
    // Clean existing data
    console.log('🧹 Cleaning existing data...');
    try { await prisma.message.deleteMany({}); } catch {}
    try { await prisma.conversation.deleteMany({}); } catch {}
    try { await prisma.reservation.deleteMany({}); } catch {}
    try { await prisma.quad.deleteMany({}); } catch {}
    try { await prisma.user.deleteMany({}); } catch {}

    // Create users
    console.log('👤 Creating users...');
    const owner1 = await prisma.user.create({
      data: {
        name: 'Mohamed Gueye',
        email: 'mohamed@gmail.com',
        password: 'hashedPassword123',
        phone: '+221 78 011 82 23',
        role: Role.OWNER,
        isVerified: true
      }
    });

    const owner2 = await prisma.user.create({
      data: {
        name: 'Amadou Tall',
        email: 'amadou@gmail.com',
        password: 'hashedPassword123',
        phone: '+221 78 454 11 51',
        role: Role.OWNER,
        isVerified: true
      }
    });

    const admin = await prisma.user.create({
      data: {
        name: 'Admin Quadra',
        email: 'admin@quadrama.com',
        password: 'hashedPassword123',
        phone: '+221 76 555 55 55',
        role: Role.ADMIN,
        isVerified: true
      }
    });

    const client1 = await prisma.user.create({
      data: {
        name: 'Paul Martin',
        email: 'client1@quadrama.com',
        password: 'hashedPassword123',
        phone: '+221 70 111 22 33',
        role: Role.CLIENT,
        isVerified: true
      }
    });

    // Upload images to Cloudinary
    console.log('📸 Uploading images to Cloudinary...');
    const yamahaRaptorImages = await uploadQuadImages(quadImages.yamaha_raptor);
    const hondaTrxImages = await uploadQuadImages(quadImages.honda_trx);
    const suzukiLtzImages = await uploadQuadImages(quadImages.suzuki_ltz);
    const kawasakiKfxImages = await uploadQuadImages(quadImages.kawasaki_kfx);
    const polarisImages = await uploadQuadImages(quadImages.polaris);
    const yamahaYfzImages = await uploadQuadImages(quadImages.yamaha_yfz);

    // Create quads with Cloudinary images
    console.log('🏍️ Creating quads...');
    const quadsData = [
      {
        ownerId: owner1.id,
        title: 'Yamaha Raptor 700',
        description: 'Quad sportif haute performance avec moteur 700cc et transmission automatique. Idéal pour les balades sportives sur route et chemins.',
        brand: 'Yamaha',
        model: 'Raptor 700',
        year: 2023,
        engine: '700cc',
        power: 45,
        pricePerDay: 45000,
        pricePerHour: 15000,
        location: 'Almadies, Dakar',
        address: 'Almadies, Dakar',
        images: yamahaRaptorImages,
        features: ['Moteur 700cc', 'Transmission automatique', '4x4 permanent', 'Freins à disque'],
        status: QuadStatus.ACTIVE,
        isAvailable: true,
        minRental: 1,
        maxRental: 168
      },
      {
        ownerId: owner2.id,
        title: 'Honda TRX 450R',
        description: 'Quad de course avec moteur 450cc et transmission manuelle. Parfait pour les amateurs de sensations fortes.',
        brand: 'Honda',
        model: 'TRX 450R',
        year: 2024,
        engine: '450cc',
        power: 37,
        pricePerDay: 36000,
        pricePerHour: 12000,
        location: 'Saly, Mbour',
        address: 'Saly, Mbour',
        images: hondaTrxImages,
        features: ['Moteur 450cc', 'Transmission manuelle 5 vitesses', 'Freins racing'],
        status: QuadStatus.ACTIVE,
        isAvailable: false,
        minRental: 2,
        maxRental: 72
      },
      {
        ownerId: owner1.id,
        title: 'Suzuki LTZ 400',
        description: 'Quad tout-terrain robuste avec moteur 400cc et transmission 4x4. Adapté aux terrains difficiles.',
        brand: 'Suzuki',
        model: 'LTZ 400',
        year: 2023,
        engine: '400cc',
        power: 32,
        pricePerDay: 30000,
        pricePerHour: 10000,
        location: 'Lac Rose, Dakar',
        address: 'Lac Rose, Dakar',
        images: suzukiLtzImages,
        features: ['Moteur 400cc', 'Transmission 4x4', 'Protection carter'],
        status: QuadStatus.ACTIVE,
        isAvailable: true,
        minRental: 1,
        maxRental: 120
      },
      {
        ownerId: owner1.id,
        title: 'Kawasaki KFX 450R',
        description: 'Quad sportif avec transmission CVT automatique. Conçu pour la performance.',
        brand: 'Kawasaki',
        model: 'KFX 450R',
        year: 2024,
        engine: '450cc',
        power: 38,
        pricePerDay: 42000,
        pricePerHour: 14000,
        location: 'Almadies, Dakar',
        address: 'Almadies, Dakar',
        images: kawasakiKfxImages,
        features: ['Moteur 450cc', 'Transmission CVT automatique', 'Mode sport et éco'],
        status: QuadStatus.ACTIVE,
        isAvailable: true,
        minRental: 1,
        maxRental: 96
      },
      {
        ownerId: owner2.id,
        title: 'Polaris Sportsman 500',
        description: 'Quad utilitaire robuste pour le travail et les loisirs. Capacité de remorquage élevée.',
        brand: 'Polaris',
        model: 'Sportsman 500',
        year: 2022,
        engine: '500cc',
        power: 40,
        pricePerDay: 33000,
        pricePerHour: 11000,
        location: 'Lac Rose, Dakar',
        address: 'Lac Rose, Dakar',
        images: polarisImages,
        features: ['Moteur 500cc', 'Transmission 4x4 avec différentiel', 'Remorque 350kg'],
        status: QuadStatus.PENDING_VALIDATION,
        isAvailable: false,
        minRental: 4,
        maxRental: 168
      },
      {
        ownerId: owner2.id,
        title: 'Yamaha YFZ 450R',
        description: 'Version racing de la gamme Yamaha avec moteur haute performance.',
        brand: 'Yamaha',
        model: 'YFZ 450R',
        year: 2024,
        engine: '450cc',
        power: 41,
        pricePerDay: 39000,
        pricePerHour: 13000,
        location: 'Saly, Mbour',
        address: 'Saly, Mbour',
        images: yamahaYfzImages,
        features: ['Moteur 450cc haute performance', 'Transmission manuelle racing', 'Suspensions compétition'],
        status: QuadStatus.ACTIVE,
        isAvailable: true,
        minRental: 2,
        maxRental: 48
      }
    ];

    const createdQuads = [];
    for (const quadData of quadsData) {
      const quad = await prisma.quad.create({ data: quadData });
      createdQuads.push(quad);
    }

    // Create reservations
    console.log('📅 Creating reservations...');
    const quad2 = createdQuads.find(q => q.title === 'Honda TRX 450R');
    const quad1 = createdQuads.find(q => q.title === 'Yamaha Raptor 700');

    if (quad2 && client1) {
      await prisma.reservation.create({
        data: {
          clientId: client1.id,
          ownerId: owner2.id,
          quadId: quad2.id,
          startDate: new Date('2024-12-15T09:00:00Z'),
          endDate: new Date('2024-12-20T18:00:00Z'),
          duration: 129,
          totalPrice: 180000,
          status: ReservationStatus.ACCEPTED,
          message: 'Location pour vacances en famille',
          clientNotes: 'Première fois que je loue un quad!'
        }
      });
    }

    if (quad1 && client1) {
      await prisma.reservation.create({
        data: {
          clientId: client1.id,
          ownerId: owner1.id,
          quadId: quad1.id,
          startDate: new Date('2024-12-25T10:00:00Z'),
          endDate: new Date('2024-12-25T16:00:00Z'),
          duration: 6,
          totalPrice: 90000,
          status: ReservationStatus.PENDING,
          message: 'Balade dominicale avec des amis'
        }
      });
    }

    // Count results
    const userCount = await prisma.user.count();
    const quadCount = await prisma.quad.count();
    const reservationCount = await prisma.reservation.count();

    console.log('✅ Database seeded successfully!');
    console.log(`👤 Created ${userCount} users`);
    console.log(`🏍️ Created ${quadCount} quads`);
    console.log(`📅 Created ${reservationCount} reservations`);

  } catch (error) {
    console.error('❌ Error during seeding:', error);
    throw error;
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });