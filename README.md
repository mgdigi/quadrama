# QuadraMa - Plateforme de Location de Quads

## 🏍️ Vue d'ensemble

QuadraMa est une plateforme de location de quads entre propriétaires professionnels et clients, développée avec Next.js, TypeScript, Prisma, MongoDB et Pusher pour la messagerie temps réel.

## 🛠️ Stack Technique

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Base de données**: MongoDB avec Prisma ORM
- **Authentification**: JWT avec bcrypt
- **Validation**: Zod
- **Messagerie temps réel**: Pusher
- **Sécurité**: Helmet, CORS, Rate Limiting
- **Upload d'images**: Cloudinary

## 📁 Architecture du Projet

```
src/
├── app/                    # App Router pages et API routes
│   ├── api/               # Endpoints API
│   │   ├── auth/         # Authentification
│   │   ├── quads/        # Gestion des quads
│   │   └── reservations/ # Système de réservations
│   └── globals.css       # Styles globaux
├── components/            # Composants React réutilisables
├── contexts/             # Contextes React (auth, etc.)
├── hooks/                # Custom hooks
├── lib/                  # Utilitaires et configurations
├── middlewares/          # Middlewares de sécurité
├── models/               # Modèles de données
├── schemas/              # Schémas de validation Zod
├── services/             # Logique métier
│   ├── auth.ts           # Service d'authentification
│   ├── quadService.ts    # Gestion des quads
│   ├── reservationService.ts # Système de réservations
│   ├── pusherService.ts  # Messagerie temps réel
│   └── adminService.ts   # Espace administrateur
└── types/                # Types TypeScript

prisma/
├── schema.prisma         # Schéma de base de données
└── seed.ts              # Données de test
```

## 👥 Rôles et Permissions

### CLIENT
- Inscription/connexion
- Consultation des quads disponibles
- Création de demandes de réservation
- Gestion de ses réservations
- Messagerie avec les propriétaires
- Annulation de réservations (sous conditions)

### OWNER (Propriétaire)
- Toutes les permissions CLIENT
- Création/modification/suppression de quads
- Gestion des demandes de réservation (accepter/refuser)
- Réponse aux messages clients
- Consultation des revenus

### ADMIN
- Toutes les permissions
- Gestion des utilisateurs (suspendre/activer/ban)
- Validation des quads
- Consultation de toutes les réservations
- Statistiques globales de la plateforme

## 🔐 Authentification & Sécurité

### Middlewares de Sécurité
- **Rate Limiting**: Limite les requêtes par IP
- **CORS**: Configuration des origins autorisés
- **Helmet**: Protection contre les attaques XSS, CSRF
- **Validation**: Validation stricte des données avec Zod
- **JWT**: Tokens d'authentification sécurisés

### Endpoints d'Authentification

```typescript
POST /api/auth/register/client     // Inscription client
POST /api/auth/register/owner      // Inscription propriétaire
POST /api/auth/login               // Connexion
POST /api/auth/admin/login         // Connexion admin
```

## 🛵 Gestion des Quads

### Modèle Quad
```typescript
{
  id: string
  ownerId: string
  title: string
  description: string
  brand: string
  model: string
  year: number
  engine: string
  power: number
  pricePerDay: number
  pricePerHour?: number
  location: string
  address?: string
  latitude?: number
  longitude?: number
  images: string[]
  features: string[]
  status: 'ACTIVE' | 'INACTIVE' | 'PENDING_VALIDATION' | 'REJECTED'
  isAvailable: boolean
  minRental: number
  maxRental?: number
}
```

### Endpoints Quads
```typescript
GET  /api/quads                     // Liste des quads avec filtres
GET  /api/quads/[id]                // Détails d'un quad
POST /api/quads                     // Créer un quad (OWNER)
PUT  /api/quads/[id]                // Modifier un quad (OWNER)
DELETE /api/quads/[id]              // Supprimer un quad (OWNER)
```

## 📋 Système de Réservations

### Cycle de vie d'une réservation
1. **PENDING**: Demande créée par le client
2. **ACCEPTED**: Acceptée par le propriétaire
3. **REJECTED**: Refusée par le propriétaire
4. **CANCELLED**: Annulée par le client
5. **COMPLETED**: Réservation terminée

### Endpoints Réservations
```typescript
POST   /api/reservations            // Créer une réservation
PUT    /api/reservations/[id]/accept   // Accepter (OWNER)
PUT    /api/reservations/[id]/reject   // Refuser (OWNER)
PUT    /api/reservations/[id]/cancel   // Annuler (CLIENT)
GET    /api/reservations/client       // Réservations client
GET    /api/reservations/owner        // Réservations propriétaire
```

## 💬 Messagerie Temps Réel (Pusher)

### Événements en temps réel
- `new-message`: Nouveau message dans une conversation
- `new-reservation`: Nouvelle demande de réservation
- `reservation-status`: Changement de statut de réservation

### Configuration Pusher
```typescript
// .env.local
PUSHER_APP_ID=your-app-id
PUSHER_KEY=your-key
PUSHER_SECRET=your-secret
PUSHER_CLUSTER=eu
```

## 🏛️ Espace Administrateur

### Endpoints Admin
```typescript
GET    /api/admin/users             // Gestion des utilisateurs
PUT    /api/admin/users/[id]/status // Modifier statut utilisateur
GET    /api/admin/quads             // Gestion des quads
PUT    /api/admin/quads/[id]/status // Valider/rejeter quad
GET    /api/admin/reservations      // Toutes les réservations
GET    /api/admin/stats             // Statistiques globales
```

## 📊 Base de Données

### Collections MongoDB
- **users**: Utilisateurs (CLIENT, OWNER, ADMIN)
- **quads**: Quads en location
- **reservations**: Demandes et réservations
- **conversations**: Conversations entre clients et propriétaires
- **messages**: Messages des conversations

### Relations
- User → Quads (ownerId)
- User → Reservations (clientId, ownerId)
- Reservation → Conversation
- Conversation → Messages

## 🚀 Installation et Configuration

### Prérequis
- Node.js 18+
- MongoDB
- Compte Pusher
- Compte Cloudinary (optionnel)

### Installation
```bash
# Cloner le projet
git clone <repository-url>
cd quadrama

# Installer les dépendances
npm install

# Configurer les variables d'environnement
cp .env.exemple .env.local

# Générer le client Prisma
npm run prisma:generate

# Appliquer le schéma à la base de données
npm run prisma:push

# Peupler avec des données de test
npm run prisma:seed
```

### Variables d'Environnement
```env
# Base de données
DATABASE_URL=mongodb://username:password@localhost:27017/quadrama

# JWT
JWT_SECRET=your-jwt-secret-key
JWT_EXPIRES_IN=1d

# Pusher
PUSHER_APP_ID=your-pusher-app-id
PUSHER_KEY=your-pusher-key
PUSHER_SECRET=your-pusher-secret
PUSHER_CLUSTER=eu

# Cloudinary (optionnel)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Sécurité
CORS_ORIGIN=http://localhost:3000
RATE_LIMIT_MAX=100
RATE_LIMIT_WINDOW=900000
```

## 🧪 Données de Test

Le seed crée automatiquement :
- **Admin**: admin@quadrama.com / admin123
- **Propriétaire**: owner@quadrama.com / owner123  
- **Client**: client@quadrama.com / client123
- 2 quads de test
- 2 réservations de test
- 1 conversation avec messages

## 📱 Utilisation

### Démarrer le serveur de développement
```bash
npm run dev
```

### Tests API
Utilisez les endpoints pour tester les fonctionnalités :
- Authentification des différents rôles
- Création et gestion des quads
- Système de réservations
- Messagerie en temps réel
- Interface administrateur

## 🔒 Sécurité

- **Hachage des mots de passe** avec bcrypt (12 rounds)
- **Validation stricte** des données d'entrée avec Zod
- **Rate limiting** pour prévenir les attaques DoS
- **Sanitisation** des données pour éviter les injections
- **Headers de sécurité** avec Helmet
- **CORS** configuré pour les origins autorisés

## 📈 Fonctionnalités Avancées

- **Géolocalisation** des quads
- **Filtres avancés** pour la recherche
- **Notifications push** en temps réel
- **Gestion des images** avec Cloudinary
- **Statistiques détaillées** pour les administrateurs
- **API REST** complète et documentée

## 🤝 Contribution

Pour contribuer au projet :
1. Fork le repository
2. Créer une branche feature
3. Committer les changements
4. Pousser vers la branche
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT.

---

**QuadraMa** - La plateforme moderne pour la location de quads entre particuliers et professionnels.
