import { useTheme } from "../context/ThemeContext";

const NAV_LINKS = ["Home", "About", "Contact"];

export default function Navbar({ activePage, setActivePage }) {
  const { darkMode, toggleDark } = useTheme();

  return (
    <nav style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "18px 36px",
      borderBottom: `1px solid ${darkMode ? "#2d1f3d" : "#f0e8f7"}`,
      background: darkMode ? "#1a0a2e" : "#fff",
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}
        onClick={() => setActivePage("Home")}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: "#5b21b6",
          display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
            <polyline points="16 7 22 7 22 13" />
          </svg>
        </div>
        <span style={{
          fontFamily: "'Georgia', serif", fontWeight: 700,
          fontSize: 20, color: darkMode ? "#f3e8ff" : "#1a1a2e",
        }}>Wave</span>
      </div>

      {/* Links */}
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        {NAV_LINKS.map((link) => (
          <button key={link}
            style={{
              background: activePage === link ? "#f3e8ff" : "none",
              border: "none", cursor: "pointer",
              fontSize: 15,
              color: activePage === link ? "#5b21b6" : darkMode ? "#c4b5fd" : "#4b5563",
              padding: "6px 14px", borderRadius: 8,
              fontFamily: "'Georgia', serif",
              fontWeight: activePage === link ? 600 : 400,
            }}
            onClick={() => setActivePage(link)}
          >{link}</button>
        ))}
        {/* Dark mode toggle */}
        <button onClick={toggleDark} style={{
          marginLeft: 8, background: darkMode ? "#3b1a6e" : "#f3e8ff",
          border: "none", borderRadius: 8, padding: "6px 12px",
          cursor: "pointer", fontSize: 16,
        }}>
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>
    </nav>
  );
}
