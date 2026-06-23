// Aucun "use client" ici

import { delay } from "../lib/delay";
import { cardStyle, titleStyle, listStyle, colors } from "../lib/styles";

// Type précis pour un post
type Post = {
  id: number;
  title: string;
};

async function getPosts(): Promise<Post[]> {
  await delay(2000); // simule 2s de latence réseau

  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  if (!res.ok) {
    throw new Error("Impossible de charger les posts");
  }
  const posts: Post[] = await res.json();
  return posts.slice(0, 10); // on garde seulement les 10 premiers
}

export default async function PostsBlock() {
  const posts = await getPosts();

  return (
    <div style={cardStyle(colors.posts)}>
      <h2 style={titleStyle}>Posts ({posts.length})</h2>
      <ul style={listStyle}>
        {posts.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}