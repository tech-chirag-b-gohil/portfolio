import { skills, skillStartMonths } from "@/constants/skills";
import InfoCards from "@/components/common/InfoCards";
import SkillTenure from "./SkillTenure";
import styles from "./Skills.module.scss";

export default function Skills() {
  return (
    <section className="wrap block" id="skills">
      <div className={styles.heading}>
        <h2>Skills<span>.</span></h2>
        <SkillTenure startMonths={skillStartMonths} initialDate={new Date()} />
      </div>
      <InfoCards items={skills} heading="h3" columns={3} />
    </section>
  );
}
