import { Router } from 'express';
import { articleController } from '../controllers/article.controller';

const router = Router();

// GET /api/articles - Récupérer tous les articles
router.get('/', (req, res) => articleController.getAll(req, res));

// GET /api/articles/:id - Récupérer un article par ID
router.get('/:id', (req, res) => articleController.getById(req, res));

// POST /api/articles - Créer un article
router.post('/', (req, res) => articleController.create(req, res));

// PATCH /api/articles/:id - Mettre à jour un article
router.patch('/:id', (req, res) => articleController.update(req, res));

// DELETE /api/articles/:id - Supprimer un article
router.delete('/:id', (req, res) => articleController.delete(req, res));

export default router;
