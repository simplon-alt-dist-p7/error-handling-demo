import type { Request, Response, NextFunction } from 'express';
import { articleService } from '../services/article.service';

export class ArticleController {
  // GET /api/articles
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const articles = await articleService.getAllArticles();
      res.status(200).json(articles);
    } catch (error) {
      next(error); // ✅ Laisse le middleware gérer l'erreur
    }
  }

  // GET /api/articles/:id
  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id, 10);
      const article = await articleService.getArticleById(id);

      res.status(200).json(article);
    } catch (error) {
      next(error);
    }
  }

  // POST /api/articles
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const article = await articleService.createArticle(req.body);
      res.status(201).json(article);
    } catch (error) {
      next(error);
    }
  }

  // PATCH /api/articles/:id
  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id, 10);
      const article = await articleService.updateArticle(id, req.body);

      res.status(200).json(article);
    } catch (error) {
      next(error);
    }
  }

  // DELETE /api/articles/:id
  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id, 10);
      await articleService.deleteArticle(id);

      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}

export const articleController = new ArticleController();
