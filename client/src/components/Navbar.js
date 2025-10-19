import React from "react";

function Navbar({ theme, setTheme }) {
  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <nav
      style={{
        background: theme === "dark" ? "#24292e" : "#f0f0f0",
        color: theme === "dark" ? "#fff" : "#000",
      }}
    >
      <h2>CipherStudio</h2>
      <button
        onClick={toggleTheme}
        style={{
          background: "none",
          border: "1px solid",
          borderColor: theme === "dark" ? "#fff" : "#000",
          color: theme === "dark" ? "#fff" : "#000",
          padding: "6px 12px",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        {theme === "dark" ? "🌞 Light Mode" : "🌙 Dark Mode"}
      </button>
    </nav>
  );
}

export default Navbar;
