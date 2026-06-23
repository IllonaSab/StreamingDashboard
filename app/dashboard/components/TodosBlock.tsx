import { delay } from "../lib/delay";
import { cardStyle, titleStyle, colors } from "../lib/styles";

// Type précis pour un todo
type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

async function getTodos(): Promise<Todo[]> {
  await delay(3000); // simule 3s de latence réseau -> + lent
  // ce bloc doit s'afficher en dernier (~3s), sans bloquer
  // les 3 autres qui arrivent avant lui.

  const res = await fetch(
    "https://jsonplaceholder.typicode.com/todos?userId=1"
  );
  if (!res.ok) {
    throw new Error("Impossible de charger les todos");
  }
  return res.json();
}

export default async function TodosBlock() {
  const todos = await getTodos();

  return (
    <div style={cardStyle(colors.todos)}>
      <h2 style={titleStyle}>Todos ({todos.length})</h2>
      <ul
        style={{
          margin: 0,
          padding: 0,
          listStyle: "none",
          display: "grid",
          gap: "0.5rem",
        }}
      >
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: "0.5rem",
              fontSize: "0.92rem",
              color: todo.completed ? colors.muted : colors.text,
            }}
          >
            <span
              style={{
                fontSize: "0.7rem",
                fontWeight: 600,
                padding: "0.1rem 0.45rem",
                borderRadius: "999px",
                whiteSpace: "nowrap",
                background: todo.completed ? "#ecfdf3" : "#f3f0fb",
                color: todo.completed ? "#15803d" : colors.todos,
              }}
            >
              {todo.completed ? "Fait" : "À faire"}
            </span>
            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
              }}
            >
              {todo.title}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}