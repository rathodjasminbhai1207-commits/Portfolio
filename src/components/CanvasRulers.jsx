export default function CanvasRulers({ coords }) {
  const ticks = Array.from({ length: 14 }, (_, i) => i * 150);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none sticky top-0 z-20 hidden h-[20px] w-full overflow-hidden border-b border-[var(--ui-border)] bg-[var(--ui-bg)]/95 sm:block"
      >
        <div className="relative h-full w-full">
          {ticks.map((val) => (
            <div
              key={val}
              style={{ left: `${val}px` }}
              className="absolute top-0 flex h-full items-end border-l border-[var(--ui-border)] pl-1"
            >
              <span className="font-mono-code text-[8.5px] leading-none text-[var(--ui-muted)]">
                {val}
              </span>
            </div>
          ))}
          <div
            style={{ left: `${coords.x}px` }}
            className="absolute top-0 bottom-0 w-[1px] bg-[var(--ui-text)] opacity-60"
          />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[20px] bottom-0 left-0 z-20 hidden w-[20px] overflow-hidden border-r border-[var(--ui-border)] bg-[var(--ui-bg)]/95 sm:block"
      >
        <div className="relative h-full w-full">
          {ticks.map((val) => (
            <div
              key={val}
              style={{ top: `${val}px` }}
              className="absolute left-0 flex w-full items-start border-t border-[var(--ui-border)] pt-0.5 pl-0.5"
            >
              <span className="font-mono-code text-[8px] leading-none text-[var(--ui-muted)] [writing-mode:vertical-rl]">
                {val}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

