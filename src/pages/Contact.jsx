import { useState } from "react";
import { useTheme } from "../context/ThemeContext";

export default function Contact() {
  const { darkMode } = useTheme();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const inputStyle = {
    padding: "12px 16px", borderRadius: 10,
    border: `1.5px solid ${darkMode ? "#3b1a6e" : "#e5e7eb"}`,
    fontSize: 15, fontFamily: "sans-serif", outline: "none",
    width: "100%", boxSizing: "border-box",
    background: darkMode ? "#1e0f35" : "#fff",
    color: darkMode ? "#f3e8ff" : "#111827",
  };

  return (
    <div style={{ maxWidth: 520, margin: "0 auto", padding: "48px 0" }}>
      <h2 style={{
        fontSize: 28, fontWeight: 700, fontFamily: "'Georgia', serif",
        color: darkMode ? "#f3e8ff" : "#111827", marginBottom: 24
      }}>Contact</h2>

      {sent ? (
        <div style={{
          padding: "16px 20px", background: "#f0fdf4",
          border: "1px solid #bbf7d0", borderRadius: 10,
          color: "#166534", fontSize: 15, fontFamily: "sans-serif"
        }}>
          ✅ Message sent! Thanks for reaching out.
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <input
            style={inputStyle}
            placeholder="Your name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            style={inputStyle}
            placeholder="Your email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <textarea
            style={{ ...inputStyle, height: 120, resize: "vertical" }}
            placeholder="Your message"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
          <button
            onClick={() => setSent(true)}
            style={{
              padding: "12px 28px", background: "#5b21b6", color: "#fff",
              border: "none", borderRadius: 10, fontSize: 15, fontWeight: 600,
              cursor: "pointer", fontFamily: "sans-serif", alignSelf: "flex-start",
            }}
          >
            Send Message
          </button>
        </div>
      )}
    </div>
  );
}
