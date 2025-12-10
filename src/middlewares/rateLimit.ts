// middlewares/rateLimit.ts
import rateLimit from 'express-rate-limit';

const createRateLimiter = (windowMs: number, max: number, message: string) => {
  return rateLimit({
    windowMs,
    max,
    message: {
      error: message,
      retryAfter: Math.ceil(windowMs / 1000)
    },
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
      res.status(429).json({
        error: message,
        retryAfter: Math.ceil(windowMs / 1000)
      });
    }
  });
};


export const authLimiter = createRateLimiter(
  15 * 60 * 1000, 
  5,
  'Trop de tentatives de connexion. Réessayez dans 15 minutes.'
);

export const generalLimiter = createRateLimiter(
  15 * 60 * 1000, 
  parseInt(process.env.RATE_LIMIT_MAX || '100'),
  'Trop de requêtes. Réessayez dans 15 minutes.'
);

export const registrationLimiter = createRateLimiter(
  60 * 60 * 1000, // 1 heure
  3, // 3 inscriptions par heure
  'Trop d\'inscriptions depuis cette IP. Réessayez dans une heure.'
);

export const reservationLimiter = createRateLimiter(
  60 * 1000, // 1 minute
  10, // 10 réservations par minute
  'Trop de réservations. Ralentissez s\'il vous plaît.'
);