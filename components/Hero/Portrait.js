import Image from "next/image";
import portrait from "@/assets/chirag.png";
import TechTiles from "./TechTiles";
import styles from "./Portrait.module.scss";

export default function Portrait() {
  return (
    <div className={styles.portrait}>
      <div className={styles.cutout}>
        <Image src={portrait} alt="Chirag Gohil" priority sizes="(max-width: 640px) 80vw, 480px" />
      </div>
      <svg className={styles.doodles} viewBox="0 0 500 466" aria-hidden="true" fill="none">
        <ellipse cx="254" cy="238" rx="244" ry="172" transform="rotate(-32 254 238)" stroke="currentColor" strokeWidth="1.35" strokeDasharray="6 7" opacity=".55"/>
        <path d="M102 81 81 68M118 64 103 34M137 53 136 34" stroke="currentColor" strokeWidth="5" strokeLinecap="round"/>
        <path d="M432 287Q436 310 457 312Q435 315 432 337Q428 315 406 312Q429 308 432 287ZM462 270Q463 282 475 284Q463 286 462 298Q459 286 448 284Q459 282 462 270Z" fill="var(--accent)"/>
        <path transform="translate(-12 24)" d="M44 202Q46 221 63 222Q46 225 44 242Q41 224 25 222Q42 219 44 202Z" fill="currentColor"/>
      </svg>
      <TechTiles />
    </div>
  );
}
