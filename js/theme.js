/**
 * theme.js — Dark / Light Mode Management
 * Persists theme in localStorage. Respects system preference on first visit.
 */

const ThemeManager = (() => {
  const STORAGE_KEY = "portfolio-theme";
  const root = document.documentElement;

  const systemPrefersDark = () =>
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  const getStoredTheme = () => localStorage.getItem(STORAGE_KEY);

  const setTheme = (theme) => {
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem(STORAGE_KEY, theme);
    updateToggleIcon(theme);
  };

  const toggleTheme = () => {
    const current = root.classList.contains("dark") ? "dark" : "light";
    setTheme(current === "dark" ? "light" : "dark");
  };

  const updateToggleIcon = (theme) => {
    const icons = document.querySelectorAll(".theme-icon");
    icons.forEach((icon) => {
      if (theme === "dark") {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
      } else {
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
      }
    });
  };

  const init = () => {
    const stored = getStoredTheme();
    const theme = stored || (systemPrefersDark() ? "dark" : "light");
    setTheme(theme);

    document.querySelectorAll(".theme-toggle").forEach((btn) => {
      btn.addEventListener("click", toggleTheme);
    });

    // Listen for system preference changes (only if no stored preference)
    window
      .matchMedia("(prefers-color-scheme: dark)")
      .addEventListener("change", (e) => {
        if (!getStoredTheme()) {
          setTheme(e.matches ? "dark" : "light");
        }
      });
  };

  return { init, toggleTheme, setTheme };
})();
