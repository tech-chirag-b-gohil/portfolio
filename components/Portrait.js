import Image from "next/image";
import portrait from "@/assets/chirag.png";
import { MapPin } from "lucide-react";
import { LOCATION_LINK } from "@/constants/connectLinks";

function TechTiles() {
  return (
    <div aria-hidden="true">
      <span className="tile react">
        <svg viewBox="-12 -11 24 22" fill="none" stroke="#00b7e5">
          {[0, 60, 120].map(angle => (
            <ellipse key={angle} rx="11" ry="4.2" transform={`rotate(${angle})`} />
          ))}
          <circle r="2.1" fill="#00b7e5" stroke="none" />
        </svg>
      </span>
      <span className="tile python">
        <svg viewBox="0 0 100 100">
          <path fill="#3776ab" d="M49 3Q27 3 27 14V24H50V28H14Q3 28 3 51T15 74H23V62Q23 48 37 48H62Q73 48 73 37V14Q73 3 49 3ZM39 11A4 4 0 1 1 38.9 11Z" fillRule="evenodd"/>
          <path fill="#ffcf42" transform="rotate(180 50 50)" d="M49 3Q27 3 27 14V24H50V28H14Q3 28 3 51T15 74H23V62Q23 48 37 48H62Q73 48 73 37V14Q73 3 49 3ZM39 11A4 4 0 1 1 38.9 11Z" fillRule="evenodd"/>
        </svg>
      </span>
      <span className="tile typescript"><b>TS</b></span>
    </div>
  );
}

export default function Portrait({ decorated = false }) {
  return (
    <div className="portrait">
      <div className="cutout">
        <Image src={portrait} alt="Chirag Gohil" priority sizes="(max-width: 640px) 80vw, 480px" />
      </div>
      {decorated && <>
        <svg className="doodles" viewBox="0 0 500 466" aria-hidden="true" fill="none">
          <ellipse cx="254" cy="238" rx="244" ry="172" transform="rotate(-32 254 238)" stroke="currentColor" strokeWidth="1.35" strokeDasharray="6 7" opacity=".55"/>
          <path d="M102 81 81 68M118 64 103 34M137 53 136 34" stroke="currentColor" strokeWidth="5" strokeLinecap="round"/>
          <path d="M432 287Q436 310 457 312Q435 315 432 337Q428 315 406 312Q429 308 432 287ZM462 270Q463 282 475 284Q463 286 462 298Q459 286 448 284Q459 282 462 270Z" fill="var(--accent)"/>
          <path transform="translate(-12 24)" d="M44 202Q46 221 63 222Q46 225 44 242Q41 224 25 222Q42 219 44 202Z" fill="currentColor"/>
          <path d="M323 449q49 7 69-48m-16 9 17-12 4 19" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <TechTiles />
        <a className="location" href={LOCATION_LINK} target="_blank" rel="noreferrer"><MapPin size={20}/> Mumbai, India</a>
      </>}
    </div>
  );
}
