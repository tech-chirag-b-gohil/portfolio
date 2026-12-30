export default function Watchtower() {
  return (
    <svg viewBox="0 0 300 118">
      <path d="M43 58H260M43 58C88 58 63 20 98 20H190C228 20 202 58 260 58M43 58C88 58 63 96 98 96H190C228 96 202 58 260 58" stroke="#7768c4" strokeWidth="1.6" fill="none" />
      {[[30,58],[105,20],[105,58],[105,96],[190,20],[190,96],[260,58]].map(([x,y]) =>
        <g key={x+"-"+y} transform={`translate(${x} ${y})`}>
          <rect x="-22" y="-10" width="49" height="20" rx="5" fill="#272742" stroke="#545371"/>
          <circle cx="-12" r="3" fill={x===260 ? "#b093ff" : "#69eac0"}/>
          <path d="M-5 -2h23m-23 4H9" stroke="#aaaac3" strokeWidth="2"/>
        </g>)}
    </svg>
  );
}
