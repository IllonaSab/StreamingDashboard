import { delay } from "../lib/delay";
import { cardStyle, titleStyle, listStyle, colors } from "../lib/styles";

// On définit un type précis pour un commentaire
type Comment = {
  id: number;
  body: string;
};

async function getComments(): Promise<Comment[]> {
  await delay(1500); 
  // ERREUR VOLONTAIRE --> échec de fetch
  throw new Error("Le service des commentaires est indisponible");
}

export default async function CommentsBlock() {
// Seul ce bloc attend. Les autres blocs ne sont pas bloqués.
  const comments = await getComments();

  return (
    <div style={cardStyle(colors.comments)}>
      <h2 style={titleStyle}>Commentaires ({comments.length})</h2>
      <ul style={listStyle}>
        {comments.map((comment) => (
          <li key={comment.id}>{comment.body}</li>
        ))}
      </ul>
    </div>
  );
}