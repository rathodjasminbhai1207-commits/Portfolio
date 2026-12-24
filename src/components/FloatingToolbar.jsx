import {
  MousePointer,
  Hash,
  Square,
  PenTool,
  Grid,
  Maximize2,
  Trash2,
  HelpCircle
} from "lucide-react";

export default function FloatingToolbar({
  drawMode,
  onSetDrawMode,
  onClearDrawing,
  wireframeMode,
  onToggleWireframe,
  focusMode,
  onToggleFocus,
  onSelectPage,
  onOpenHelp
}) {
  return (
    <>
      <div className="fixed bottom-3.5 left-1/2 z-40 flex -translate-x-1/2 flex-col items-center gap-2">
        {drawMode && (
          <div className="flex items-center gap-2 rounded-full border border-[var(--ui-border)] bg-[var(--ui-bg)] px-3.5 py-1 text-[11.5px] text-[var(--ui-text)] shadow-lg">
            <span>Pen active (draw on Bento)</span>
            <span className="h-3 w-[1px] bg-[var(--ui-border)]" />
            <button
              type="button"
              onClick={onClearDrawing}
              className="inline-flex items-center gap-1 text-[var(--ui-muted)] hover:text-[var(--ui-text)]"
            >
              <Trash2 size={12} />
              Clear
            </button>
          </div>
        )}

        <div
          role="toolbar"
          aria-label="Figma Canvas Toolbar"
          className="flex items-center gap-1 rounded-xl border border-[var(--ui-border)] bg-[var(--ui-bg)] p-1.5 shadow-2xl"
        >
          <IconTool
            active={!drawMode}
            onClick={() => onSetDrawMode(false)}
            title="Select (V)"
            icon={<MousePointer size={15} />}
          />
          <IconTool
            onClick={() => onSelectPage("Pixel Craft")}
            title="Pixel Craft Frame"
            icon={<Hash size={15} />}
          />
          <IconTool
            onClick={() => onSelectPage("Case Studies")}
            title="Case Studies"
            icon={<Square size={15} />}
          />
          <IconTool
            active={drawMode}
            onClick={() => onSetDrawMode(!drawMode)}
            title="Draw Pen (D)"
            icon={<PenTool size={15} />}
          />

          <div className="ml-1 flex items-center gap-0.5 rounded-lg border border-[var(--ui-border)] bg-[var(--ui-tabbar)] p-0.5">
            <IconTool
              active={wireframeMode}
              onClick={onToggleWireframe}
              title="Wireframe Mode (Shift+O)"
              icon={<Grid size={14} />}
            />
            <IconTool
              active={focusMode}
              onClick={onToggleFocus}
              title="Focus Mode (\)"
              icon={<Maximize2 size={14} />}
            />
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onOpenHelp}
        title="Quick Actions (Ctrl+K)"
        aria-label="Shortcuts"
        className="fixed right-4 bottom-3.5 z-30 hidden h-8 w-8 items-center justify-center rounded-full border border-[var(--ui-border)] bg-[var(--ui-bg)] text-[var(--ui-muted)] shadow-lg transition hover:text-[var(--ui-text)] md:inline-flex"
      >
        <HelpCircle size={15} />
      </button>
    </>
  );
}

function IconTool({ active, onClick, title, icon }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition ${
        active
          ? "bg-[#FF4D00] text-white"
          : "text-[var(--ui-muted)] hover:bg-[var(--ui-hover)] hover:text-[var(--ui-text)]"
      }`}
    >
      {icon}
    </button>
  );
}

