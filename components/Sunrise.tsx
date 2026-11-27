// Identity element: the rising sun from their badge, scaled up and cropped,
// tone-on-tone on night-navy. It sits on a white keyline over a thin red
// strip, the way the badge sits on its red block. Decoration only.

function rays(cx: number, cy: number, r: number, count: number, length: number, width: number) {
  return Array.from({ length: count }, (_, i) => {
    const a = (i * 2 * Math.PI) / count;
    const pt = (angle: number, radius: number) =>
      `${(cx + Math.cos(angle) * radius).toFixed(1)},${(cy + Math.sin(angle) * radius).toFixed(1)}`;
    return `${pt(a - width / 2, r)} ${pt(a + width / 2, r)} ${pt(a, r + length)}`;
  });
}

const bigSun = rays(1080, 300, 282, 40, 120, 0.075);
const smallSun = rays(260, -40, 140, 32, 70, 0.09);

export default function Sunrise({ height = 190 }: { height?: number }) {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden bg-night"
      style={{ height: `clamp(${Math.round(height * 0.6)}px, 14vw, ${height}px)`, borderTop: "4px solid var(--white)", boxShadow: "0 -10px 0 0 var(--block-red)" }}
    >
      <svg width="100%" height="100%" viewBox="0 0 1440 190" preserveAspectRatio="xMidYMid slice" className="block">
        <circle cx="1080" cy="300" r="250" fill="none" stroke="var(--sun-navy)" strokeWidth="34" />
        {bigSun.map((p, i) => (
          <polygon key={`b${i}`} points={p} fill="var(--sun-navy)" />
        ))}
        <circle cx="260" cy="-40" r="120" fill="none" stroke="#06325A" strokeWidth="22" />
        {smallSun.map((p, i) => (
          <polygon key={`s${i}`} points={p} fill="#06325A" />
        ))}
      </svg>
    </div>
  );
}
