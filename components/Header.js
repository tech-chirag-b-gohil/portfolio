"use client";

import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon, ArrowUpRight, CodeXml } from "lucide-react";
import { RESUME_LINK } from "@/constants/connectLinks";

const sections = ["About", "Work", "Experience", "Skills", "Contact"];

function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const dark = getComputedStyle(root.querySelector(".site")).colorScheme === "dark";
    root.dataset.theme = dark ? "light" : "dark";
    try {
      localStorage.setItem(root.dataset.themeKey, root.dataset.theme);
    } catch {
      // Browsers can disable local storage. The current tab still changes theme.
    }
  }
  return (
    <button className="icon theme" onClick={toggle} aria-label="Toggle light and dark mode">
      <Moon className="moon" size={21}/><Sun className="sun" size={22}/>
    </button>
  );
}

export default function Header({ experienceOnly }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(experienceOnly ? "experience" : "about");

  useEffect(() => {
    if (experienceOnly) return;
    const targets = sections.map(name => document.getElementById(name.toLowerCase()));
    function updateActive() {
      const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const current = targets.filter(el => el.getBoundingClientRect().top <= 140).at(-1);
      // On tall screens both final links can reach the end of the page.
      const last = location.hash === "#skills" ? "skills" : "contact";
      setActive(bottom ? last : current?.id || "about");
    }
    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("hashchange", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("hashchange", updateActive);
    };
  }, [experienceOnly]);

  return (
    <header onKeyDown={e => { if (e.key === "Escape") setOpen(false); }}>
      <div className="wrap bar">
        <a className="brand" href={experienceOnly ? "/" : "#about"} onClick={() => setOpen(false)}>
          <span><CodeXml strokeWidth={2.6} size={27}/></span>Chirag Gohil
        </a>
        <nav id="navigation" aria-label="Main" className={open ? "open" : ""}>
          {sections.map(label => {
            const id = label.toLowerCase();
            const prefix = experienceOnly && id !== "experience" ? "/" : "";
            return (
              <a key={id} href={`${prefix}#${id}`} onClick={() => setOpen(false)}
                aria-current={active === id ? "location" : undefined}>{label}</a>
            );
          })}
        </nav>
        <div className="utilities">
          <ThemeToggle />
          <a className="pill resume" href={RESUME_LINK} target="_blank" rel="noreferrer">Résumé <ArrowUpRight size={17}/></a>
          <button className="icon menu" aria-label={open ? "Close navigation" : "Open navigation"}
            aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
