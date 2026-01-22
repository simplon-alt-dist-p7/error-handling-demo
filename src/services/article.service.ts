import type { Article, CreateArticleDTO, UpdateArticleDTO } from '../types/article.types';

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
  async getArticleById(id: number): Promise<Article | null> {
    // ❌ PROBLÈME : Pas de validation, pas d'erreur claire
    if (!id || id < 1) {
      console.error('ID invalide');
      return null;
    }

    const article = articles.find(a => a.id === id);

    if (!article) {
      console.error(`Article ${id} non trouvé`);
      return null;
    }

    return article;
  }

  // Créer un article
  async createArticle(data: CreateArticleDTO): Promise<Article> {
    // ❌ PROBLÈME : Validation minimale
    if (!data.title) {
      console.error('Titre manquant');
      throw new Error('Le titre est obligatoire');
    }

    if (!data.content) {
      console.error('Contenu manquant');
      throw new Error('Le contenu est obligatoire');
    }

    // Vérifier doublon
    const existing = articles.find(a => a.title.toLowerCase() === data.title.toLowerCase());
    if (existing) {
      console.error(`Article "${data.title}" existe déjà`);
      throw new Error('Un article avec ce titre existe déjà');
    }

    const newArticle: Article = {
      id: nextId++,
      title: data.title,
      content: data.content,
      createdAt: new Date(),
    };

    articles.push(newArticle);
    console.log(`Article créé : ${newArticle.id}`);
    return newArticle;
  }

  // Mettre à jour un article
  async updateArticle(id: number, data: UpdateArticleDTO): Promise<Article | null> {
    const article = await this.getArticleById(id);

    if (!article) {
      console.error(`Article ${id} non trouvé pour mise à jour`);
      return null;
    }

    if (data.title) {
      article.title = data.title;
    }

    if (data.content) {
      article.content = data.content;
    }

    console.log(`Article ${id} mis à jour`);
    return article;
  }

  // Supprimer un article
  async deleteArticle(id: number): Promise<boolean> {
    const index = articles.findIndex(a => a.id === id);

    if (index === -1) {
      console.error(`Article ${id} non trouvé pour suppression`);
      return false;
    }

    articles.splice(index, 1);
    console.log(`Article ${id} supprimé`);
    return true;
  }
}

export const articleService = new ArticleService();
