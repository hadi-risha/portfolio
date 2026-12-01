import { useCallback, useEffect, useState } from "react";

const readTheme = () =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";

export function useTheme() {
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#0c0c0d" : "#f6f5f2");
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* storage may be unavailable (private mode) */
    }
  }, [theme]);

  const toggle = useCallback(
    () => setTheme((t) => (t === "dark" ? "light" : "dark")),
    []
  );

  return { theme, toggle };
}
