import { Activity, ArrowUpRight, ChartCandlestick, Layers3, PieChart, SlidersHorizontal } from "lucide-react";
import Watchtower from "./previews/Watchtower";
import ScopeHierarchy from "./previews/ScopeHierarchy";
import RedisGrid from "./previews/RedisGrid";
import TradeGeneration from "./previews/TradeGeneration";
import styles from "./Work.module.scss";

const previews = {
  watchtower: { Icon: Activity, Illustration: Watchtower },
  "scope-config": { Icon: SlidersHorizontal, Illustration: ScopeHierarchy },
  redis: { Icon: Layers3, Illustration: RedisGrid },
  console: { Icon: PieChart, Illustration: TradeGeneration, filters: true },
  trade: { Icon: ChartCandlestick, Illustration: TradeGeneration },
};

export default function ProjectPreview({ project }) {
  const { Icon, Illustration, filters } = previews[project.id];

  return (
    <>
      <span className={styles.projectName}><Icon /> {project.name} <ArrowUpRight /></span>
      <span className={styles.category}>{project.category}</span>
      <span className={styles.preview} aria-hidden="true">
        <span className={styles.window}>
          <span className={styles.windowBar}><Icon /> {project.name}<i/><i/><i/></span>
          <Illustration filters={filters} />
        </span>
      </span>
    </>
  );
}
