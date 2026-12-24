import { useRef, useState } from "react";

export default function BeforeAfterSlider({
  project,
  heightClass = "h-44",
  fullColor = false,
  hideHeader = false
}) {
  const [split, setSplit] = useState(50);
  const containerRef = useRef(null);
  const draggingRef = useRef(false);

  const updateFromPointer = (clientX) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(8, Math.min(92, Math.round(pct))));
  };

  return (
    <div className={hideHeader ? "" : "mb-4"}>
      {!hideHeader && (
        <div className="mb-1.5 flex items-center justify-between text-[11px]">
          <span className="font-mono-code text-[var(--ui-muted)]">
            WIREFRAME ↔ FINAL UI
          </span>
          <span className="font-mono-code text-[var(--ui-muted)]">{split}%</span>
        </div>
      )}

      <div
        ref={containerRef}
        onPointerDown={(e) => {
          draggingRef.current = true;
          updateFromPointer(e.clientX);
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (draggingRef.current) updateFromPointer(e.clientX);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        className={`relative ${heightClass} w-full cursor-ew-resize overflow-hidden rounded-xl border border-[var(--ui-border)] select-none`}
      >
        <div className="absolute inset-0 bg-[#111]">
          <img
            src={project.image}
            alt={project.title}
            className={`h-full w-full object-cover ${fullColor ? "" : "grayscale contrast-115"}`}
          />
          <span className="font-mono-code absolute top-2.5 right-3 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold text-[#111]">
            Final UI
          </span>
        </div>

        <div
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          className="absolute inset-0 flex items-center justify-center bg-[var(--ui-bg)] p-4"
        >
          <span className="font-mono-code absolute top-2.5 left-3 rounded-full border border-dashed border-[var(--ui-border)] px-2.5 py-0.5 text-[10px] text-[var(--ui-muted)]">
            Wireframe
          </span>

          <div className="flex w-full max-w-[330px] items-center justify-between gap-4 rounded-xl border border-dashed border-[var(--ui-muted)] p-4">
            <div className="flex-1 space-y-2">
              <div className="h-2 w-16 rounded border border-dashed border-[var(--ui-muted)]" />
              <div className="h-3.5 w-32 rounded border border-[var(--ui-muted)]" />
              <div className="h-2.5 w-24 rounded border border-dashed border-[var(--ui-muted)]" />
            </div>
            <div className="font-mono-code flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-dashed border-[var(--ui-muted)] text-[11px] text-[var(--ui-muted)]">
              [×]
            </div>
          </div>
        </div>

        <div
          style={{ left: `${split}%` }}
          className="pointer-events-none absolute top-0 bottom-0 z-10 w-[2px] -translate-x-1/2 bg-[#FF4D00]"
        >
          <div className="absolute top-1/2 left-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#FF4D00] text-[10px] font-bold text-white shadow-md">
            ↔
          </div>
        </div>
      </div>
    </div>
  );
}
