import type { Request, Response } from 'express';
import { articleService } from '../services/article.service';
import { AppError } from '../errors';

export class ArticleController {
  // GET /api/articles
  async getAll(req: Request, res: Response) {
    try {
      const articles = await articleService.getAllArticles();
      res.status(200).json(articles);
    } catch (error) {
      // ⚠️ Encore pas de middleware centralisé, mais au moins on gère AppError
      if (error instanceof AppError) {
        return res.status(error.statusCode).json({
          status: 'error',
          statusCode: error.statusCode,
          message: error.message
        });
      }
      console.error(error);
      res.status(500).json({ status: 'error', message: 'Erreur serveur' });
    }
  }

  // GET /api/articles/:id
  async getById(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id, 10);
      const article = await articleService.getArticleById(id);

      res.status(200).json(article);
    } catch (error) {
      if (error instanceof AppError) {
        return res.status(error.statusCode).json({
          status: 'error',
          statusCode: error.statusCode,
          message: error.message
        });
      }
      console.error(error);
      res.status(500).json({ status: 'error', message: 'Erreur serveur' });
    }
  }

  // POST /api/articles
  async create(req: Request, res: Response) {
    try {
      const article = await articleService.createArticle(req.body);
      res.status(201).json(article);
    } catch (error) {
      // ✅ Maintenant les erreurs 400 et 409 ont les bons codes HTTP !
      if (error instanceof AppError) {
        return res.status(error.statusCode).json({
          status: 'error',
          statusCode: error.statusCode,
          message: error.message
        });
      }
      console.error(error);
      res.status(500).json({ status: 'error', message: 'Erreur serveur' });
    }
  }

  // PATCH /api/articles/:id
  async update(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id, 10);
      const article = await articleService.updateArticle(id, req.body);

      res.status(200).json(article);
    } catch (error) {
      if (error instanceof AppError) {
        return res.status(error.statusCode).json({
          status: 'error',
          statusCode: error.statusCode,
          message: error.message
        });
      }
      console.error(error);
      res.status(500).json({ status: 'error', message: 'Erreur serveur' });
    }
  }

  // DELETE /api/articles/:id
  async delete(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id, 10);
      await articleService.deleteArticle(id);

      res.status(204).send();
    } catch (error) {
      if (error instanceof AppError) {
        return res.status(error.statusCode).json({
          status: 'error',
          statusCode: error.statusCode,
          message: error.message
        });
      }
      console.error(error);
      res.status(500).json({ status: 'error', message: 'Erreur serveur' });
    }
  }
}

export const articleController = new ArticleController();
