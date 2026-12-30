import { GITHUB_LINK, LINKEDIN_LINK } from "@/constants/connectLinks";
import styles from "./SocialLinks.module.scss";

export default function SocialLinks({ className = "" }) {
  return (
    <div className={`${styles.socials} ${className}`.trim()}>
      <a href={GITHUB_LINK} aria-label="GitHub" target="_blank" rel="noreferrer">
        <span className={styles.github} />
      </a>
      <a href={LINKEDIN_LINK} aria-label="LinkedIn" target="_blank" rel="noreferrer">
        <span className={styles.linkedin} />
      </a>
    </div>
  );
}
