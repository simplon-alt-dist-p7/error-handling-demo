import type { Request, Response } from 'express';
import { articleService } from '../services/article.service';

export class ArticleController {
  // GET /api/articles
  async getAll(req: Request, res: Response) {
    try {
      const articles = await articleService.getAllArticles();
      res.status(200).json(articles);
    } catch (error) {
      // ❌ PROBLÈME : Gestion d'erreur inconsistante
      console.error(error);
      res.status(500).json({ message: 'Erreur serveur' });
    }
  }

  // GET /api/articles/:id
  async getById(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id, 10);
      const article = await articleService.getArticleById(id);

      if (!article) {
        // ❌ PROBLÈME : Code HTTP parfois 404, parfois 500
        return res.status(404).json({ message: 'Article non trouvé' });
      }

      res.status(200).json(article);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Erreur serveur' });
    }
  }

  // POST /api/articles
  async create(req: Request, res: Response) {
    try {
      const article = await articleService.createArticle(req.body);
      res.status(201).json(article);
    } catch (error: any) {
      // ❌ PROBLÈME : Toutes les erreurs retournent 500, même les erreurs de validation
      console.error(error);
      res.status(500).json({ message: error.message || 'Erreur serveur' });
    }
  }

  // PATCH /api/articles/:id
  async update(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id, 10);
      const article = await articleService.updateArticle(id, req.body);

      if (!article) {
        return res.status(404).json({ message: 'Article non trouvé' });
      }

      res.status(200).json(article);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Erreur serveur' });
    }
  }

  // DELETE /api/articles/:id
  async delete(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id, 10);
      const success = await articleService.deleteArticle(id);

      if (!success) {
        return res.status(404).json({ message: 'Article non trouvé' });
      }

      res.status(204).send();
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Erreur serveur' });
    }
  }
}

export const articleController = new ArticleController();
