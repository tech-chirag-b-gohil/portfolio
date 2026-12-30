import { ArrowUpRight } from "lucide-react";
import SocialLinks from "@/components/common/SocialLinks";
import Portrait from "./Portrait";
import styles from "./Hero.module.scss";

export default function Hero() {
  return (
    <section className={`wrap ${styles.hero}`} id="about">
      <div>
        <p className={styles.greeting}><span aria-hidden="true">👋</span> Hi, I’m Chirag Gohil</p>
        <h1>Full-stack<br/><em>Engineer.
          <svg aria-hidden="true" viewBox="0 0 390 23" preserveAspectRatio="none">
            <path d="M4 19Q141 -4 384 9Q212 5 74 21Q176 7 303 6" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
          </svg>
        </em></h1>
        <p className={styles.intro}>I build trading tools and real-time dashboards at <strong>JPMorganChase</strong> with React, TypeScript and Python.</p>
        <div className={styles.actions}>
          <a className={`pill ${styles.primary}`} href="#contact">Get in touch <ArrowUpRight size={20}/></a>
          <SocialLinks className={styles.socials} />
        </div>
      </div>
      <Portrait />
    </section>
  );
}
