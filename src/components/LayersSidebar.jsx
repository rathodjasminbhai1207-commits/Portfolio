import { ChevronDown, ChevronRight, Search, Plus, PanelLeft } from "lucide-react";
import { BENTO_LAYERS, EDITORIAL_LAYERS, PIXEL_LAYERS, DESIGNER_INFO } from "../data/portfolioData";

const FIGMA_PAGES = ["Pixel Craft", "Editorial Minimal", "Bento UI", "Case Studies", "Wireframe"];

export default function LayersSidebar({
  isOpen,
  onToggleLeft,
  activePage,
  onSelectPage,
  selectedLayerId,
  onSelectLayer,
  onOpenQuickActions
}) {
  return (
    <aside
      aria-label="Pages and Layers"
      className={`z-20 hidden shrink-0 flex-col border-r border-[var(--ui-border)] bg-[var(--ui-bg)] transition-all duration-200 md:flex ${isOpen ? "w-[218px] opacity-100" : "-ml-[218px] w-[218px] opacity-0 pointer-events-none"
        }`}
    >
      {/* File Title */}
      <div className="flex items-start justify-between border-b border-[var(--ui-border)] px-3.5 py-2.5">
        <div>
          <div className="flex items-center gap-1 text-[13px] font-semibold text-[var(--ui-text)]">
            <span className="truncate">{DESIGNER_INFO.name}</span>
            <ChevronDown size={12} className="text-[var(--ui-muted)]" />
          </div>
          <div className="text-[11px] text-[var(--ui-muted)]">Drafts · Portfolio.fig</div>
        </div>

        <button
          onClick={onToggleLeft}
          title="Collapse Sidebar (\)"
          className="inline-flex h-6 w-6 items-center justify-center rounded text-[var(--ui-muted)] hover:bg-[var(--ui-hover)] hover:text-[var(--ui-text)]"
        >
          <PanelLeft size={14} />
        </button>
      </div>

      {/* Pages */}
      <div className="border-b border-[var(--ui-border)] px-2.5 py-2.5">
        <div className="mb-1.5 flex items-center justify-between px-1.5">
          <span className="text-[11.5px] font-semibold text-[var(--ui-text)]">Pages</span>
          <div className="flex items-center gap-1 text-[var(--ui-muted)]">
            <button
              onClick={onOpenQuickActions}
              title="Search"
              className="rounded p-0.5 hover:bg-[var(--ui-hover)] hover:text-[var(--ui-text)]"
            >
              <Search size={12} />
            </button>
            <button
              onClick={() => onSelectPage("Pixel Craft")}
              title="Pixel Craft"
              className="rounded p-0.5 hover:bg-[var(--ui-hover)] hover:text-[var(--ui-text)]"
            >
              <Plus size={12} />
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-0.5">
          {FIGMA_PAGES.map((page) => {
            const active = activePage === page;
            return (
              <button
                key={page}
                onClick={() => onSelectPage(page)}
                className={`w-full rounded-md px-2.5 py-1.5 text-left text-[12px] transition ${active
                  ? "bg-[var(--ui-active)] font-medium text-[var(--ui-text)]"
                  : "text-[var(--ui-muted)] hover:bg-[var(--ui-hover)] hover:text-[var(--ui-text)]"
                  }`}
              >
                {page}
              </button>
            );
          })}
        </div>
      </div>

      {/* Layers */}
      <div className="flex flex-1 flex-col overflow-y-auto px-2 py-2.5">
        <div className="mb-1.5 px-2 text-[11.5px] font-semibold text-[var(--ui-text)]">Layers</div>

        <button
          onClick={() => onSelectLayer(null)}
          className={`flex w-full items-center gap-1.5 rounded-md px-2 py-1.5 text-left text-[12px] transition ${selectedLayerId === null
            ? "bg-[var(--ui-active)] font-medium text-[var(--ui-text)]"
            : "text-[var(--ui-muted)] hover:bg-[var(--ui-hover)] hover:text-[var(--ui-text)]"
            }`}
        >
          <ChevronDown size={11} className="shrink-0 opacity-60" />
          <span className="font-mono-code text-[11px] opacity-75">#</span>
          <span className="truncate">
            {activePage === "Bento UI"
              ? "Bento_Desktop"
              : activePage === "Editorial Minimal"
                ? "Editorial_Minimal"
                : "Pixel_Craft"}
          </span>
        </button>

        <div className="flex flex-col gap-0.5 pl-4">
          {(activePage === "Bento UI"
            ? BENTO_LAYERS
            : activePage === "Editorial Minimal"
              ? EDITORIAL_LAYERS
              : PIXEL_LAYERS
          ).map((layer) => {
            const active = selectedLayerId === layer.id;
            return (
              <button
                key={layer.id}
                onClick={() => onSelectLayer(layer)}
                className={`flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left text-[11.5px] transition ${active
                  ? "bg-[var(--ui-active)] font-medium text-[var(--ui-text)]"
                  : "text-[var(--ui-muted)] hover:bg-[var(--ui-hover)] hover:text-[var(--ui-text)]"
                  }`}
              >
                <ChevronRight size={10} className="shrink-0 opacity-40" />
                <span className="font-mono-code text-[10.5px] opacity-70">□</span>
                <span className="truncate">{layer.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}

