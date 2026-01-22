import type { Article, CreateArticleDTO, UpdateArticleDTO } from '../types/article.types';
import { NotFoundError, ValidationError, ConflictError } from '../errors';
import { logger } from '../config/logger';

// Fausse base de données en mémoire
let articles: Article[] = [
  { id: 1, title: 'Premier article', content: 'Contenu du premier article', createdAt: new Date() },
  { id: 2, title: 'Deuxième article', content: 'Contenu du deuxième article', createdAt: new Date() },
];

let nextId = 3;

export class ArticleService {
  // Récupérer tous les articles
  async getAllArticles(): Promise<Article[]> {
    return articles;
  }

  // Récupérer un article par ID
  async getArticleById(id: number): Promise<Article> {
    // ✅ Validation avec erreur claire
    if (!id || id < 1) {
      throw new ValidationError('ID invalide');
    }

    const article = articles.find(a => a.id === id);

    if (!article) {
      throw new NotFoundError(`Article avec l'ID ${id} introuvable`);
    }

    return article;
  }

  // Créer un article
  async createArticle(data: CreateArticleDTO): Promise<Article> {
    // ✅ Validation avec erreurs claires
    if (!data.title || data.title.trim().length === 0) {
      throw new ValidationError('Le titre est obligatoire');
    }

    if (!data.content || data.content.trim().length === 0) {
      throw new ValidationError('Le contenu est obligatoire');
    }

    // Vérifier doublon
    const existing = articles.find(a => a.title.toLowerCase() === data.title.toLowerCase());
    if (existing) {
      throw new ConflictError(`Un article avec le titre "${data.title}" existe déjà`);
    }

    const newArticle: Article = {
      id: nextId++,
      title: data.title.trim(),
      content: data.content.trim(),
      createdAt: new Date(),
    };

    articles.push(newArticle);
    logger.info(`Article créé : ID ${newArticle.id}`);
    return newArticle;
  }

  // Mettre à jour un article
  async updateArticle(id: number, data: UpdateArticleDTO): Promise<Article> {
    // ✅ Réutilise getArticleById qui throw déjà NotFoundError si besoin
    const article = await this.getArticleById(id);

    if (data.title) {
      article.title = data.title.trim();
    }

    if (data.content) {
      article.content = data.content.trim();
    }

    logger.info(`Article ${id} mis à jour`);
    return article;
  }

  // Supprimer un article
  async deleteArticle(id: number): Promise<void> {
    const index = articles.findIndex(a => a.id === id);

    if (index === -1) {
      throw new NotFoundError(`Article avec l'ID ${id} introuvable`);
    }

    articles.splice(index, 1);
    logger.info(`Article ${id} supprimé`);
  }
}

export const articleService = new ArticleService();
