import { AppError } from './AppError';

/**
 * Erreur 400 - Validation échouée
 */
export class ValidationError extends AppError {
  constructor(message: string) {
    super(400, message);
  }
}
