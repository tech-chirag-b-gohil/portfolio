import Image from "next/image";
import { companies } from "@/constants/experience";
import Role from "./Role";
import styles from "./Experience.module.scss";

export default function Experience() {
  return (
    <section className={`wrap block ${styles.experience}`} id="experience">
      <h2>Experience<span>.</span></h2>
      {companies.map(company => company.roles.map(role => (
        <article key={role.title}>
          <div className={styles.employer}>
            <Image alt="" src={company.logo} width={48} height={48} />
            <div>
              <h3>{company.name}</h3>
              <p>Full-time · Mumbai, India</p>
            </div>
          </div>
          <Role role={role} />
        </article>
      )))}
    </section>
  );
}
