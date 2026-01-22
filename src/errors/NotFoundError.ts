import { AppError } from './AppError';

/**
 * Erreur 404 - Ressource introuvable
 */
export class NotFoundError extends AppError {
  constructor(message: string = "Ressource non trouvée") {
    super(404, message);
  }
}
