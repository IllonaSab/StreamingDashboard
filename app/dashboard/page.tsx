import { Suspense } from "react";

import UsersBlock from "./components/UsersBlock";
import PostsBlock from "./components/PostsBlock";
import TodosBlock from "./components/TodosBlock";
import CommentsBlock from "./components/CommentsBlock";

import {  UsersSkeleton,  PostsSkeleton,  TodosSkeleton,  CommentsSkeleton,} from "./components/Skeletons";

import ErrorBoundary from "./components/ErrorBoundary";


export default function DashboardPage() {
  return (
    <main
  style={{
    maxWidth: "900px",
    margin: "0 auto",
    padding: "2rem 1rem",
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "1.5rem",
  }}
>
  <h1 style={{ gridColumn: "1 / -1" }}>Dashboard</h1>

{/*  BLOC 1 : Utilisateurs (1s)  */}
      <ErrorBoundary fallback={<p>Erreur sur le bloc Utilisateurs</p>}>
        <Suspense fallback={<UsersSkeleton />}>
          <UsersBlock />  {/*  Composant pour afficher les utilisateurs  */}
        </Suspense>
      </ErrorBoundary>

{/*   BLOC 2 : Posts (2s)   */}
      <ErrorBoundary fallback={<p>Erreur sur le bloc Posts</p>}>
        <Suspense fallback={<PostsSkeleton />}>
          <PostsBlock />  {/*  Composant pour afficher les posts  */}
        </Suspense>
      </ErrorBoundary>

{/*   BLOC 3 : Commentaires (1.5s) -> Erreur  */}
      <ErrorBoundary
        fallback={<p>Le service des commentaires est temporairement indisponible</p>}
      >
        <Suspense fallback={<CommentsSkeleton />}>
          <CommentsBlock /> {/*  Composant pour afficher les commentaires  */}
        </Suspense>
      </ErrorBoundary>


{/*   BLOC 4 : Todos (3s, le plus lent)   */}
      <ErrorBoundary fallback={<p>Erreur sur le bloc Todos</p>}>
        <Suspense fallback={<TodosSkeleton />}>
          <TodosBlock />  {/*  Composant pour afficher les todos  */}
        </Suspense>
      </ErrorBoundary>
    </main>
  );
}
