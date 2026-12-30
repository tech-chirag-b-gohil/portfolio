"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "./Work.module.scss";

export default function ProjectCarousel({ children }) {
  const track = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const row = track.current;
    const update = () => {
      setAtStart(row.scrollLeft <= 1);
      setAtEnd(row.scrollLeft + row.clientWidth >= row.scrollWidth - 1);
    };
    const resize = new ResizeObserver(update);
    resize.observe(row);
    row.addEventListener("scroll", update);
    return () => {
      resize.disconnect();
      row.removeEventListener("scroll", update);
    };
  }, []);

  function move(direction) {
    const [first, second] = track.current.children;
    track.current.scrollBy({ left: direction * (second.offsetLeft - first.offsetLeft) });
  }

  return (
    <section id="work" className={`wrap block ${styles.work}`}>
      <div className={styles.workTitle}>
        <h2>Selected work<span>.</span></h2>
        <button className="icon" aria-label="Previous project" disabled={atStart} onClick={() => move(-1)}><ArrowLeft size={20}/></button>
        <button className="icon" aria-label="Next project" disabled={atEnd} onClick={() => move(1)}><ArrowRight size={20}/></button>
      </div>
      <div className={styles.track} ref={track}>
        {children}
      </div>
    </section>
  );
}
