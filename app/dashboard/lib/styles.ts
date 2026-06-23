export const colors = {
  bg: "#f7f8fa",
  cardBg: "#ffffff",
  border: "#e5e7eb",
  text: "#111827",
  muted: "#6b7280",
  users: "#2563eb",
  posts: "#16a34a",
  todos: "#9333ea",
  comments: "#dc2626",
};

export function cardStyle(accent: string): React.CSSProperties {
  return {
    background: colors.cardBg,
    border: `1px solid ${colors.border}`,
    borderLeft: `4px solid ${accent}`,
    borderRadius: "10px",
    padding: "1.25rem 1.5rem",
    boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
  };
}

export const titleStyle: React.CSSProperties = {
  margin: "0 0 0.75rem 0",
  fontSize: "1.05rem",
  fontWeight: 600,
  color: colors.text,
};

export const listStyle: React.CSSProperties = {
  margin: 0,
  paddingLeft: "1.1rem",
  display: "grid",
  gap: "0.4rem",
  color: colors.text,
  fontSize: "0.92rem",
};
