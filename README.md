# 🎓 Démo Progressive - Gestion d'Erreurs et Logging

> Formation Simplon P7 - World News

Ce repo démontre **progressivement** comment améliorer la gestion d'erreurs dans une API Express.

---

## 📚 Branches Disponibles

Chaque branche représente une étape de l'évolution :

### 🔴 `step-1-basic` - LE PROBLÈME
**Ce qui ne va pas :**
- ❌ `console.error()` partout
- ❌ Codes HTTP inconsistants (toujours 500)
- ❌ Messages génériques ("Erreur serveur")
- ❌ Pas de middleware centralisé

**Tester :**
```bash
git checkout step-1-basic
npm install
npm run dev

# Tester les erreurs
curl http://localhost:3000/api/articles/999    # → 404 mais message vague
curl -X POST http://localhost:3000/api/articles -H "Content-Type: application/json" -d '{}'  # → 500 au lieu de 400
```

---

### 🟡 `step-2-error-classes` - CLASSES D'ERREURS
**Ajouts :**
- ✅ Classes `AppError`, `NotFoundError`, `ValidationError`
- ✅ Codes HTTP cohérents (404, 400, 500)
- ❌ Toujours pas de middleware centralisé

**Tester :**
```bash
git checkout step-2-error-classes
npm install
npm run dev

# Les erreurs ont maintenant des codes HTTP corrects
curl http://localhost:3000/api/articles/999    # → 404 avec NotFoundError
curl -X POST http://localhost:3000/api/articles -H "Content-Type: application/json" -d '{}'  # → 400 avec ValidationError
```

---

### 🟢 `step-3-middleware` - MIDDLEWARE CENTRALISÉ
**Ajouts :**
- ✅ Middleware `errorHandler` centralisé
- ✅ Controllers simplifiés (juste `next(error)`)
- ✅ Format JSON cohérent pour toutes les erreurs

**Tester :**
```bash
git checkout step-3-middleware
npm install
npm run dev

# Format JSON cohérent
curl http://localhost:3000/api/articles/999
# {
#   "status": "error",
#   "statusCode": 404,
#   "message": "Article avec l'ID 999 introuvable",
#   "timestamp": "2026-01-22T..."
# }
```

---

### 🔵 `step-4-logger` - LOGGER SIMPLE
**Ajouts :**
- ✅ Logger simple avec timestamps
- ✅ Niveaux (error, warn, info, debug)
- ✅ Prêt pour migration Winston

**Tester :**
```bash
git checkout step-4-logger
npm install
npm run dev

# Les logs ont maintenant un format cohérent
# [2026-01-22T14:32:15.123Z] ERROR: {...}
```

---

### 🌟 `main` - VERSION COMPLÈTE
**Tous les ajouts ensemble :**
- ✅ Classes d'erreurs
- ✅ Middleware centralisé
- ✅ Logger structuré
- ✅ Tests curl inclus
- ✅ README complet

---

## 🚀 Installation

```bash
# Cloner le repo
git clone https://github.com/simplon-alt-dist-p7/error-handling-demo.git
cd error-handling-demo

# Installer les dépendances
npm install

# Copier le .env
cp .env.example .env

# Lancer en mode dev
npm run dev
```

---

## 🧪 Tests Manuels

### Tester GET (succès)
```bash
curl http://localhost:3000/api/articles
curl http://localhost:3000/api/articles/1
```

### Tester 404
```bash
curl http://localhost:3000/api/articles/999
```

### Tester 400 (validation)
```bash
curl -X POST http://localhost:3000/api/articles \
  -H "Content-Type: application/json" \
  -d '{}'
```

### Tester création (succès)
```bash
curl -X POST http://localhost:3000/api/articles \
  -H "Content-Type: application/json" \
  -d '{"title":"Nouvel article","content":"Contenu de test"}'
```

### Tester 409 (conflit)
```bash
curl -X POST http://localhost:3000/api/articles \
  -H "Content-Type: application/json" \
  -d '{"title":"Premier article","content":"Déjà existant"}'
```

### Tester UPDATE
```bash
curl -X PATCH http://localhost:3000/api/articles/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Titre modifié"}'
```

### Tester DELETE
```bash
curl -X DELETE http://localhost:3000/api/articles/2
```

---

## 📖 Comparaison Avant/Après

### ❌ AVANT (step-1-basic)

**Service :**
```typescript
if (!article) {
  console.error('Article non trouvé');
  return null;
}
```

**Controller :**
```typescript
catch (error) {
  console.error(error);
  res.status(500).json({ message: 'Erreur serveur' });
}
```

**Résultat :**
- Logs non structurés
- Codes HTTP inconsistants
- Messages génériques

---

### ✅ APRÈS (main)

**Service :**
```typescript
if (!article) {
  throw new NotFoundError(`Article avec l'ID ${id} introuvable`);
}
```

**Controller :**
```typescript
catch (error) {
  next(error);  // Le middleware s'occupe du reste
}
```

**Middleware :**
```typescript
export const errorHandler = (err, req, res, next) => {
  logger.error({ message: err.message, url: req.url });

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: 'error',
      statusCode: err.statusCode,
      message: err.message,
      timestamp: new Date().toISOString()
    });
  }

  // ...
};
```

**Résultat :**
- Logs structurés avec timestamps
- Codes HTTP corrects
- Messages clairs
- Centralisé et maintenable

---

## 🎯 Ce que vous apprenez

1. **Classes d'erreurs** : Typage fort des erreurs (404, 400, 500...)
2. **Middleware centralisé** : Un seul endroit pour gérer toutes les erreurs
3. **Séparation des responsabilités** :
   - Service = throw errors
   - Controller = catch + next(error)
   - Middleware = format JSON response
4. **Logger structuré** : Prêt pour Winston sans toucher au code
5. **Codes HTTP** : Respecter les standards REST

---

## 📝 Exercice

1. Checkout `step-1-basic`
2. Tester les endpoints avec curl
3. Identifier les problèmes
4. Passer à `step-2-error-classes`
5. Observer les améliorations
6. Continuer jusqu'à `main`

---

## 🔗 Ressources

- [Note Obsidian - Formation Complète](../4-references/41-notes/Formation%20-%20Gestion%20d'Erreurs%20et%20Logging%20Professionnel.md)
- [Express Error Handling](https://expressjs.com/en/guide/error-handling.html)
- [HTTP Status Codes](https://httpstatuses.com/)

---

*Créé pour la formation Simplon P7 - 2026-01-22*
