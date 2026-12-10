import { useEffect, useState } from "react";
import { Moon, Sun } from "./Icons";

export function toggleTheme() {
  const dark = !document.documentElement.classList.contains("dark");
  document.documentElement.classList.toggle("dark", dark);
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch (e) {
    // storage blocked: the toggle still works for this visit
  }
  window.dispatchEvent(new Event("themechange"));
}

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const sync = () => setDark(document.documentElement.classList.contains("dark"));
    sync();
    window.addEventListener("themechange", sync);
    return () => window.removeEventListener("themechange", sync);
  }, []);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="grid h-9 w-9 place-items-center rounded-full border border-line/15 text-ink transition hover:border-accent hover:text-accent"
    >
      {dark ? <Sun /> : <Moon />}
    </button>
  );
}
