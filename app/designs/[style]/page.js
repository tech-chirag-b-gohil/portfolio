import { notFound } from "next/navigation";
import Portfolio from "@/components/Portfolio";

export const metadata = { title: "Portfolio design review", robots: { index: false } };
const styles = ["studio", "editorial", "terminal"];

export function generateStaticParams() {
  return styles.map(style => ({ style }));
}

export default async function DesignPage({ params }) {
  const { style } = await params;
  if (!styles.includes(style)) notFound();

  return <>
    <Portfolio design={style} />
    <nav className="review" aria-label="Compare designs">
      {styles.map(name => (
        <a key={name} href={`/designs/${name}`} aria-current={style === name ? "page" : undefined}>{name}</a>
      ))}
    </nav>
  </>;
}
