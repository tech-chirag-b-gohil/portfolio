export default function ScopeHierarchy() {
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
