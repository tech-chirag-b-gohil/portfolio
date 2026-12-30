import ConsoleFilters from "./ConsoleFilters";

export default function TradeGeneration({ filters = false }) {
  const resultsX = filters ? 100 : 0;

  return (
    <svg viewBox="0 0 300 120">
      {filters && <ConsoleFilters />}
      {[0, 1, 2, 3].map(n => (
        <g key={n} transform={`translate(0 ${n*31})`}>
          <rect x={resultsX} width={300 - resultsX} height="26" rx="5" fill="currentColor" opacity=".07"/>
          <circle cx={resultsX + 14} cy="13" r="4" fill="#41c8aa"/>
          <path d={`M${resultsX + 26} 11h39m-39 5h24`} stroke="currentColor" opacity=".5" strokeWidth="2.5"/>
          {!filters && <path d="M90 13h23M129 13h29" stroke="currentColor" opacity=".5" strokeWidth="2.5"/>}
          <path d="M194 17l8-9 9 7 7-4 7 5 8-11 9 8 7-5 9 7 9-5 8 3 9-7" fill="none" stroke="#8f8bf7" strokeWidth="1.8"/>
        </g>
      ))}
    </svg>
  );
}
