import styles from "./Portrait.module.scss";

export default function TechTiles() {
  return (
    <div aria-hidden="true">
      <span className={`${styles.tile} ${styles.react}`}>
        <svg viewBox="-12 -11 24 22" fill="none" stroke="#00b7e5">
          {[0, 60, 120].map(angle => (
            <ellipse key={angle} rx="11" ry="4.2" transform={`rotate(${angle})`} />
          ))}
          <circle r="2.1" fill="#00b7e5" stroke="none" />
        </svg>
      </span>
      <span className={`${styles.tile} ${styles.python}`}>
        <svg viewBox="0 0 100 100">
          <path fill="#3776ab" d="M49 3Q27 3 27 14V24H50V28H14Q3 28 3 51T15 74H23V62Q23 48 37 48H62Q73 48 73 37V14Q73 3 49 3ZM39 11A4 4 0 1 1 38.9 11Z" fillRule="evenodd"/>
          <path fill="#ffcf42" transform="rotate(180 50 50)" d="M49 3Q27 3 27 14V24H50V28H14Q3 28 3 51T15 74H23V62Q23 48 37 48H62Q73 48 73 37V14Q73 3 49 3ZM39 11A4 4 0 1 1 38.9 11Z" fillRule="evenodd"/>
        </svg>
      </span>
      <span className={`${styles.tile} ${styles.typescript}`}><b>TS</b></span>
    </div>
  );
}
