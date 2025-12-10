// prisma/seed-mongo.ts - Seed alternatif utilisant MongoDB direct
import { MongoClient } from 'mongodb';
import bcrypt from 'bcryptjs';
import 'dotenv/config';

async function main() {
  console.log('🌱 Début du seeding avec MongoDB direct...');

  const client = new MongoClient('mongodb://mgdigi:Prophete10@localhost:27017/quadrama?authSource=admin&directConnection=true');
  
  try {
    await client.connect();
    console.log('✅ Connexion MongoDB réussie');

    const db = client.db('quadrama');
    const usersCollection = db.collection('users');
    const productsCollection = db.collection('products');

    // Vérifier les données existantes
    const existingUsers = await usersCollection.countDocuments();
    const existingProducts = await productsCollection.countDocuments();
    
    console.log(`📊 Données existantes: ${existingUsers} utilisateurs, ${existingProducts} produits`);

    if (existingUsers === 0 && existingProducts === 0) {
      console.log('🆕 Création des données de test...');
      
      // Hasher le mot de passe
      const hashedPassword = await bcrypt.hash('password123', 10);
      
      // Créer les utilisateurs
      const users = [
        {
          name: 'Admin User',
          email: 'admin@quadrama.com',
          password: hashedPassword,
          role: 'ADMIN',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          name: 'John Doe',
          email: 'john@example.com',
          password: hashedPassword,
          role: 'USER',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          name: 'Jane Smith',
          email: 'jane@example.com',
          password: hashedPassword,
          role: 'USER',
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      await usersCollection.insertMany(users);
      console.log(`✅ ${users.length} utilisateurs créés`);

      // Créer les produits
      const products = [
        {
          name: 'Laptop Pro 15',
          description: 'Ordinateur portable haute performance',
          price: 1299.99,
          stock: 15,
          category: 'Électronique',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          name: 'Smartphone X',
          description: 'Dernier modèle avec caméra 108MP',
          price: 899.99,
          stock: 30,
          category: 'Électronique',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          name: 'Casque Audio Premium',
          description: 'Réduction de bruit active',
          price: 299.99,
          stock: 50,
          category: 'Audio',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          name: 'Clavier Mécanique RGB',
          description: 'Switches Cherry MX',
          price: 149.99,
          stock: 25,
          category: 'Accessoires',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          name: 'Souris Gaming',
          description: '16000 DPI, ergonomique',
          price: 79.99,
          stock: 40,
          category: 'Accessoires',
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      await productsCollection.insertMany(products);
      console.log(`✅ ${products.length} produits créés`);
    } else {
      console.log('📋 Les données existent déjà, pas de création nécessaire.');
    }

    // Résumé final
    const finalUsers = await usersCollection.countDocuments();
    const finalProducts = await productsCollection.countDocuments();
    
    console.log('\n📊 Résumé final:');
    console.log(`   - Utilisateurs: ${finalUsers}`);
    console.log(`   - Produits: ${finalProducts}`);
    
    console.log('\n✨ Seeding terminé avec succès!');
    
    if (finalUsers > 0) {
      console.log('\n👤 Utilisateurs créés:');
      console.log(`   - admin@quadrama.com (ADMIN)`);
      console.log(`   - john@example.com (USER)`);
      console.log(`   - jane@example.com (USER)`);
      console.log(`   - Mot de passe pour tous: password123`);
    }
    
  } catch (error) {
    console.error('❌ Erreur lors du seeding:', error);
    process.exit(1);
  } finally {
    await client.close();
    console.log('🔌 Connexion fermée');
  }
}

main();