// Pas de "use client"

// Une simple barre en cours de chargement.
function Bar({ width = "100%" }: { width?: string }) {
  return (
    <div
      style={{
        width,
        height: "12px",
        borderRadius: "4px",
        background: "#e2e2e2",
        marginBottom: "8px",
      }}
    />
  );
}

const cardStyle: React.CSSProperties = {
  border: "1px solid #ddd",
  borderRadius: "8px",
  padding: "1rem",
};

// Skeleton loaders personnalisés par bloc
export function UsersSkeleton() {
  return (
    <div style={cardStyle}>
      <strong>Utilisateurs (chargement...)</strong>
      <div style={{ marginTop: "0.75rem" }}>
        <Bar width="60%" />
        <Bar width="50%" />
        <Bar width="55%" />
      </div>
    </div>
  );
}

export function PostsSkeleton() {
  return (
    <div style={cardStyle}>
      <strong>Posts (chargement...)</strong>
      <div style={{ marginTop: "0.75rem" }}>
        <Bar width="90%" />
        <Bar width="80%" />
        <Bar width="85%" />
      </div>
    </div>
  );
}

export function TodosSkeleton() {
  return (
    <div style={cardStyle}>
      <strong>Todos (chargement...)</strong>
      <div style={{ marginTop: "0.75rem" }}>
        <Bar width="40%" />
        <Bar width="65%" />
      </div>
    </div>
  );
}

export function CommentsSkeleton() {
  return (
    <div style={cardStyle}>
      <strong>Commentaires (chargement...)</strong>
      <div style={{ marginTop: "0.75rem" }}>
        <Bar width="70%" />
        <Bar width="60%" />
      </div>
    </div>
  );
}
