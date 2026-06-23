// Aucun "use client", Aucun useEffect/fetch --> indépendant 

import { delay } from "../lib/delay";
import { cardStyle, titleStyle, listStyle, colors } from "../lib/styles";

// Type précis pour un utilisateur
type User = {
  id: number;
  name: string;
};

async function getUsers(): Promise<User[]> {
  await delay(1000); // simule 1s de latence réseau (+ rapide)

  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  if (!res.ok) {
    throw new Error("Impossible de charger les utilisateurs");
  }
  return res.json();
}

export default async function UsersBlock() {
  // seul ce bloc attend
  const users = await getUsers();

  return (
    <div style={cardStyle(colors.users)}>
      <h2 style={titleStyle}>Utilisateurs ({users.length})</h2>
      <ul style={listStyle}>
        {users.slice(0, 5).map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}