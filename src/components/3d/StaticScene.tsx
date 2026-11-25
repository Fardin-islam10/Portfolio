const nodes = [
  { x: 34, y: 58, zone: 0 },
  { x: 52, y: 44, zone: 1 },
  { x: 70, y: 55, zone: 2 },
  { x: 42, y: 34, zone: 0 },
  { x: 58, y: 28, zone: 1 },
  { x: 78, y: 40, zone: 2 },
];

const links = [
  [0, 1],
  [1, 2],
  [0, 3],
  [1, 4],
  [2, 5],
];

const zoneColors = [
  "var(--color-terra)",
  "var(--color-raspberry)",
  "var(--color-indigo-accent)",
];

const sunColor = "var(--color-sun)";

export function StaticScene({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <circle
        cx="50"
        cy="50"
        r="40"
        fill="none"
        stroke="var(--color-accent)"
        style={{ stroke: "var(--color-accent)", opacity: 0.35 }}
        strokeWidth="0.6"
      />
      <circle
        cx="50"
        cy="50"
        r="30"
        fill="none"
        stroke="var(--color-accent)"
        style={{ stroke: "var(--color-accent)", opacity: 0.28 }}
        strokeWidth="0.4"
        strokeDasharray="1.5 2.5"
      />
      {links.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke={zoneColors[nodes[a].zone]}
          style={{ stroke: zoneColors[nodes[a].zone], opacity: 0.55 }}
          strokeWidth="0.5"
        />
      ))}
      {nodes.map((node, i) => (
        <circle
          key={i}
          cx={node.x}
          cy={node.y}
          r={i % 3 === 0 ? 2.4 : 1.7}
          fill={i % 3 === 0 ? sunColor : zoneColors[node.zone]}
          style={{ fill: i % 3 === 0 ? sunColor : zoneColors[node.zone] }}
          stroke="none"
          opacity={0.9}
        />
      ))}
    </svg>
  );
}