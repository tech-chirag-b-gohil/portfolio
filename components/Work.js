"use client";

import { useEffect, useRef, useState } from "react";
import { Activity, ArrowLeft, ArrowRight, ArrowUpRight, ChartCandlestick, Layers3, PieChart, SlidersHorizontal, X } from "lucide-react";
import { projects } from "@/constants/portfolio";

const marks = { watchtower: Activity, trade: ChartCandlestick, redis: Layers3, console: PieChart, "scope-config": SlidersHorizontal };

function ScopeHierarchy() {
  return (
    <svg viewBox="0 0 300 120" fontSize="12" fontWeight="650">
      <path d="M15 20v40h32v40h32" fill="none" stroke="#c7ad7c" strokeWidth="2" />
      {["Global", "Team", "Application"].map((scope, i) => (
        <g key={scope} transform={`translate(${i * 32} ${i * 40 + 4})`}>
          <rect width={300 - i * 32} height="32" rx="7" fill={i === 2 ? "#ffe4a6" : "#f8f3e8"} />
          <circle cx="15" cy="16" r="5" fill="#da942a" />
          <text x="28" y="20" fill="#553913">{scope}</text>
          <g transform={`translate(${258 - i * 32} 8)`}>
            <rect width="31" height="16" rx="8" fill={i === 2 ? "#178668" : "#bcb7af"} />
            <circle cx={i === 2 ? 23 : 8} cy="8" r="6" fill="white" />
          </g>
        </g>
      ))}
    </svg>
  );
}

function RedisGrid() {
  const trends = [
    "9,42 20,36 30,39 41,28 51,34 64,30 73,34 84,25",
    "9,39 19,34 30,36 41,31 52,39 63,25 74,37 84,34",
    "9,31 19,38 30,32 41,40 52,35 63,39 74,28 84,32",
    "9,40 19,36 30,40 41,26 52,34 63,28 74,37 84,30",
    "9,34 19,40 30,36 41,32 52,37 63,29 74,33 84,25",
    "9,39 19,27 30,36 41,31 52,39 63,34 74,37 84,31",
  ];

  return (
    <svg viewBox="0 0 300 120">
      {trends.map((points, i) => (
        <g key={i} transform={`translate(${(i % 3) * 103} ${Math.floor(i / 3) * 64})`}>
          <rect width="94" height="56" rx="7" fill="#393448" />
          <circle cx="12" cy="13" r="3.5" fill="#54dfb7" />
          <path d="M22 13h32" stroke="#bcb6ce" strokeWidth="3.5" strokeLinecap="round" />
          <polyline points={points} fill="none" stroke="#a8a0ff" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
}

function ConsoleFilters() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <rect width="90" height="120" rx="6" fill="#233f59" />
      <path d="M10 10h14l-5 6v5l-4-2v-3z" fill="none" stroke="#96d1ff" strokeWidth="1.6" />
      <text x="30" y="20" fontSize="12" fontWeight="700" fill="white">Filters</text>
      <rect x="10" y="30" width="70" height="18" rx="4" fill="#19334b" stroke="#526f89" />
      <path d="M17 39h28" stroke="#b0c5d9" strokeWidth="3" />
      <path d="M66 37l4 4 4-4" stroke="#b0c5d9" strokeWidth="1.6" fill="none" />
      <rect x="10" y="57" width="11" height="11" rx="2" fill="#81c5ff" />
      <path d="M12.5 62l2 2.5 4-5" fill="none" stroke="#152d43" strokeWidth="1.8" />
      <rect x="10.5" y="76" width="10" height="10" rx="2" fill="none" stroke="#8daac4" />
      <path d="M29 62.5h38M29 81h27" stroke="#b0c5d9" strokeWidth="3" />
      <path d="M11 104h68" stroke="#526f89" strokeWidth="3" />
      <path d="M25 104h37" stroke="#81c5ff" strokeWidth="3" />
      <circle cx="25" cy="104" r="4" fill="#b6ddff" />
      <circle cx="62" cy="104" r="4" fill="#b6ddff" />
    </g>
  );
}

function Preview({ project }) {
  const Icon = marks[project.id];
  const resultsX = project.id === "console" ? 100 : 0;
  return <span className="preview" aria-hidden="true">
    <span className="window">
      <span className="windowBar"><Icon /> {project.name}<i/><i/><i/></span>
      {project.id === "watchtower" ? (
        <svg viewBox="0 0 300 118">
          <path d="M43 58H260M43 58C88 58 63 20 98 20H190C228 20 202 58 260 58M43 58C88 58 63 96 98 96H190C228 96 202 58 260 58" stroke="#7768c4" strokeWidth="1.6" fill="none" />
          {[[30,58],[105,20],[105,58],[105,96],[190,20],[190,96],[260,58]].map(([x,y]) =>
            <g key={x+"-"+y} transform={`translate(${x} ${y})`}>
              <rect x="-22" y="-10" width="49" height="20" rx="5" fill="#272742" stroke="#545371"/>
              <circle cx="-12" r="3" fill={x===260 ? "#b093ff" : "#69eac0"}/>
              <path d="M-5 -2h23m-23 4H9" stroke="#aaaac3" strokeWidth="2"/>
            </g>)}
        </svg>
      ) : project.id === "redis" ? (
        <RedisGrid />
      ) : project.id === "scope-config" ? (
        <ScopeHierarchy />
      ) : (
        <svg viewBox="0 0 300 120">
          {resultsX > 0 && <ConsoleFilters />}
          {[0, 1, 2, 3].map(n => (
            <g key={n} transform={`translate(0 ${n*31})`}>
              <rect x={resultsX} width={300 - resultsX} height="26" rx="5" fill="currentColor" opacity=".07"/>
              <circle cx={resultsX + 14} cy="13" r="4" fill="#41c8aa"/>
              <path d={`M${resultsX + 26} 11h39m-39 5h24`} stroke="currentColor" opacity=".5" strokeWidth="2.5"/>
              {resultsX === 0 && <path d="M90 13h23M129 13h29" stroke="currentColor" opacity=".5" strokeWidth="2.5"/>}
              <path d="M194 17l8-9 9 7 7-4 7 5 8-11 9 8 7-5 9 7 9-5 8 3 9-7" fill="none" stroke="#8f8bf7" strokeWidth="1.8"/>
            </g>
          ))}
        </svg>
      )}
    </span>
  </span>;
}

function Project({ project }) {
  const dialog = useRef(null);
  const Icon = marks[project.id];
  return (
    <div className={`project ${project.id}`}>
      <button className="cover" onClick={() => dialog.current.showModal()} aria-haspopup="dialog">
        <span className="projectName"><Icon /> {project.name} <ArrowUpRight /></span>
        <span className="category">{project.category}</span>
        <Preview project={project} />
      </button>
      <dialog ref={dialog} aria-labelledby={project.id} onClick={e => {
        if (e.target === dialog.current) e.currentTarget.close();
      }}>
        <div>
          <button className="icon" onClick={() => dialog.current.close()} aria-label="Close project"><X /></button>
          <p className="eyebrow">{project.category}</p>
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

export default function Work() {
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
    <section id="work" className="wrap block">
      <div className="workTitle">
        <h2>Selected work<span>.</span></h2>
        <button className="icon" aria-label="Previous project" disabled={atStart} onClick={() => move(-1)}><ArrowLeft size={20}/></button>
        <button className="icon" aria-label="Next project" disabled={atEnd} onClick={() => move(1)}><ArrowRight size={20}/></button>
      </div>
      <div className="track" ref={track}>
        {projects.map(project => <Project key={project.id} project={project} />)}
      </div>
    </section>
  );
}
