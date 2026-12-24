import { useEffect, useRef, useState } from "react";

const SKILL_AXES = [
  { label: "Research", value: 0.78, color: "#EC4899" },
  { label: "Execution", value: 0.92, color: "#84CC16" },
  { label: "Creative", value: 0.88, color: "#10B981" },
  { label: "Product-Thinking", value: 0.86, color: "#3B82F6" },
  { label: "Innovative", value: 0.9, color: "#F97316" }
];

// Single continuous serpentine curve from start (16.5, 12) to end (203.5, 12)
const COIL_PATH =
  "M 16.5 12 L 16.5 29 " +
  "A 8.5 8.5 0 0 0 33.5 29 L 33.5 14 " +
  "A 8.5 8.5 0 0 1 50.5 14 L 50.5 29 " +
  "A 8.5 8.5 0 0 0 67.5 29 L 67.5 14 " +
  "A 8.5 8.5 0 0 1 84.5 14 L 84.5 29 " +
  "A 8.5 8.5 0 0 0 101.5 29 L 101.5 14 " +
  "A 8.5 8.5 0 0 1 118.5 14 L 118.5 29 " +
  "A 8.5 8.5 0 0 0 135.5 29 L 135.5 14 " +
  "A 8.5 8.5 0 0 1 152.5 14 L 152.5 29 " +
  "A 8.5 8.5 0 0 0 169.5 29 L 169.5 14 " +
  "A 8.5 8.5 0 0 1 186.5 14 L 186.5 29 " +
  "A 8.5 8.5 0 0 0 203.5 29 L 203.5 12";

/**
 * "Some Statistic" Bento Card:
 * - Animated full-width curved mileage line working continuously from start to end (+ interactive hover scrub)
 * - Large, balanced multi-color concentric skill radar chart with clean pill labels.
 */
export default function StatsCard() {
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [mileagePct, setMileagePct] = useState(100);
  const [scrubPct, setScrubPct] = useState(null);
  const coilRef = useRef(null);

  // Smooth continuous start-to-end mileage progress loop when not scrubbing
  useEffect(() => {
    if (scrubPct !== null) return undefined;
    let rafId = 0;
    const cycleMs = 4600;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = (now - start) % cycleMs;
      const t = elapsed / cycleMs;
      // 0..0.68 smooth ease-out draw from 0 -> 100%, 0.68..0.92 hold at 100%, 0.92..1.0 quick fade/reset
      let val = 100;
      if (t < 0.68) {
        const p = t / 0.68;
        val = (1 - Math.pow(1 - p, 2.2)) * 100;
      } else if (t > 0.92) {
        const p = (t - 0.92) / 0.08;
        val = (1 - p) * 100;
      }
      setMileagePct(val);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [scrubPct]);

  const activePct = scrubPct !== null ? scrubPct : mileagePct;
  const displayedMileage = `${Math.round((activePct / 100) * 1000)}k`;

  const handleCoilPointerMove = (e) => {
    const rect = coilRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    setScrubPct(ratio * 100);
  };

  // Large balanced radar geometry in 240x236 viewBox
  const cx = 120;
  const cy = 122;
  const maxR = 82;

  const getPoint = (idx, scale = 1) => {
    const angle = (-90 + idx * 72) * (Math.PI / 180);
    return {
      x: cx + Math.cos(angle) * maxR * scale,
      y: cy + Math.sin(angle) * maxR * scale
    };
  };

  const vertices = SKILL_AXES.map((sk, idx) => {
    const end = getPoint(idx, 1);
    const rawLbl = getPoint(idx, 1.15);
    // Nudge side labels slightly inward so every pill sits cleanly inside the frame
    const lblX = idx === 1 ? Math.min(rawLbl.x, 206) : idx === 4 ? Math.max(rawLbl.x, 34) : rawLbl.x;
    const lblY = idx === 0 ? rawLbl.y - 2 : idx === 2 || idx === 3 ? rawLbl.y + 4 : rawLbl.y;
    return {
      ...sk,
      ...getPoint(idx, sk.value),
      end,
      lbl: { x: lblX, y: lblY }
    };
  });

  const polygonPoints = vertices.map((v) => `${v.x},${v.y}`).join(" ");

  return (
    <div className="bento-card flex h-full flex-col justify-between p-4">
      <div>
        <div className="border-b border-[var(--border)] pb-2 text-[12px] font-medium text-[var(--text-muted)]">
          Some Statistic
        </div>

        <div className="mt-2.5 flex items-center justify-between text-[11.5px]">
          <span className="text-[var(--text-muted)]">Mileage</span>
          <span className="font-mono-code tabular-nums font-medium text-[var(--text-muted)]">
            {displayedMileage}
          </span>
        </div>

        {/* Continuous Start-to-End Working Curved Progress Line (Auto Loop + Hover Scrub) */}
        <div
          ref={coilRef}
          onPointerMove={handleCoilPointerMove}
          onPointerLeave={() => setScrubPct(null)}
          title="Move cursor along track to scrub 0k - 1000k"
          className="mt-1.5 flex cursor-ew-resize items-center justify-center"
        >
          <svg viewBox="0 0 220 42" className="h-10 w-full" fill="none">
            <path
              d={COIL_PATH}
              pathLength="100"
              stroke="var(--border-strong)"
              strokeWidth="8.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={COIL_PATH}
              pathLength="100"
              stroke="#FF4D00"
              strokeWidth="8.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={`${Math.max(0.5, activePct)} 105`}
            />
          </svg>
        </div>
      </div>

      {/* Large Proper Circular Radar Chart Container */}
      <div className="relative mt-2.5 flex min-h-[225px] flex-1 flex-col items-center justify-center rounded-2xl bg-[var(--bg-subtle)]/80 p-1.5">
        <svg viewBox="0 0 240 236" className="h-full w-full select-none">
          <defs>
            <linearGradient id="radarPolyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EC4899" stopOpacity="0.24" />
              <stop offset="35%" stopColor="#F97316" stopOpacity="0.18" />
              <stop offset="68%" stopColor="#84CC16" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.24" />
            </linearGradient>
            {vertices.map((v, i) => {
              const next = vertices[(i + 1) % vertices.length];
              return (
                <linearGradient
                  key={`edge-${v.label}`}
                  id={`edgeGrad-${i}`}
                  gradientUnits="userSpaceOnUse"
                  x1={v.x}
                  y1={v.y}
                  x2={next.x}
                  y2={next.y}
                >
                  <stop offset="0%" stopColor={v.color} />
                  <stop offset="100%" stopColor={next.color} />
                </linearGradient>
              );
            })}
          </defs>

          {/* Outer + Inner Concentric Circular Rings */}
          <circle cx={cx} cy={cy} r={maxR} fill="none" stroke="var(--border-strong)" strokeWidth="0.95" />
          {[0.3, 0.54, 0.77].map((s) => (
            <circle
              key={s}
              cx={cx}
              cy={cy}
              r={maxR * s}
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth="0.8"
              strokeDasharray="2.2 2.6"
            />
          ))}

          {/* Colored Radial Axis Spokes */}
          {vertices.map((v) => (
            <line
              key={`spoke-${v.label}`}
              x1={cx}
              y1={cy}
              x2={v.end.x}
              y2={v.end.y}
              stroke={v.color}
              strokeOpacity="0.48"
              strokeWidth="1"
            />
          ))}

          {/* Soft Pastel Multi-Color Radar Fill */}
          <polygon points={polygonPoints} fill="url(#radarPolyGrad)" />

          {/* Multi-Color Gradient Polygon Edges */}
          {vertices.map((v, i) => {
            const next = vertices[(i + 1) % vertices.length];
            return (
              <line
                key={`line-${i}`}
                x1={v.x}
                y1={v.y}
                x2={next.x}
                y2={next.y}
                stroke={`url(#edgeGrad-${i})`}
                strokeWidth="1.5"
              />
            );
          })}

          {/* Colored Vertex Rings + White Pill Labels */}
          {vertices.map((v) => {
            const active = hoveredSkill?.label === v.label;
            const pillW = v.label.length * 4.9 + 14;
            return (
              <g
                key={v.label}
                onMouseEnter={() => setHoveredSkill(v)}
                onMouseLeave={() => setHoveredSkill(null)}
                className="cursor-pointer"
              >
                <circle
                  cx={v.x}
                  cy={v.y}
                  r={active ? 5 : 3.6}
                  fill="#ffffff"
                  stroke={v.color}
                  strokeWidth="2"
                />
                <rect
                  x={v.lbl.x - pillW / 2}
                  y={v.lbl.y - 8}
                  width={pillW}
                  height={16}
                  rx={8}
                  fill="#ffffff"
                  stroke="var(--border)"
                  strokeWidth="0.7"
                />
                <text
                  x={v.lbl.x}
                  y={v.lbl.y + 2.6}
                  textAnchor="middle"
                  fontSize="7.6"
                  fontWeight={active ? "600" : "500"}
                  fill="#52525b"
                >
                  {v.label}
                </text>
              </g>
            );
          })}
        </svg>

        {hoveredSkill && (
          <div
            className="font-mono-code absolute bottom-2 rounded-full px-2.5 py-0.5 text-[9.5px] font-semibold text-white shadow-sm"
            style={{ background: hoveredSkill.color }}
          >
            {hoveredSkill.label}: {Math.round(hoveredSkill.value * 100)}%
          </div>
        )}
      </div>
    </div>
  );
}
