import {
  Accessibility, ArrowRightLeft, Blocks, ChartColumn, CodeXml,
  FileText, FlaskConical, Gauge, Package, Palette, Server, Table2, Users, Workflow,
} from "lucide-react";
import styles from "./InfoCards.module.scss";

const cardIcons = {
  product: Package, code: CodeXml, people: Users, quality: Workflow,
  migration: ArrowRightLeft, data: Table2, documents: FileText, api: Server,
  components: Blocks, performance: Gauge, accessibility: Accessibility,
  visualization: ChartColumn, design: Palette, testing: FlaskConical,
};

export default function InfoCards({ items, heading: Heading, columns = 2 }) {
  return (
    <div className={columns === 3 ? `${styles.cards} ${styles.threeColumns}` : styles.cards}>
      {items.map(({ icon, title, text }) => {
        const Icon = cardIcons[icon];
        return (
          <div key={title}>
            <Heading><span><Icon size={18} aria-hidden="true" /></span>{title}</Heading>
            <p>{text}</p>
          </div>
        );
      })}
    </div>
  );
}
