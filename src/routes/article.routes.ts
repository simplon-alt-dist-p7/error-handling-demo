import { Router } from 'express';
import { articleController } from '../controllers/article.controller';

const router = Router();

// GET /api/articles - Récupérer tous les articles
router.get('/', (req, res, next) => articleController.getAll(req, res, next));

// GET /api/articles/:id - Récupérer un article par ID
router.get('/:id', (req, res, next) => articleController.getById(req, res, next));

// POST /api/articles - Créer un article
router.post('/', (req, res, next) => articleController.create(req, res, next));

// PATCH /api/articles/:id - Mettre à jour un article
router.patch('/:id', (req, res, next) => articleController.update(req, res, next));

// DELETE /api/articles/:id - Supprimer un article
router.delete('/:id', (req, res, next) => articleController.delete(req, res, next));

export default router;
