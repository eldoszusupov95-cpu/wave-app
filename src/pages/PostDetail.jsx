import { useTheme } from "../context/ThemeContext";

export default function PostDetail({ post, setActivePage }) {
  const { darkMode } = useTheme();

  if (!post) {
    setActivePage("Home");
    return null;
  }

  return (
    <div style={{ maxWidth: 680, margin: "0 auto", padding: "40px 0" }}>
      <button
        onClick={() => setActivePage("Home")}
        style={{
          background: "none", border: "none", cursor: "pointer",
          color: "#7c3aed", fontFamily: "sans-serif", fontSize: 14,
          marginBottom: 24, display: "flex", alignItems: "center", gap: 6,
        }}
      >
        ← Back to posts
      </button>

      {/* Banner */}
      <div style={{
        borderRadius: 16, background: post.imageBg,
        display: "flex", alignItems: "center", justifyContent: "center",
        height: 200, marginBottom: 28,
      }}>
        <img src={post.image} alt={post.category}
          style={{ height: 120, objectFit: "contain", filter: "drop-shadow(0 4px 16px rgba(0,0,0,0.2))" }} />
      </div>

      <span style={{
        fontSize: 12, fontWeight: 600, color: "#7c3aed",
        textTransform: "uppercase", letterSpacing: 1, fontFamily: "sans-serif"
      }}>{post.category}</span>

      <h1 style={{
        fontSize: 28, fontWeight: 700, lineHeight: 1.3,
        color: darkMode ? "#f3e8ff" : "#111827",
        fontFamily: "'Georgia', serif", margin: "12px 0 16px"
      }}>{post.title}</h1>

      {/* Author row */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
        <img src={post.authorAvatar} alt={post.author}
          style={{ width: 36, height: 36, borderRadius: "50%", border: "2px solid #e9d5ff" }}
          onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${post.author}&background=random`; }} />
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: darkMode ? "#c4b5fd" : "#374151", fontFamily: "sans-serif" }}>
            {post.author}
          </div>
          <div style={{ fontSize: 12, color: "#9ca3af", fontFamily: "sans-serif" }}>
            {post.date} · {post.readTime}
          </div>
        </div>
      </div>

      <p style={{
        fontSize: 16, lineHeight: 1.8,
        color: darkMode ? "#d1c4e9" : "#4b5563",
        fontFamily: "sans-serif"
      }}>{post.content}</p>
    </div>
  );
}
