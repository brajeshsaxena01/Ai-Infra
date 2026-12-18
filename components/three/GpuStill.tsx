/**
 * Isometric drawing of the GPU module, slightly opened. Server-rendered SVG:
 * the loading state, and what is shown without WebGL or with reduced motion.
 */
type Point = [x: number, y: number, z?: number];

const project = ([x, y, z = 0]: Point) => [(x - y) * 0.866, (x + y) * 0.5 - z] as const;
const points = (list: Point[]) => list.map((p) => project(p).map((n) => n.toFixed(1)).join(",")).join(" ");

type BoxProps = { at: [number, number, number]; size: [number, number, number]; top: string; left: string; right: string; line?: string };

function Box({ at: [x, y, z], size: [w, d, h], top, left, right, line = "var(--color-line)" }: BoxProps) {
  const t = z + h;
  const faces: [Point[], string][] = [
    [[[x, y + d, z], [x + w, y + d, z], [x + w, y + d, t], [x, y + d, t]], left],
    [[[x + w, y, z], [x + w, y + d, z], [x + w, y + d, t], [x + w, y, t]], right],
    [[[x, y, t], [x + w, y, t], [x + w, y + d, t], [x, y + d, t]], top],
  ];
  return (
    <g>
      {faces.map(([shape, fill], i) => (
        <polygon key={i} points={points(shape)} fill={fill} stroke={line} strokeWidth="1" strokeLinejoin="round" />
      ))}
    </g>
  );
}

function Label({ at, to, text }: { at: [number, number]; to: Point; text: string }) {
  const [x, y] = project(to);
  return (
    <g>
      <line x1={at[0]} y1={at[1]} x2={x} y2={y} stroke="var(--color-muted)" strokeOpacity="0.6" />
      <circle cx={x} cy={y} r="3" fill="var(--color-ink)" />
      <text x={at[0]} y={at[1] - 8} fill="var(--color-ink)" className="font-mono text-[15px] uppercase tracking-wider">
        {text}
      </text>
    </g>
  );
}

const stacks: [number, number][] = [-110, 0, 110].flatMap((y) => [
  [-30, y + 150],
  [330, y + 150],
]) as [number, number][];

export function GpuStill({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-430 -260 860 700"
      className={className}
      role="img"
      aria-label="A GPU module opened in layers: board, memory stacks around the processor die, copper cold plate and fin stack"
    >
      <Box at={[-120, -40, 0]} size={[600, 400, 10]} top="#13231f" left="#0c1714" right="#0a1311" />
      <Box at={[0, 30, 10]} size={[390, 260, 8]} top="#2c3a2e" left="#1f2a21" right="#1a231c" />
      {stacks.map(([x, y]) => (
        <Box key={`${x},${y}`} at={[x + 40, y - 30, 22]} size={[44, 48, 34]} top="#4a4f58" left="#2e3238" right="#262a2f" />
      ))}
      <Box at={[130, 80, 30]} size={[130, 150, 16]} top="#1b2a2a" left="#111518" right="#0d1013" line="var(--color-mint)" />
      <Box at={[20, 40, 120]} size={[350, 240, 14]} top="#c7804f" left="#9b5f37" right="#874f2c" />
      {Array.from({ length: 16 }, (_, i) => (
        <Box key={i} at={[25 + i * 21, 20, 175]} size={[4, 280, 80]} top="#c9ced6" left="#9aa0a8" right="#868c95" />
      ))}
      <Label at={[-410, -180]} to={[30, 150, 255]} text="Fin stack" />
      <Label at={[-410, 300]} to={[20, 160, 127]} text="Cold plate" />
      <Label at={[250, -210]} to={[195, 155, 46]} text="GPU die" />
      <Label at={[290, 330]} to={[370, 290, 56]} text="HBM memory" />
    </svg>
  );
}
