import { AppError } from './AppError';

/**
 * Erreur 409 - Conflit (ex: ressource déjà existante)
 */
export class ConflictError extends AppError {
  constructor(message: string) {
    super(409, message);
  }
}
