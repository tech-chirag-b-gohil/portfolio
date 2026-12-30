import { Moon, Sun } from "lucide-react";
import styles from "./Header.module.scss";

export default function ThemeToggle() {
  function toggle(event) {
    const root = document.documentElement;
    const dark = getComputedStyle(event.currentTarget).colorScheme === "dark";
    root.dataset.theme = dark ? "light" : "dark";
    try {
      localStorage.setItem("portfolio-theme", root.dataset.theme);
    } catch {
      // Browsers can disable local storage. The current tab still changes theme.
    }
  }
  return (
    <button className={`icon ${styles.theme}`} onClick={toggle} aria-label="Toggle light and dark mode">
      <Moon className={styles.moon} size={21}/><Sun className={styles.sun} size={22}/>
    </button>
  );
}
