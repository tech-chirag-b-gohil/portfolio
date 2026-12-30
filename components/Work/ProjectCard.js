"use client";

import { useRef } from "react";
import { X } from "lucide-react";
import styles from "./Work.module.scss";

export default function ProjectCard({ project, children }) {
  const dialog = useRef(null);
  return (
    <div className={styles.project} data-project={project.id}>
      <button className={styles.cover} onClick={() => dialog.current.showModal()} aria-haspopup="dialog">
        {children}
      </button>
      <dialog ref={dialog} aria-labelledby={project.id} onClick={e => {
        if (e.target === dialog.current) e.currentTarget.close();
      }}>
        <div>
          <button className="icon" onClick={() => dialog.current.close()} aria-label="Close project"><X /></button>
          <p className={styles.eyebrow}>{project.category}</p>
          <h3 id={project.id}>{project.name}</h3>
          <strong>{project.summary}</strong>
          <p>{project.story}</p>
          <p>{project.result}</p>
          <ul>{project.stack.map(tag => <li key={tag}>{tag}</li>)}</ul>
        </div>
      </dialog>
    </div>
  );
}
