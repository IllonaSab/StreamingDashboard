                     -------------------- Streaming Dashboard NEXT --------------------

Illona Saboundjian

BUT : 
Dashboard analytique affichant 4 blocs de données indépendants : (utilisateurs, posts, todos, commentaires)
Chaque bloc s'affiche dès que ses données sont prêtes, sans bloquer les autres, grâce au streaming SSR de Next.js (App Router + React Suspense).

COMMANDE : 
npm install 
npm run dev

WEB : 
http://localhost:3000/dashboard

ARCHITECTURE :
app/dashboard/
  page.tsx              -> assemble les 4 blocs (Suspense + ErrorBoundary)
  lib/
    delay.ts              -> simule la latence réseau
    styles.ts              -> couleurs et styles partagés
  components/
    UsersBlock.tsx          -> fetch /users, délai 1s
    PostsBlock.tsx          -> fetch /posts (10 premiers), délai 2s
    TodosBlock.tsx          -> fetch /todos?userId=1, délai 3s
    CommentsBlock.tsx       -> fetch /comments?postId=1, délai 1.5s, erreur volontaire
    Skeletons.tsx           -> un skeleton personnalisé par bloc
    ErrorBoundary.tsx       -> isole les erreurs bloc par bloc

ERREUR SIMULEE : 
CommentsBlock échoue volontairement après son délai.

RÉSULTAT :
La page s'affiche immédiatement avec 4 skeletons.
~1s : bloc Utilisateurs.
~1.5s : bloc Commentaires (erreur affichée).
~2s : bloc Posts.
~3s : bloc Todos.
