import { useEffect, useState } from "react";
import "../styles/Settings.scss";

const Settings = () => {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");

  // Load theme from localStorage
  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div className="settings-page">
      <h2 className="settings-page__title">Theme Settings</h2>
      <div className="settings-page__cards">
        <button
          type="button"
          className={`settings-card ${theme === "dark" ? "-active" : ""}`}
          aria-pressed={theme === "dark"}
          onClick={() => setTheme("dark")}>
          <h3 className="settings-card__title">Dark Mode</h3>
          <p className="settings-card__description">Switch to dark mode.</p>
        </button>
        <button
          type="button"
          className={`settings-card ${theme === "light" ? "-active" : ""}`}
          aria-pressed={theme === "light"}
          onClick={() => setTheme("light")}>
          <h3 className="settings-card__title">Light Mode</h3>
          <p className="settings-card__description">Switch to light mode.</p>
        </button>
      </div>
    </div>
  );
};

export default Settings;
