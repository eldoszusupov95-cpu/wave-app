import PostCard from "../components/PostCard";
import { posts } from "../data/posts";
import { useTheme } from "../context/ThemeContext";

export default function Home({ setActivePage, setSelectedPost }) {
  const { darkMode } = useTheme();

  const handlePostClick = (post) => {
    setSelectedPost(post);
    setActivePage("PostDetail");
  };

  return (
    <div>
      {/* Profile */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "40px 0 30px" }}>
        <div style={{ position: "relative", width: 100, height: 100, marginBottom: 16 }}>
          <div style={{
            position: "absolute", inset: -4, borderRadius: "50%",
            background: "linear-gradient(135deg, #e9d5ff, #c4b5fd)", zIndex: 0
          }} />
          <img
            src="https://api.dicebear.com/7.x/personas/svg?seed=Wade&backgroundColor=b6e3f4"
            alt="Wade Warren"
            style={{
              width: 100, height: 100, borderRadius: "50%",
              objectFit: "cover", position: "relative", zIndex: 1,
              border: "3px solid white", background: "#e5e7eb"
            }}
          />
        </div>
        <h2 style={{
          fontSize: 22, fontWeight: 700, margin: "0 0 6px",
          color: darkMode ? "#f3e8ff" : "#111827", fontFamily: "'Georgia', serif"
        }}>Wade Warren</h2>
        <p style={{ fontSize: 14, color: "#6b7280", margin: 0, fontFamily: "sans-serif" }}>
          Software developer at UK
        </p>
      </div>

      {/* Posts */}
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {posts.map((post) => (
          <PostCard key={post.id} post={post} onClick={handlePostClick} />
        ))}
      </div>
    </div>
  );
}
