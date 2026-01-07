import React, { useState } from "react";

function ThemeToggle() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

const themeStyle = {
  backgroundColor: isDarkMode ? "#333" : "#fff",
  color: isDarkMode ? "#fff" : "#000",
  padding: "20px",
  minHeight: "100vh",
  width: "100%",
  boxSizing: "border-box"
};


  const buttonStyle = {
    padding: "10px 16px",
    backgroundColor: isDarkMode ? "#555" : "#ddd",
    color: isDarkMode ? "#fff" : "#000",
    border: "none",
    cursor: "pointer",
    borderRadius: "5px"
  };

  return (
    <div style={themeStyle}>
      <h3>{isDarkMode ? "Dark Mode" : "Light Mode"}</h3>
      <button onClick={toggleTheme} style={buttonStyle}>
        Toggle Theme
      </button>
    </div>
  );
}

export default ThemeToggle;
