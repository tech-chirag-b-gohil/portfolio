export default function RedisGrid() {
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
