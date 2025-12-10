import { z } from 'zod';

export const quadSchema = z.object({
  title: z.string().min(3, 'Le titre doit contenir au moins 3 caractères').max(200),
  description: z.string().min(10, 'La description doit contenir au moins 10 caractères'),
  brand: z.string().min(2, 'La marque est requise'),
  model: z.string().min(2, 'Le modèle est requis'),
  year: z.number().int().min(1900).max(new Date().getFullYear() + 1),
  engine: z.string().min(1, 'Le type de moteur est requis'),
  power: z.number().int().min(1, 'La puissance doit être positive'),
  pricePerDay: z.number().positive('Le prix par jour doit être positif'),
  pricePerHour: z.number().positive('Le prix par heure doit être positif').optional(),
  location: z.string().min(2, 'La localisation est requise'),
  address: z.string().optional(),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  images: z.array(z.string().url('URL d\'image invalide')).min(1, 'Au moins une image est requise'),
  features: z.array(z.string()).default([]),
  minRental: z.number().int().min(1).default(1),
  maxRental: z.number().int().min(1).optional()
});


export type QuadInput = z.infer<typeof quadSchema>;
