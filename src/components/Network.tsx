export default function Network() {
  const nodes = [
    [79, 207],
    [143, 94],
    [166, 310],
    [228, 175],
    [277, 64],
    [304, 279],
    [356, 143],
    [401, 349],
    [443, 225],
    [469, 82],
    [511, 304],
    [545, 170],
  ];
  const edges = [
    [0, 1],
    [0, 2],
    [0, 3],
    [1, 3],
    [1, 4],
    [2, 3],
    [2, 5],
    [3, 4],
    [3, 5],
    [3, 6],
    [4, 6],
    [4, 9],
    [5, 6],
    [5, 7],
    [5, 8],
    [6, 8],
    [6, 9],
    [7, 8],
    [7, 10],
    [8, 9],
    [8, 10],
    [8, 11],
    [9, 11],
    [10, 11],
  ];
  return (
    <svg
      viewBox="0 0 620 430"
      role="img"
      aria-labelledby="network-title network-desc"
    >
      <title id="network-title">Connected by curiosity</title>
      <desc id="network-desc">
        An abstract network connecting biological questions, data, and code.
      </desc>
      <defs>
        <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".8" fill="#b5c7dc" />
        </pattern>
        <radialGradient id="halo">
          <stop stopColor="#dceafa" stopOpacity=".9" />
          <stop offset="1" stopColor="#f1f6fc" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="620" height="430" fill="url(#grid)" />
      <ellipse cx="310" cy="215" rx="275" ry="200" fill="url(#halo)" />
      <g stroke="#adc4df" strokeWidth="1.3">
        {edges.map(([a, b], i) => (
          <line
            key={i}
            x1={nodes[a][0]}
            y1={nodes[a][1]}
            x2={nodes[b][0]}
            y2={nodes[b][1]}
          />
        ))}
      </g>
      <g>
        {nodes.map(([x, y], i) => (
          <g key={i}>
            {[3, 6, 8].includes(i) && (
              <circle
                cx={x}
                cy={y}
                r={i === 6 ? 32 : 22}
                fill="#e2edfa"
                stroke="#c5d8ef"
              />
            )}
            <circle
              cx={x}
              cy={y}
              r={[3, 6, 8].includes(i) ? 8 : 5}
              fill={i === 6 ? "#185bb4" : "#6c92c0"}
              stroke="#f7faff"
              strokeWidth="3"
            />
          </g>
        ))}
      </g>
      <g
        fill="#456181"
        fontFamily="system-ui,sans-serif"
        fontSize="13"
        letterSpacing="1.5"
      >
        <text x="92" y="66">
          BIOLOGY
        </text>
        <text x="309" y="113">
          DATA
        </text>
        <text x="459" y="363">
          CODE
        </text>
      </g>
      <circle
        cx="310"
        cy="215"
        r="178"
        fill="none"
        stroke="#c9d8e9"
        strokeDasharray="3 7"
      />
    </svg>
  );
}
