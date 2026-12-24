import { Home, Plus, X, Sun, Moon, Search, PanelRight } from "lucide-react";
import { DESIGNER_INFO } from "../data/portfolioData";

export default function Topbar({
  theme,
  onToggleTheme,
  onToggleRight,
  onOpenQuickActions,
  activePage,
  onResetView
}) {
  return (
    <header className="relative z-40 flex h-[38px] shrink-0 items-center justify-between border-b border-[var(--ui-border)] bg-[var(--ui-tabbar)] px-2 text-[12px]">
      <div className="flex h-full items-end gap-1 pt-1">
        <button
          onClick={onResetView}
          title="Reset to Pixel Craft"
          className="mb-1 inline-flex h-7 w-7 items-center justify-center rounded-md text-[var(--ui-muted)] transition hover:bg-[var(--ui-hover)] hover:text-[var(--ui-text)]"
        >
          <Home size={14} />
        </button>

        <div className="flex h-[33px] items-center gap-2 rounded-t-lg border-x border-t border-[var(--ui-border)] bg-[var(--ui-bg)] px-3 text-[var(--ui-text)]">
          <span className="h-2 w-2 rounded-full bg-[var(--ui-text)]" />
          <span className="max-w-[180px] truncate font-medium sm:max-w-none">
            {DESIGNER_INFO.name} · {activePage}
          </span>
          <X size={12} className="ml-1 text-[var(--ui-muted)]" />
        </div>

        <button
          onClick={onOpenQuickActions}
          title="Quick Actions (Ctrl+K)"
          className="mb-1 inline-flex h-7 w-7 items-center justify-center rounded-md text-[var(--ui-muted)] transition hover:bg-[var(--ui-hover)] hover:text-[var(--ui-text)]"
        >
          <Plus size={14} />
        </button>
      </div>

      <div className="flex items-center gap-1 pr-1">
        <button
          onClick={onOpenQuickActions}
          title="Quick Actions (Ctrl+K)"
          className="hidden items-center gap-1.5 rounded-md border border-[var(--ui-border)] bg-[var(--ui-bg)] px-2.5 py-1 text-[11px] text-[var(--ui-muted)] transition hover:text-[var(--ui-text)] sm:inline-flex"
        >
          <Search size={11} />
          <span>Ctrl+K</span>
        </button>

        <button
          onClick={onToggleTheme}
          title="Toggle Dark / Light Monochrome"
          aria-label="Toggle theme"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[var(--ui-muted)] transition hover:bg-[var(--ui-hover)] hover:text-[var(--ui-text)]"
        >
          {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
        </button>

        <button
          onClick={onToggleRight}
          title="Toggle Right Inspector"
          aria-label="Toggle Inspector"
          className="hidden h-7 w-7 items-center justify-center rounded-md text-[var(--ui-muted)] transition hover:bg-[var(--ui-hover)] hover:text-[var(--ui-text)] lg:inline-flex"
        >
          <PanelRight size={14} />
        </button>
      </div>
    </header>
  );
}

