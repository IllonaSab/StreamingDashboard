# Streaming Dashboard — Next.js

Tableau de bord analytique avec 4 blocs de données indépendants : utilisateurs, posts, todos et commentaires.

Chaque bloc s’affiche dès que ses données sont prêtes, sans bloquer les autres. Cela repose sur le **streaming SSR** de Next.js (App Router + React Suspense).

## ✨ Ce que montre le projet

- Streaming SSR avec `Suspense` : chaque bloc se charge seul
- Composants serveur : pas de `"use client"`, pas de `useEffect`, pas de `fetch` côté client
- Un skeleton de chargement par bloc
- `ErrorBoundary` : une erreur reste isolée dans son bloc
- Latence réseau simulée pour visualiser le streaming

## 🛠️ Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Données de test : [JSONPlaceholder](https://jsonplaceholder.typicode.com)

## ⏱️ Comportement attendu

La page s’affiche tout de suite avec 4 skeletons. Les blocs apparaissent ensuite dans cet ordre :

| Délai | Bloc | Source |
| --- | --- | --- |
| ~1 s | Utilisateurs | `/users` |
| ~1,5 s | Commentaires | `/comments?postId=1` — **erreur volontaire** |
| ~2 s | Posts | `/posts` (10 premiers) |
| ~3 s | Todos | `/todos?userId=1` |

Le bloc Commentaires échoue exprès. L’erreur s’affiche dans son bloc, et les autres continuent de se charger.

## 📁 Architecture

```
app/dashboard/
├── page.tsx              Assemble les 4 blocs (Suspense + ErrorBoundary)
├── lib/
│   ├── delay.ts          Simule la latence réseau
│   └── styles.ts         Couleurs et styles partagés
└── components/
    ├── UsersBlock.tsx
    ├── PostsBlock.tsx
    ├── TodosBlock.tsx
    ├── CommentsBlock.tsx
    ├── Skeletons.tsx     Un skeleton par bloc
    └── ErrorBoundary.tsx Isole les erreurs bloc par bloc
```

## 🚀 Lancer le projet

Prérequis : Node.js et npm.

```bash
git clone https://github.com/IllonaSab/StreamingDashboard.git
cd StreamingDashboard
npm install
npm run dev
```

Ouvre http://localhost:3000/dashboard

## 📫 Contact

[LinkedIn](https://www.linkedin.com/in/illona-saboundjian/) · [GitHub](https://github.com/IllonaSab)
