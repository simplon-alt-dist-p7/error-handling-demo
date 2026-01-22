import type { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors';
import { logger } from '../config/logger';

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
    logger.error({
      type: 'AppError',
      statusCode: err.statusCode,
      message: err.message,
      url: req.url,
      method: req.method
    });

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
  logger.error({
    type: 'UnhandledError',
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method
  });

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
