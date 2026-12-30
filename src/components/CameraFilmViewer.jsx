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
    // Ignore browser audio errors
  }
}

/**
 * Photorealistic HD Retro Camera (`camera-hd.png`, 926x636) seated directly
 * on the upper-left wooden shelf (`patiya`) beside the 90s radio, always showing the live LCD photo.
 * Clicking zooms the room camera right onto this shelf spot so users can slide photos & use its rear buttons.
 */
export default function CameraFilmViewer({
  images,
  isZoomed,
  nightLamp,
  soundEnabled,
  scaleK,
  onZoomIn
}) {
  const [idx, setIdx] = useState(0);
  const [screenOn, setScreenOn] = useState(false);
  const [gridMode, setGridMode] = useState(false);
  const [showHud, setShowHud] = useState(true);
  const [shutterFlash, setShutterFlash] = useState(false);
  const [pressedBtn, setPressedBtn] = useState(null);
  const [dragOffset, setDragOffset] = useState(0);

  const dragStartXRef = useRef(null);
  const pointerIdRef = useRef(null);
  const count = images.length;
  const k = Math.max(1, scaleK || 1);
  const hudFont = Math.max(7, k * 1.05);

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
    if (!isZoomed) {
      setScreenOn(false);
      setGridMode(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setScreenOn(true);
      if (soundEnabled !== false) {
        playCameraAudio("beep");
      }
    }, 1080);
    return () => window.clearTimeout(timer);
  }, [isZoomed, soundEnabled]);

  useEffect(() => {
    if (!screenOn) return;
    const onKeyDown = (e) => {
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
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
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [screenOn, idx, goTo, triggerShutter, flashButton, soundEnabled]);

  const handlePointerDown = (e) => {
    if (!screenOn || gridMode) return;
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
    if (dx < -30) {
      flashButton("right");
      goTo(idx + 1);
    } else if (dx > 30) {
      flashButton("left");
      goTo(idx - 1);
    }
  };

  return (
    <div
      style={{
        left: "27.22%",
        top: "8.10%",
        width: "6.20%",
        aspectRatio: "926 / 636"
      }}
      onClick={(e) => {
        e.stopPropagation();
        if (!isZoomed) onZoomIn();
      }}
      className={`pointer-events-auto absolute z-20 select-none ${
        isZoomed ? "cursor-default" : "cursor-pointer"
      }`}
    >
      {/* Floating "Photography" Cue Centered Directly Below Camera (no double translate-x-1/2!) */}
      {!isZoomed && (
        <div
          aria-hidden="true"
          style={{ left: "50%", top: "108%" }}
          className="click-hint-bob-below pointer-events-none absolute flex flex-col items-center gap-[1px]"
        >
          <svg
            viewBox="0 0 10 6"
            width="8"
            height="5"
            aria-hidden="true"
            className="text-[#f4f4f5] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]"
          >
            <path d="M1 5 L5 1 L9 5 Z" fill="currentColor" />
          </svg>
          <span className="rounded-[2px] border border-[#f4f4f5]/75 bg-[#070709]/92 px-1.5 py-[1px] font-chivo text-[9px] leading-tight font-medium tracking-wide whitespace-nowrap text-[#f4f4f5]">
            Photography
          </span>
        </div>
      )}

      {/* Grounded Shelf Contact Shadow Resting On Top Plane of Walnut Plank (Anchors Camera On Shelf) */}
      <div
        aria-hidden="true"
        style={{
          left: "-5%",
          right: "0%",
          bottom: "-3.5%",
          height: "13%",
          background:
            "radial-gradient(ellipse 60% 55% at 46% 52%, rgba(8, 5, 3, 0.88) 0%, rgba(12, 7, 4, 0.45) 58%, transparent 100%)",
          filter: "blur(3px)"
        }}
        className="pointer-events-none absolute transition-all duration-700"
      />

      {/* Crisp 926x636 HD Rear Camera Body Sprite Seated On Shelf with Natural Dim Corner Shading */}
      <img
        src="/retro-pc/camera-hd.png"
        alt="Retro 35mm Camera on Shelf"
        draggable={false}
        style={{
          filter: nightLamp
            ? isZoomed
              ? "brightness(0.74) sepia(0.16) contrast(1.04) drop-shadow(-4px 5px 8px rgba(0,0,0,0.84))"
              : "brightness(0.24) sepia(0.22) contrast(1.06) drop-shadow(-3px 4px 7px rgba(0,0,0,0.92))"
            : isZoomed
              ? "brightness(0.82) sepia(0.15) saturate(0.95) contrast(1.03) drop-shadow(-4px 5px 8px rgba(18,10,5,0.62))"
              : "brightness(0.74) sepia(0.18) saturate(0.94) contrast(1.04) drop-shadow(-3px 4px 6px rgba(18,10,5,0.58))"
        }}
        className="pointer-events-none h-full w-full transition-all duration-700 ease-in-out select-none"
      />

      {/* Camera LCD Screen: Stays Dark Glass OFF Until Camera Zoom Arrives (`screenOn`), Then Powers On */}
      <div
        style={{
          left: "10.04%",
          top: "45.28%",
          width: "49.89%",
          height: "46.07%"
        }}
        className="absolute z-20 overflow-hidden rounded-[2px] bg-[#060708]"
      >
        {!screenOn ? (
          /* Realistic Dark Powered-Off Glass Reflection Before Zoom Arrives */
          <div
            aria-hidden="true"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 38%, rgba(0,0,0,0.35) 100%)"
            }}
            className="h-full w-full"
          />
        ) : gridMode ? (
          <div className="grid h-full w-full grid-cols-3 grid-rows-2 gap-[2px] bg-[#09090b] p-[3px]">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goTo(i);
                }}
                className={`relative cursor-pointer overflow-hidden rounded-[1px] border transition-all ${
                  i === idx
                    ? "border-[#fb923c] ring-1 ring-[#fb923c]"
                    : "border-white/15 opacity-80 hover:opacity-100"
                }`}
              >
                <img src={src} alt={`Memory ${i + 1}`} className="h-full w-full object-cover" />
                <span
                  style={{ fontSize: `${Math.max(7, k * 1.05)}px` }}
                  className="absolute right-[4px] bottom-[3px] bg-black/75 px-[4px] font-chivo font-bold text-[#f4f4f5]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </button>
            ))}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setGridMode(false);
              }}
              style={{ fontSize: `${Math.max(8, k * 1.15)}px` }}
              className="flex cursor-pointer flex-col items-center justify-center rounded-[1px] border border-dashed border-white/25 bg-white/5 font-chivo text-[#a1a1aa] hover:border-white/50 hover:text-white"
            >
              <span>LIVE VIEW</span>
            </button>
          </div>
        ) : (
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`relative h-full w-full touch-pan-y overflow-hidden ${
              isZoomed ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"
            }`}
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

            {/* Authentic Camera Playback HUD Inside Screen (Always visible when showHud is true) */}
            {showHud && (
              <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-[4%] text-[#f4f4f5] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]">
                <div
                  style={{ fontSize: `${hudFont}px` }}
                  className="flex items-center justify-between font-chivo font-semibold tracking-wider"
                >
                  <div className="flex items-center gap-[5px]">
                    <span className="rounded-[2px] bg-black/60 px-[5px] py-[2px] text-[#4ade80]">
                      ▶ PLAY
                    </span>
                    <span className="rounded-[2px] bg-black/60 px-[5px] py-[2px]">RAW</span>
                  </div>
                  <div className="flex items-center gap-[5px] rounded-[2px] bg-black/60 px-[5px] py-[2px]">
                    <span>
                      {idx + 1}/{count}
                    </span>
                    <span
                      style={{
                        width: `${Math.max(10, k * 1.5)}px`,
                        height: `${Math.max(6, k * 0.9)}px`
                      }}
                      className="inline-flex items-center rounded-[1px] border border-white/80 p-[1px]"
                    >
                      <span className="h-full w-3/4 bg-[#4ade80]" />
                    </span>
                  </div>
                </div>

                {/* Center Autofocus Brackets */}
                <div className="mx-auto flex h-[28%] w-[24%] items-center justify-center opacity-80">
                  <div className="relative h-full w-full">
                    <span
                      style={{ width: `${Math.max(6, k * 1.2)}px`, height: `${Math.max(6, k * 1.2)}px` }}
                      className="absolute top-0 left-0 border-t-2 border-l-2 border-white/85"
                    />
                    <span
                      style={{ width: `${Math.max(6, k * 1.2)}px`, height: `${Math.max(6, k * 1.2)}px` }}
                      className="absolute top-0 right-0 border-t-2 border-r-2 border-white/85"
                    />
                    <span
                      style={{ width: `${Math.max(6, k * 1.2)}px`, height: `${Math.max(6, k * 1.2)}px` }}
                      className="absolute bottom-0 left-0 border-b-2 border-l-2 border-white/85"
                    />
                    <span
                      style={{ width: `${Math.max(6, k * 1.2)}px`, height: `${Math.max(6, k * 1.2)}px` }}
                      className="absolute right-0 bottom-0 border-r-2 border-b-2 border-white/85"
                    />
                    <span
                      style={{ width: `${Math.max(4, k * 0.55)}px`, height: `${Math.max(4, k * 0.55)}px` }}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#4ade80]/90"
                    />
                  </div>
                </div>

                {/* Bottom Shooting Specs & Dots */}
                <div
                  style={{ fontSize: `${Math.max(6.5, k * 0.95)}px` }}
                  className="flex items-center justify-between font-chivo font-medium"
                >
                  <span className="rounded-[2px] bg-black/60 px-[5px] py-[2px]">
                    1/250s · f/2.8 · ISO400
                  </span>
                  <div
                    className={`flex items-center gap-[4px] rounded-full bg-black/65 px-[7px] py-[4px] ${
                      isZoomed ? "pointer-events-auto" : "pointer-events-none"
                    }`}
                  >
                    {images.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        aria-label={`Photo ${i + 1}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          goTo(i);
                        }}
                        style={{
                          height: `${Math.max(4, k * 0.6)}px`,
                          width: `${i === idx ? Math.max(10, k * 1.7) : Math.max(4, k * 0.6)}px`
                        }}
                        className={`cursor-pointer rounded-full transition-all ${
                          i === idx ? "bg-[#fb923c]" : "bg-white/45 hover:bg-white/85"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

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

        {shutterFlash && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-white/85 transition-opacity duration-150"
          />
        )}
      </div>

      {/* Interactive Physical Camera Controls Active Once Camera Zoom Completes */}
      {screenOn && (
        <>
          <button
            type="button"
            aria-label="Shutter button"
            title="Shutter (Space)"
            onClick={(e) => {
              e.stopPropagation();
              triggerShutter();
            }}
            style={{
              left: "76.2%",
              top: "14.2%",
              width: "9.2%",
              height: "9.5%",
              background: pressedBtn === "shutter" ? "rgba(255,255,255,0.28)" : "transparent"
            }}
            className="absolute z-30 cursor-pointer rounded-full transition-colors duration-100"
          />

          <button
            type="button"
            aria-label="Toggle photo grid"
            title="Grid View"
            onClick={(e) => {
              e.stopPropagation();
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

          <button
            type="button"
            aria-label="Camera MENU (Photo Grid)"
            title="MENU / Grid"
            onClick={(e) => {
              e.stopPropagation();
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

          <button
            type="button"
            aria-label="Previous photo"
            title="Previous Photo"
            onClick={(e) => {
              e.stopPropagation();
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
            title="Next Photo"
            onClick={(e) => {
              e.stopPropagation();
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
            onClick={(e) => {
              e.stopPropagation();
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
            onClick={(e) => {
              e.stopPropagation();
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
            onClick={(e) => {
              e.stopPropagation();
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

          <button
            type="button"
            aria-label="Camera DISP (Toggle HUD)"
            title="DISP / HUD"
            onClick={(e) => {
              e.stopPropagation();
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
        </>
      )}
    </div>
  );
}
