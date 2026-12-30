import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { EMAIL_LINK } from "@/constants/connectLinks";
import SocialLinks from "@/components/common/SocialLinks";
import styles from "./Footer.module.scss";

export default function Footer() {
  return (
    <footer className={styles.footer} id="contact">
      <div className="wrap">
        <h2>Let’s connect<span>.</span></h2>
        <a className={styles.email} href={EMAIL_LINK}><Mail />{EMAIL_LINK.slice(7)} <ArrowUpRight /></a>
        <div className={styles.bottom}>
          <SocialLinks />
          <a href="#about">Back to top <ArrowUp size={17}/></a>
        </div>
      </div>
    </footer>
  );
}
