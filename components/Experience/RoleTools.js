import styles from "./Experience.module.scss";

export default function RoleTools({ applications, technologies }) {
  return (
    <div className={styles.roleTools}>
      <h5>{applications.length === 1 ? "Application" : "Applications"}</h5>
      <div className={styles.roleTags}>
        {applications.map(name => <span className={styles.appTag} key={name}>{name}</span>)}
      </div>
      <h5>Core technologies</h5>
      <div className={styles.roleTags}>
        {technologies.map(name => <span key={name}>{name}</span>)}
      </div>
    </div>
  );
}
