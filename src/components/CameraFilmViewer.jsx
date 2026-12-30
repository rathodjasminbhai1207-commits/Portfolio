import React, { useCallback, useEffect, useRef, useState } from "react";

/**
 * Synthesizes a short mechanical 35mm SLR shutter / film advance click using Web Audio.
 */
let camAudioCtx = null;
function playShutterSound(kind = "shutter") {
  try {
    if (!camAudioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      camAudioCtx = new AC();
    }
    if (camAudioCtx.state === "suspended") {
      camAudioCtx.resume().catch(() => {});
    }
    const ctx = camAudioCtx;
    const now = ctx.currentTime;

    // Crisp short filtered noise burst for mechanical shutter / film advance
    const bufferSize = Math.floor(ctx.sampleRate * (kind === "advance" ? 0.045 : 0.075));
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const env = Math.pow(1 - i / bufferSize, kind === "advance" ? 2.4 : 1.8);
      data[i] = (Math.random() * 2 - 1) * env;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(kind === "advance" ? 2400 : 1850, now);
    filter.Q.setValueAtTime(1.4, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(kind === "advance" ? 0.14 : 0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + (kind === "advance" ? 0.045 : 0.075));

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
  } catch {
    // Ignore browser audio restrictions
  }
}

/**
 * Vintage 35mm SLR Camera Viewfinder & Sliding Film Strip Modal Overlay
 * triggered directly below the zoomed-in shelf camera.
 */
export default function CameraFilmViewer({ images, soundEnabled, onClose }) {
  const [idx, setIdx] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const dragStartXRef = useRef(null);
  const pointerIdRef = useRef(null);

  const count = images.length;

  const goTo = useCallback(
    (nextIdx) => {
      const clamped = (nextIdx + count) % count;
      setIdx(clamped);
      if (soundEnabled !== false) playShutterSound("advance");
    },
    [count, soundEnabled]
  );

  // Initial mechanical shutter sound when viewfinder opens
  useEffect(() => {
    if (soundEnabled !== false) playShutterSound("shutter");
  }, [soundEnabled]);

  // Keyboard ArrowLeft / ArrowRight / Escape support
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goTo(idx + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goTo(idx - 1);
      } else if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [idx, goTo, onClose]);

  const handlePointerDown = (e) => {
    dragStartXRef.current = e.clientX;
    pointerIdRef.current = e.pointerId;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (dragStartXRef.current === null || pointerIdRef.current !== e.pointerId) return;
    setDragOffset(e.clientX - dragStartXRef.current);
  };

  const handlePointerUp = (e) => {
    if (dragStartXRef.current === null || pointerIdRef.current !== e.pointerId) return;
    const dx = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    pointerIdRef.current = null;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    setDragOffset(0);
    if (dx < -45) {
      goTo(idx + 1);
    } else if (dx > 45) {
      goTo(idx - 1);
    }
  };

  return (
    <div
      role="dialog"
      aria-label="35mm Film Photography Viewer"
      className="pointer-events-auto fixed inset-x-0 bottom-4 z-40 mx-auto flex w-[min(88vw,520px)] flex-col items-center px-2 transition-all duration-500 ease-out"
      style={{ animation: "crt-warm-anim 420ms ease-out forwards" }}
    >
      {/* Brushed Aluminum & Black Leatherette Camera Back Chassis */}
      <div className="w-full overflow-hidden rounded-[14px] border border-[#a1a1aa]/35 bg-[#131316] shadow-[0_28px_70px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.2)]">
        {/* Top Brushed Silver Camera Plate */}
        <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-b from-[#d4d4d8] via-[#b4b4bc] to-[#8f8f99] px-4 py-2 text-[#18181b]">
          <div className="flex items-center gap-2.5">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#ef4444] shadow-[0_0_6px_rgba(239,68,68,0.8)]" />
            <span className="font-chivo text-[11px] font-bold tracking-[0.14em] uppercase">
              35MM SLR · KODAK 400
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden rounded bg-[#18181b]/90 px-2 py-0.5 font-chivo text-[10px] font-semibold text-[#f4f4f5] sm:inline">
              EXP {String(idx + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-md border border-[#18181b]/30 bg-[#18181b] px-2.5 py-1 font-chivo text-[10px] font-semibold text-[#f4f4f5] transition-colors hover:bg-[#27272a]"
            >
              Close (Esc)
            </button>
          </div>
        </div>

        {/* Perforated Top Film Sprocket Holes */}
        <div
          aria-hidden="true"
          className="flex h-3.5 items-center justify-between bg-[#09090b] px-3"
        >
          {Array.from({ length: 18 }).map((_, i) => (
            <span
              key={i}
              className="h-1.5 w-2.5 rounded-[1px] bg-[#27272a] shadow-inner"
            />
          ))}
        </div>

        {/* Interactive Sliding Optical Viewfinder Viewport */}
        <div className="relative bg-[#09090b] px-3 py-1">
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative aspect-[16/9] w-full touch-pan-y cursor-grab overflow-hidden rounded-[4px] border border-white/10 bg-[#050507] active:cursor-grabbing"
          >
            {/* Horizontal Sliding Film Track */}
            <div
              style={{
                transform: `translate3d(calc(${-idx * 100}% + ${dragOffset}px), 0, 0)`,
                transition: dragOffset !== 0 ? "none" : "transform 460ms cubic-bezier(0.22, 1, 0.36, 1)"
              }}
              className="flex h-full w-full"
            >
              {images.map((src, i) => (
                <div key={src} className="relative h-full w-full shrink-0 select-none">
                  <img
                    src={src}
                    alt={`Memory photograph ${i + 1}`}
                    draggable={false}
                    className="h-full w-full object-contain"
                  />
                </div>
              ))}
            </div>

            {/* Subtle Viewfinder Framing Brackets & Orange Film Timestamp */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 border border-white/12"
            >
              <span className="absolute -top-[1px] -left-[1px] h-3 w-3 border-t-2 border-l-2 border-white/55" />
              <span className="absolute -top-[1px] -right-[1px] h-3 w-3 border-t-2 border-r-2 border-white/55" />
              <span className="absolute -bottom-[1px] -left-[1px] h-3 w-3 border-b-2 border-l-2 border-white/55" />
              <span className="absolute right-2 bottom-1.5 font-chivo text-[10px] font-bold tracking-widest text-[#fb923c]/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
                FRAME {String(idx + 1).padStart(2, "0")} · 50MM f/2.8
              </span>
            </div>

            {/* Left / Right Tactile Film Advance Buttons */}
            <button
              type="button"
              aria-label="Previous photo"
              onClick={(e) => {
                e.stopPropagation();
                goTo(idx - 1);
              }}
              className="absolute top-1/2 left-2.5 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#09090b]/75 text-lg text-[#f4f4f5] backdrop-blur-sm transition-all hover:scale-105 hover:bg-[#f4f4f5] hover:text-[#09090b]"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={(e) => {
                e.stopPropagation();
                goTo(idx + 1);
              }}
              className="absolute top-1/2 right-2.5 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#09090b]/75 text-lg text-[#f4f4f5] backdrop-blur-sm transition-all hover:scale-105 hover:bg-[#f4f4f5] hover:text-[#09090b]"
            >
              ›
            </button>
          </div>
        </div>

        {/* Perforated Bottom Film Sprocket Holes */}
        <div
          aria-hidden="true"
          className="flex h-3.5 items-center justify-between bg-[#09090b] px-3"
        >
          {Array.from({ length: 18 }).map((_, i) => (
            <span
              key={i}
              className="h-1.5 w-2.5 rounded-[1px] bg-[#27272a] shadow-inner"
            />
          ))}
        </div>

        {/* Bottom Pebble Leatherette Filmstrip Thumbnail Selector */}
        <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-[#141418] px-4 py-2.5">
          <div className="flex items-center gap-2 overflow-x-auto py-0.5">
            {images.map((src, i) => {
              const active = i === idx;
              return (
                <button
                  key={src}
                  type="button"
                  aria-label={`View photo ${i + 1}`}
                  onClick={() => goTo(i)}
                  className={`relative h-10 w-14 shrink-0 cursor-pointer overflow-hidden rounded-[3px] border-2 transition-all ${
                    active
                      ? "scale-105 border-[#fb923c] opacity-100 shadow-[0_0_12px_rgba(251,146,60,0.45)]"
                      : "border-white/15 opacity-55 hover:opacity-90"
                  }`}
                >
                  <img
                    src={src}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              );
            })}
          </div>
          <span className="hidden shrink-0 font-chivo text-[10px] text-[#a1a1aa] sm:inline">
            Drag / Slide / ← →
          </span>
        </div>
      </div>
    </div>
  );
}
