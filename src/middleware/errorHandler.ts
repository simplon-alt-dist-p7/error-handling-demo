import type { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors';

/**
 * Middleware centralisé de gestion d'erreurs
 * DOIT être placé APRÈS toutes les routes dans index.ts
 */
export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Si c'est une AppError (erreur gérée)
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: 'error',
      statusCode: err.statusCode,
      message: err.message,
      timestamp: new Date().toISOString(),
      path: req.url,
      // En dev, on envoie la stack trace
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
  }

  // Si c'est une erreur inconnue (bug)
  console.error('💥 ERREUR NON GÉRÉE:', err);

  return res.status(500).json({
    status: 'error',
    statusCode: 500,
    message: 'Une erreur interne est survenue',
    timestamp: new Date().toISOString(),
    path: req.url,
    ...(process.env.NODE_ENV === 'development' && {
      stack: err.stack,
      details: err.message
    })
  });
};
