import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";

export default function QuickActionsModal({ isOpen, onClose, actions }) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef(null);

  const filtered = actions.filter(
    (a) =>
      a.label.toLowerCase().includes(query.toLowerCase()) ||
      a.group.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const runAction = (action) => {
    if (!action) return;
    action.run();
    onClose();
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 pt-24 px-4 backdrop-blur-xs"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Quick Actions"
        className="w-full max-w-[460px] overflow-hidden rounded-xl border border-[var(--ui-border)] bg-[var(--ui-bg)] text-[var(--ui-text)] shadow-2xl"
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--ui-border)] px-3.5 py-2.5">
          <Search size={15} className="text-[var(--ui-muted)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActiveIdx((i) => Math.min(i + 1, Math.max(filtered.length - 1, 0)));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActiveIdx((i) => Math.max(i - 1, 0));
              } else if (e.key === "Enter") {
                e.preventDefault();
                runAction(filtered[activeIdx]);
              } else if (e.key === "Escape") {
                onClose();
              }
            }}
            placeholder="Search frames, projects, or actions..."
            className="w-full bg-transparent text-[13px] outline-none placeholder:text-[var(--ui-muted)]"
          />
          <span className="font-mono-code text-[10px] text-[var(--ui-muted)]">ESC</span>
        </div>

        <div className="max-h-[300px] overflow-y-auto p-1.5">
          {filtered.length === 0 ? (
            <div className="px-3 py-6 text-center text-[12px] text-[var(--ui-muted)]">
              No matching actions
            </div>
          ) : (
            filtered.map((action, idx) => (
              <button
                key={action.id}
                type="button"
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => runAction(action)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[12.5px] transition ${
                  idx === activeIdx
                    ? "bg-[var(--ui-active)] text-[var(--ui-text)]"
                    : "text-[var(--ui-muted)]"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-mono-code text-[10.5px] opacity-65">{action.group}</span>
                  <span>{action.label}</span>
                </div>
                {action.shortcut && (
                  <span className="font-mono-code text-[10.5px] opacity-70">{action.shortcut}</span>
                )}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

