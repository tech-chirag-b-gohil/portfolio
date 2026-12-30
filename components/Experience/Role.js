import { Plus } from "lucide-react";
import InfoCards from "@/components/common/InfoCards";
import RoleTools from "./RoleTools";
import styles from "./Experience.module.scss";

export default function Role({ role }) {
  const { overview } = role;
  return (
    <div className={styles.role}>
      <div className={styles.roleIntro}>
        <h4>{role.title}</h4>
        <p className={styles.dates}>{role.dates}</p>
        <p>{role.summary}</p>
      </div>
      <RoleTools {...overview} />
      <div className={styles.roleBody}>
        <InfoCards items={overview.responsibilities} heading="h5" />
        <details>
          <summary>Detailed achievements <Plus size={16}/></summary>
          <ul>{role.details.map(item => <li key={item}>{item}</li>)}</ul>
        </details>
      </div>
    </div>
  );
}
