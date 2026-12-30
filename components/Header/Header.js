"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, CodeXml } from "lucide-react";
import { RESUME_LINK } from "@/constants/connectLinks";
import ThemeToggle from "./ThemeToggle";
import styles from "./Header.module.scss";

const sections = ["About", "Work", "Experience", "Skills", "Contact"];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("about");

  useEffect(() => {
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
  }, []);

  return (
    <header className={styles.header} onKeyDown={e => { if (e.key === "Escape") setOpen(false); }}>
      <div className={`wrap ${styles.bar}`}>
        <a className={styles.brand} href="#about" onClick={() => setOpen(false)}>
          <span><CodeXml strokeWidth={2.6} size={27}/></span>Chirag Gohil
        </a>
        <nav id="navigation" aria-label="Main" className={open ? styles.open : undefined}>
          {sections.map(label => {
            const id = label.toLowerCase();
            return (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)}
                aria-current={active === id ? "location" : undefined}>{label}</a>
            );
          })}
        </nav>
        <div className={styles.utilities}>
          <ThemeToggle />
          <a className={`pill ${styles.resume}`} href={RESUME_LINK} target="_blank" rel="noreferrer">Résumé <ArrowUpRight size={17}/></a>
          <button className={`icon ${styles.menu}`} aria-label={open ? "Close navigation" : "Open navigation"}
            aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
