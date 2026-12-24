import { FileText, Sparkles, Layers, Wrench, SlidersHorizontal } from "lucide-react";

const RAIL_ITEMS = [
  { id: "file", label: "File", icon: FileText },
  { id: "assets", label: "Work", icon: Layers },
  { id: "tools", label: "Draw", icon: Wrench },
  { id: "variables", label: "Mode", icon: SlidersHorizontal },
  { id: "ai", label: "Quick", icon: Sparkles }
];

export default function IconRail({ activeRail, onSelectRail }) {
  return (
    <aside
      aria-label="Figma Primary Rail"
      className="z-30 hidden w-[50px] shrink-0 flex-col items-center border-r border-[var(--ui-border)] bg-[var(--ui-bg)] py-2.5 sm:flex"
    >
      <div className="mb-3 flex h-7 w-7 items-center justify-center rounded-md border border-[var(--ui-border)]">
        <div className="grid grid-cols-2 gap-[2px]" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--ui-text)]" />
          <span className="h-1.5 w-1.5 rounded-full border border-[var(--ui-text)]" />
          <span className="h-1.5 w-1.5 rounded-full border border-[var(--ui-text)]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--ui-text)]" />
        </div>
      </div>

      <div className="flex w-full flex-col items-center gap-1.5 px-1">
        {RAIL_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeRail === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectRail(item.id)}
              className={`flex w-full flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 text-[9.5px] transition ${
                active
                  ? "bg-[var(--ui-active)] font-medium text-[var(--ui-text)]"
                  : "text-[var(--ui-muted)] hover:bg-[var(--ui-hover)] hover:text-[var(--ui-text)]"
              }`}
            >
              <Icon size={15} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}

