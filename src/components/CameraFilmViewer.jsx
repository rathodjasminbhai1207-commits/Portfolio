import React, { useCallback, useEffect, useRef, useState } from "react";

/**
 * Synthesizes crisp mechanical 35mm SLR shutter and dial clicks via Web Audio.
 */
let camAudioCtx = null;
function playCameraAudio(kind = "advance") {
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

    if (kind === "beep") {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(1920, now);
      osc.frequency.setValueAtTime(2400, now + 0.04);
      g.gain.setValueAtTime(0.035, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.095);
      return;
    }

    const dur = kind === "shutter" ? 0.085 : 0.042;
    const bufferSize = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const env = Math.pow(1 - i / bufferSize, kind === "shutter" ? 1.7 : 2.5);
      data[i] = (Math.random() * 2 - 1) * env;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(kind === "shutter" ? 1750 : 2550, now);
    filter.Q.setValueAtTime(1.3, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(kind === "shutter" ? 0.24 : 0.13, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
  } catch {
    // Ignore autoplay errors
  }
}

/**
 * Interactive razor-sharp HD Retro Camera (`camera-hd.png`, 926x636) view.
 * Lets the user view, slide, grid-browse, and toggle HUD inside the real camera's LCD screen
 * using the actual physical rear camera buttons, swipe/drag, or keyboard arrows.
 */
export default function CameraFilmViewer({ images, soundEnabled, onClose }) {
  const [idx, setIdx] = useState(0);
  const [gridMode, setGridMode] = useState(false);
  const [showHud, setShowHud] = useState(true);
  const [shutterFlash, setShutterFlash] = useState(false);
  const [pressedBtn, setPressedBtn] = useState(null);
  const [dragOffset, setDragOffset] = useState(0);
  const [entered, setEntered] = useState(false);

  const dragStartXRef = useRef(null);
  const pointerIdRef = useRef(null);
  const count = images.length;

  useEffect(() => {
    const id = window.setTimeout(() => setEntered(true), 320);
    return () => window.clearTimeout(id);
  }, []);

  const flashButton = useCallback((btn) => {
    setPressedBtn(btn);
    setTimeout(() => setPressedBtn((cur) => (cur === btn ? null : cur)), 130);
  }, []);

  const goTo = useCallback(
    (nextIdx) => {
      const clamped = (nextIdx + count) % count;
      setIdx(clamped);
      setGridMode(false);
      if (soundEnabled !== false) playCameraAudio("advance");
    },
    [count, soundEnabled]
  );

  const triggerShutter = useCallback(() => {
    flashButton("shutter");
    setShutterFlash(true);
    setTimeout(() => setShutterFlash(false), 160);
    if (soundEnabled !== false) {
      playCameraAudio("beep");
      setTimeout(() => playCameraAudio("shutter"), 70);
    }
  }, [flashButton, soundEnabled]);

  useEffect(() => {
    if (soundEnabled !== false) playCameraAudio("shutter");
  }, [soundEnabled]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        flashButton("right");
        goTo(idx + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        flashButton("left");
        goTo(idx - 1);
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerShutter();
      } else if (e.key === "m" || e.key === "M") {
        flashButton("menu");
        setGridMode((g) => !g);
        if (soundEnabled !== false) playCameraAudio("advance");
      } else if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [idx, goTo, triggerShutter, flashButton, onClose, soundEnabled]);

  const handlePointerDown = (e) => {
    if (gridMode) return;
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
    if (dx < -35) {
      flashButton("right");
      goTo(idx + 1);
    } else if (dx > 35) {
      flashButton("left");
      goTo(idx - 1);
    }
  };

  return (
    <div
      role="dialog"
      aria-label="Retro Camera Live View"
      onClick={onClose}
      className={`pointer-events-auto fixed inset-0 z-40 flex flex-col items-center justify-center p-4 transition-all duration-500 ease-out ${
        entered ? "bg-black/60 backdrop-blur-[5px] opacity-100" : "bg-black/0 opacity-0"
      }`}
    >
      {/* Held HD Retro Camera Body Container (`926x636` aspect ratio, crystal sharp at any size) */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          aspectRatio: "926 / 636",
          width: "min(92vw, calc(82vh * 926 / 636), 860px)",
          transform: entered ? "scale(1)" : "scale(0.68)"
        }}
        className="relative transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] select-none drop-shadow-[0_32px_70px_rgba(0,0,0,0.88)]"
      >
        {/* Top-Right Close / Put Camera Back Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute -top-9 right-0 z-40 cursor-pointer rounded-md border border-white/25 bg-[#09090b]/85 px-2.5 py-1 font-chivo text-[11px] font-medium text-[#f4f4f5] transition-colors hover:bg-[#f4f4f5] hover:text-[#09090b]"
        >
          Put Back (Esc)
        </button>

        {/* Razor-Sharp Real Photographed Camera Body PNG (`camera-hd.png`) */}
        <img
          src="/retro-pc/camera-hd.png"
          alt="Retro 35mm Camera Rear View"
          draggable={false}
          className="pointer-events-none h-full w-full select-none"
        />

        {/* LIVE CAMERA LCD DISPLAY MAPPED PIXEL-EXACT INTO CAMERA'S SCREEN (`10.04%, 45.28%, 49.89%, 46.07%`) */}
        <div
          style={{
            left: "10.04%",
            top: "45.28%",
            width: "49.89%",
            height: "46.07%"
          }}
          className="absolute z-20 overflow-hidden rounded-[3px] bg-[#060708]"
        >
          {gridMode ? (
            /* Camera Roll Playback Grid inside Camera LCD */
            <div className="grid h-full w-full grid-cols-3 grid-rows-2 gap-1.5 bg-[#09090b] p-2">
              {images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => goTo(i)}
                  className={`group relative cursor-pointer overflow-hidden rounded-[2px] border transition-all ${
                    i === idx
                      ? "border-[#fb923c] ring-1 ring-[#fb923c]"
                      : "border-white/15 opacity-80 hover:opacity-100"
                  }`}
                >
                  <img src={src} alt={`Memory ${i + 1}`} className="h-full w-full object-cover" />
                  <span className="absolute right-1 bottom-0.5 bg-black/75 px-1 font-chivo text-[9px] font-bold text-[#f4f4f5]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => setGridMode(false)}
                className="flex cursor-pointer flex-col items-center justify-center rounded-[2px] border border-dashed border-white/25 bg-white/5 font-chivo text-[10px] text-[#a1a1aa] hover:border-white/50 hover:text-white"
              >
                <span>LIVE VIEW</span>
                <span className="text-[8px] opacity-70">(OK)</span>
              </button>
            </div>
          ) : (
            /* Sliding Photo Playback Inside Real Camera Screen */
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative h-full w-full touch-pan-y cursor-grab overflow-hidden active:cursor-grabbing"
            >
              <div
                style={{
                  transform: `translate3d(calc(${-idx * 100}% + ${dragOffset}px), 0, 0)`,
                  transition:
                    dragOffset !== 0 ? "none" : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)"
                }}
                className="flex h-full w-full"
              >
                {images.map((src, i) => (
                  <div key={src} className="relative h-full w-full shrink-0 select-none">
                    <img
                      src={src}
                      alt={`Camera memory ${i + 1}`}
                      draggable={false}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>

              {/* Authentic Camera Viewfinder / Playback HUD Inside LCD */}
              {showHud && (
                <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-2.5 text-[#f4f4f5] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]">
                  {/* Top Exposure Status Strip */}
                  <div className="flex items-center justify-between font-chivo text-[9px] font-semibold tracking-wider sm:text-[10px]">
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-[2px] bg-black/55 px-1.5 py-[1px] text-[#4ade80]">
                        ▶ PLAY
                      </span>
                      <span className="rounded-[2px] bg-black/55 px-1.5 py-[1px]">RAW+F</span>
                    </div>
                    <div className="flex items-center gap-1.5 rounded-[2px] bg-black/55 px-1.5 py-[1px]">
                      <span>{idx + 1}/{count}</span>
                      <span className="inline-flex h-2.5 w-4 items-center rounded-[1px] border border-white/80 p-[1px]">
                        <span className="h-full w-3/4 bg-[#4ade80]" />
                      </span>
                    </div>
                  </div>

                  {/* Center Autofocus Reticle Brackets */}
                  <div className="mx-auto flex h-12 w-16 items-center justify-center opacity-75">
                    <div className="relative h-full w-full">
                      <span className="absolute top-0 left-0 h-2.5 w-2.5 border-t border-l border-white/80" />
                      <span className="absolute top-0 right-0 h-2.5 w-2.5 border-t border-r border-white/80" />
                      <span className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-white/80" />
                      <span className="absolute right-0 bottom-0 h-2.5 w-2.5 border-r border-b border-white/80" />
                      <span className="absolute top-1/2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#4ade80]/90" />
                    </div>
                  </div>

                  {/* Bottom Shooting Parameters & Slide Dots */}
                  <div className="flex items-center justify-between font-chivo text-[9px] font-medium sm:text-[10px]">
                    <span className="rounded-[2px] bg-black/55 px-1.5 py-[1px]">
                      1/250s · f/2.8 · ISO 400
                    </span>
                    <div className="pointer-events-auto flex items-center gap-1 rounded-full bg-black/60 px-2 py-1">
                      {images.map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          aria-label={`Photo ${i + 1}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            goTo(i);
                          }}
                          className={`h-1.5 cursor-pointer rounded-full transition-all ${
                            i === idx ? "w-3.5 bg-[#fb923c]" : "w-1.5 bg-white/45 hover:bg-white/85"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Subtle LCD Glass Reflection Sheen */}
              <div
                aria-hidden="true"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.09) 0%, transparent 42%)"
                }}
                className="pointer-events-none absolute inset-0"
              />
            </div>
          )}

          {/* Mechanical Shutter Capture Flash */}
          {shutterFlash && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-white/80 transition-opacity duration-150"
            />
          )}
        </div>

        {/* PHYSICAL CLICKABLE HARDWARE BUTTONS MAPPED ONTO REAL CAMERA BODY */}
        {/* 1) Top-Right Shutter Release Button */}
        <button
          type="button"
          aria-label="Shutter button"
          title="Shutter (Space)"
          onClick={triggerShutter}
          style={{
            left: "76.2%",
            top: "14.2%",
            width: "9.2%",
            height: "9.5%",
            background: pressedBtn === "shutter" ? "rgba(255,255,255,0.28)" : "transparent"
          }}
          className="group absolute z-30 cursor-pointer rounded-full transition-colors duration-100"
        />

        {/* 2) Silver Button Right of Optical Viewfinder (Playback Grid / Live Toggle) */}
        <button
          type="button"
          aria-label="Toggle playback grid"
          title="Grid View"
          onClick={() => {
            flashButton("play");
            setGridMode((g) => !g);
            if (soundEnabled !== false) playCameraAudio("advance");
          }}
          style={{
            left: "65.8%",
            top: "26.5%",
            width: "6.0%",
            height: "8.8%",
            background: pressedBtn === "play" ? "rgba(255,255,255,0.25)" : "transparent"
          }}
          className="absolute z-30 cursor-pointer rounded-full transition-colors duration-100"
        />

        {/* 3) MENU Button (Toggles Thumbnail Grid inside Camera Screen) */}
        <button
          type="button"
          aria-label="Camera MENU (Photo Grid)"
          title="MENU / Grid"
          onClick={() => {
            flashButton("menu");
            setGridMode((g) => !g);
            if (soundEnabled !== false) playCameraAudio("advance");
          }}
          style={{
            left: "73.2%",
            top: "47.8%",
            width: "6.5%",
            height: "9.4%",
            background: pressedBtn === "menu" ? "rgba(255,255,255,0.24)" : "transparent"
          }}
          className="absolute z-30 cursor-pointer rounded-full transition-colors duration-100"
        />

        {/* 4) 4-Way Rear Dial: Left (< Prev), Right (> Next), Up, Down, Center OK */}
        <button
          type="button"
          aria-label="Previous photo"
          title="Previous Photo (Left Arrow)"
          onClick={() => {
            flashButton("left");
            goTo(idx - 1);
          }}
          style={{
            left: "73.5%",
            top: "64.8%",
            width: "5.2%",
            height: "8.4%",
            background: pressedBtn === "left" ? "rgba(255,255,255,0.24)" : "transparent"
          }}
          className="absolute z-30 cursor-pointer rounded-full transition-colors duration-100"
        />
        <button
          type="button"
          aria-label="Next photo"
          title="Next Photo (Right Arrow)"
          onClick={() => {
            flashButton("right");
            goTo(idx + 1);
          }}
          style={{
            left: "82.6%",
            top: "64.8%",
            width: "5.2%",
            height: "8.4%",
            background: pressedBtn === "right" ? "rgba(255,255,255,0.24)" : "transparent"
          }}
          className="absolute z-30 cursor-pointer rounded-full transition-colors duration-100"
        />
        <button
          type="button"
          aria-label="Toggle info HUD"
          onClick={() => {
            flashButton("up");
            setShowHud((h) => !h);
            if (soundEnabled !== false) playCameraAudio("advance");
          }}
          style={{
            left: "78.0%",
            top: "58.6%",
            width: "5.2%",
            height: "7.0%",
            background: pressedBtn === "up" ? "rgba(255,255,255,0.24)" : "transparent"
          }}
          className="absolute z-30 cursor-pointer rounded-full transition-colors duration-100"
        />
        <button
          type="button"
          aria-label="Toggle grid view"
          onClick={() => {
            flashButton("down");
            setGridMode((g) => !g);
            if (soundEnabled !== false) playCameraAudio("advance");
          }}
          style={{
            left: "78.0%",
            top: "72.6%",
            width: "5.2%",
            height: "7.0%",
            background: pressedBtn === "down" ? "rgba(255,255,255,0.24)" : "transparent"
          }}
          className="absolute z-30 cursor-pointer rounded-full transition-colors duration-100"
        />
        <button
          type="button"
          aria-label="OK / Shutter Capture"
          title="OK"
          onClick={() => {
            if (gridMode) {
              flashButton("ok");
              setGridMode(false);
              if (soundEnabled !== false) playCameraAudio("advance");
            } else {
              triggerShutter();
            }
          }}
          style={{
            left: "77.8%",
            top: "64.6%",
            width: "5.8%",
            height: "8.6%",
            background: pressedBtn === "ok" ? "rgba(255,255,255,0.25)" : "transparent"
          }}
          className="absolute z-30 cursor-pointer rounded-full transition-colors duration-100"
        />

        {/* 5) DISP Button (Toggles Viewfinder HUD Overlay Inside Camera Screen) */}
        <button
          type="button"
          aria-label="Camera DISP (Toggle Viewfinder HUD)"
          title="DISP / Toggle HUD"
          onClick={() => {
            flashButton("disp");
            setShowHud((h) => !h);
            if (soundEnabled !== false) playCameraAudio("advance");
          }}
          style={{
            left: "73.2%",
            top: "81.8%",
            width: "6.2%",
            height: "8.8%",
            background: pressedBtn === "disp" ? "rgba(255,255,255,0.24)" : "transparent"
          }}
          className="absolute z-30 cursor-pointer rounded-full transition-colors duration-100"
        />

        {/* Subtle Bottom Instruction Caption */}
        <p className="mt-2.5 text-center font-chivo text-[11px] text-[#d4d4d8]/85">
          Slide photos on LCD or click camera <span className="text-white">‹ ›</span> /{" "}
          <span className="text-white">MENU</span> (Grid) · <span className="text-white">DISP</span> (HUD) ·{" "}
          <span className="text-white">Shutter</span>
        </p>
      </div>
    </div>
  );
}
