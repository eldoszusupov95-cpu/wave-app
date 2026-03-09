import { useState } from "react";
import { useTheme } from "../context/ThemeContext";

export default function PostCard({ post, onClick }) {
  const [hovered, setHovered] = useState(false);
  const { darkMode } = useTheme();

  return (
    <div
      onClick={() => onClick && onClick(post)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        borderRadius: 12,
        border: `1px solid ${darkMode ? "#2d1f3d" : "#f0e8f7"}`,
        overflow: "hidden",
        background: darkMode ? "#1e0f35" : "#fff",
        cursor: "pointer",
        transition: "box-shadow 0.25s, transform 0.25s",
        boxShadow: hovered
          ? "0 8px 32px rgba(91,33,182,0.18)"
          : "0 2px 8px rgba(0,0,0,0.05)",
        transform: hovered ? "translateY(-2px)" : "none",
      }}
    >
      {/* Image */}
      <div style={{
        width: 200, minWidth: 200,
        background: post.imageBg,
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 20,
      }}>
        <img src={post.image} alt={post.category}
          style={{ width: 120, height: 80, objectFit: "contain",
            filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.15))" }} />
      </div>

      {/* Content */}
      <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 8 }}>
        <span style={{
          fontSize: 12, fontWeight: 600, color: "#7c3aed",
          textTransform: "uppercase", letterSpacing: 1, fontFamily: "sans-serif"
        }}>{post.category}</span>
        <h3 style={{
          fontSize: 18, fontWeight: 700,
          color: darkMode ? "#f3e8ff" : "#111827",
          margin: 0, lineHeight: 1.4, fontFamily: "'Georgia', serif"
        }}>{post.title}</h3>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
          <img src={post.authorAvatar} alt={post.author}
            style={{ width: 28, height: 28, borderRadius: "50%", objectFit: "cover", border: "1.5px solid #e9d5ff" }}
            onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${post.author}&background=random`; }} />
          <span style={{ fontSize: 13, color: darkMode ? "#c4b5fd" : "#374151", fontFamily: "sans-serif" }}>
            {post.author},
          </span>
          <span style={{ fontSize: 12, color: "#9ca3af", fontFamily: "sans-serif" }}>
            {post.date} · {post.readTime}
          </span>
        </div>
      </div>
    </div>
  );
}
