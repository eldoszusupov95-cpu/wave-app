import { useState } from "react";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import PostDetail from "./pages/PostDetail";

function AppContent() {
  const { darkMode } = useTheme();
  const [activePage, setActivePage] = useState("Home");
  const [selectedPost, setSelectedPost] = useState(null);

  return (
    <div style={{
      minHeight: "100vh",
      background: darkMode ? "#0d0520" : "#f0f2f5",
      display: "flex", alignItems: "flex-start",
      justifyContent: "center",
      padding: "30px 16px",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      transition: "background 0.3s",
    }}>
      <div style={{
        width: "100%", maxWidth: 960,
        background: darkMode ? "#13072a" : "#fff",
        borderRadius: 16,
        border: `2px solid ${darkMode ? "#3b1a6e" : "#4a1d6e"}`,
        boxShadow: darkMode
          ? "0 8px 40px rgba(0,0,0,0.5)"
          : "0 8px 40px rgba(74,29,110,0.10)",
        overflow: "hidden",
        transition: "background 0.3s, border-color 0.3s",
      }}>
        <Navbar activePage={activePage} setActivePage={setActivePage} />
        <div style={{ padding: "0 36px 40px" }}>
          {activePage === "Home" && (
            <Home setActivePage={setActivePage} setSelectedPost={setSelectedPost} />
          )}
          {activePage === "About" && <About />}
          {activePage === "Contact" && <Contact />}
          {activePage === "PostDetail" && (
            <PostDetail post={selectedPost} setActivePage={setActivePage} />
          )}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
