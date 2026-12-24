import { Play, Eye, Plus, ChevronDown } from "lucide-react";
import { DESIGNER_INFO } from "../data/portfolioData";

export default function InspectorSidebar({
  isOpen,
  theme,
  zoom,
  onCycleZoom,
  onPresent,
  onCopyEmail,
  selectedLayer,
  onToggleTheme
}) {
  const pageHex = theme === "dark" ? "3E3E3E" : "E5E5E5";

  return (
    <aside
      aria-label="Design Inspector"
      className={`z-20 hidden shrink-0 flex-col overflow-y-auto border-l border-[var(--ui-border)] bg-[var(--ui-bg)] transition-all duration-200 lg:flex ${
        isOpen ? "w-[236px] opacity-100" : "-mr-[236px] w-[236px] opacity-0 pointer-events-none"
      }`}
    >
      {/* Top Avatar + Play + Share */}
      <div className="flex items-center justify-between border-b border-[var(--ui-border)] px-3 py-2.5">
        <div className="flex items-center gap-1">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[var(--ui-border)] bg-[var(--ui-active)] text-[10.5px] font-semibold">
            {DESIGNER_INFO.initials}
          </span>
          <ChevronDown size={11} className="text-[var(--ui-muted)]" />
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onPresent}
            title="Present / Focus Mode (\)"
            className="inline-flex h-7 items-center gap-1 rounded-md px-1.5 text-[var(--ui-muted)] hover:bg-[var(--ui-hover)] hover:text-[var(--ui-text)]"
          >
            <Play size={13} />
            <ChevronDown size={10} />
          </button>

          <button
            onClick={onCopyEmail}
            className="rounded-md bg-[var(--ui-text)] px-3 py-1 text-[11.5px] font-semibold text-[var(--ui-tabbar)] transition hover:opacity-85"
          >
            Share
          </button>
        </div>
      </div>

      {/* Design / Prototype / Zoom */}
      <div className="flex items-center justify-between border-b border-[var(--ui-border)] px-3.5 py-2 text-[11.5px]">
        <div className="flex gap-3">
          <span className="font-semibold text-[var(--ui-text)]">Design</span>
          <span className="text-[var(--ui-muted)]">Prototype</span>
        </div>

        <button
          onClick={onCycleZoom}
          className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] text-[var(--ui-muted)] hover:bg-[var(--ui-hover)] hover:text-[var(--ui-text)]"
        >
          <span>{Math.round(zoom * 100)}%</span>
          <ChevronDown size={10} />
        </button>
      </div>

      {/* Page Fill */}
      <div className="border-b border-[var(--ui-border)] px-3.5 py-3">
        <div className="mb-2 text-[11.5px] font-semibold">Page</div>
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            title="Click to switch Dark / Light"
            className="flex flex-1 items-center gap-2 rounded-md border border-[var(--ui-border)] bg-[var(--ui-tabbar)] px-2 py-1 text-[11px]"
          >
            <span
              className="h-3.5 w-3.5 rounded-xs border border-[var(--ui-border)]"
              style={{ background: `#${pageHex}` }}
            />
            <span className="font-mono-code flex-1 text-left">{pageHex}</span>
            <span className="text-[var(--ui-muted)]">100 %</span>
          </button>
          <Eye size={13} className="text-[var(--ui-muted)]" />
        </div>
      </div>

      {/* Styles */}
      <div className="border-b border-[var(--ui-border)] px-3.5 py-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[11.5px] font-semibold">Styles</span>
          <Plus size={12} className="text-[var(--ui-muted)]" />
        </div>
        <div className="mb-1 text-[11px] text-[var(--ui-muted)]">Text styles</div>
        <div className="flex items-center gap-2 py-1 text-[11.5px]">
          <span className="font-display-bento text-[14px] font-bold">Ag</span>
          <span className="font-medium">Bento UI</span>
          <span className="text-[var(--ui-muted)]">· Inter</span>
        </div>
      </div>

      {/* Selected Bento Layer */}
      <div className="border-b border-[var(--ui-border)] px-3.5 py-3">
        <div className="mb-1 text-[11.5px] font-semibold">Selection</div>
        <div className="font-mono-code mb-1 text-[11.5px] text-[var(--ui-text)]">
          {selectedLayer ? `□ ${selectedLayer.label}` : "# Bento_Desktop"}
        </div>
        <p className="mb-2.5 text-[11px] leading-snug text-[var(--ui-muted)]">
          {selectedLayer
            ? selectedLayer.summary
            : "12-column minimal monochrome Bento portfolio frame."}
        </p>

        <div className="grid grid-cols-2 gap-1.5 text-[11px]">
          <div className="rounded border border-[var(--ui-border)] bg-[var(--ui-tabbar)] px-2 py-1">
            <span className="block text-[9.5px] text-[var(--ui-muted)]">Size</span>
            <span className="font-mono-code font-medium">
              {selectedLayer ? selectedLayer.dims : "1120 × 680"}
            </span>
          </div>
          <div className="rounded border border-[var(--ui-border)] bg-[var(--ui-tabbar)] px-2 py-1">
            <span className="block text-[9.5px] text-[var(--ui-muted)]">Radius</span>
            <span className="font-mono-code font-medium">14 px</span>
          </div>
        </div>
      </div>

      {/* Export */}
      <div className="px-3.5 py-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[11.5px] font-semibold">Export</span>
          <Plus size={12} className="text-[var(--ui-muted)]" />
        </div>
        <button
          onClick={onCopyEmail}
          className="w-full rounded-md border border-[var(--ui-border)] bg-[var(--ui-tabbar)] py-1.5 text-[11.5px] text-[var(--ui-muted)] transition hover:text-[var(--ui-text)]"
        >
          Copy Contact Email
        </button>
      </div>
    </aside>
  );
}
