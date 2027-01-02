import React, { useEffect, useState } from "react";

const FIDIOTS_SHOWREEL_SCENES = [
  {
    id: "home",
    label: "HOME",
    route: "fidiots.in/",
    image: "/projects/fidiots/home.jpg",
    scrollY: "-44%",
    cursorPos: { left: "48%", top: "14%" }
  },
  {
    id: "about",
    label: "ABOUT US",
    route: "fidiots.in/about",
    image: "/projects/fidiots/about.jpg",
    scrollY: "-38%",
    cursorPos: { left: "56%", top: "14%" }
  },
  {
    id: "services",
    label: "SERVICES",
    route: "fidiots.in/services",
    image: "/projects/fidiots/services.jpg",
    scrollY: "-42%",
    cursorPos: { left: "65%", top: "14%" }
  },
  {
    id: "works",
    label: "OUR WORKS",
    route: "fidiots.in/works",
    image: "/projects/fidiots/works.jpg",
    scrollY: "-38%",
    cursorPos: { left: "78%", top: "14%" }
  },
  {
    id: "contact",
    label: "CONTACT",
    route: "fidiots.in/contact",
    image: "/projects/fidiots/contact.jpg",
    scrollY: "-30%",
    cursorPos: { left: "41%", top: "14%" }
  }
];

/**
 * 60fps looping GIF-style studio device mockup showcasing multi-page Figma designs
 * with synchronized auto-scroll, animated cursor navigation, and a 3D companion preview card.
 */
export default function AnimatedProjectMockup({ compact = false, scenes = FIDIOTS_SHOWREEL_SCENES }) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [pointerPhase, setPointerPhase] = useState("idle");

  useEffect(() => {
    setScrolled(false);
    setPointerPhase("idle");

    const scrollTimer = window.setTimeout(() => setScrolled(true), 850);
    const aimTimer = window.setTimeout(() => setPointerPhase("aim"), 3050);
    const clickTimer = window.setTimeout(() => setPointerPhase("click"), 3550);
    const nextTimer = window.setTimeout(
      () => setSceneIdx((prev) => (prev + 1) % scenes.length),
      3950
    );

    return () => {
      window.clearTimeout(scrollTimer);
      window.clearTimeout(aimTimer);
      window.clearTimeout(clickTimer);
      window.clearTimeout(nextTimer);
    };
  }, [sceneIdx, scenes.length]);

  const activeScene = scenes[sceneIdx];
  const nextScene = scenes[(sceneIdx + 1) % scenes.length];
  const tiltDir = sceneIdx % 2 === 0 ? -1 : 1;

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#111114] select-none"
      style={{ perspective: "1100px" }}
    >
      {/* Architectural studio backdrop lighting + subtle horizon floor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 26% 18%, rgba(255,255,255,0.16), transparent 52%), linear-gradient(135deg, #27272a 0%, #141418 58%, #09090b 100%)"
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%] border-t border-white/10"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(9,9,11,0.72) 100%)"
        }}
      />

      {/* Subtle top-left GIF reel telemetry pill */}
      <div
        className={`absolute z-30 flex items-center gap-1.5 border border-white/25 bg-[#070709]/85 backdrop-blur-xs ${compact ? "top-2 left-2 px-1.5 py-0.5 text-[8px]" : "top-3 left-3 px-2.5 py-1 text-[10px]"
          } font-bold tracking-wider uppercase text-[#f4f4f5]`}
      >
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#f4f4f5]" />
        <span>
          0{sceneIdx + 1}/0{scenes.length} · {activeScene.label}
        </span>
      </div>

      {/* Main 3D tilted MacBook Pro / Cinema Browser Mockup */}
      <div
        className={`relative z-10 mx-auto flex h-full w-full flex-col items-center justify-center transition-transform duration-1000 ease-out ${compact ? "px-3 pt-4 pb-3" : "px-6 pt-8 pb-9"
          }`}
        style={{
          transform: `rotateX(3deg) rotateY(${tiltDir * (compact ? 2.5 : 3.5)}deg) translateY(${scrolled ? "-2px" : "2px"})`
        }}
      >
        <div
          className="relative w-[88%] overflow-hidden rounded-t-[8px] border-[2px] border-[#52525b] bg-[#09090b]"
          style={{
            aspectRatio: "16 / 10.2",
            boxShadow: "0 22px 44px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(255,255,255,0.08)"
          }}
        >
          {/* Minimal macOS Safari Bar synced to active page route */}
          <div
            className={`relative z-20 flex items-center justify-between border-b border-black/10 bg-[#f4f4f5] text-[#18181b] ${compact ? "h-[14px] px-2 text-[6px]" : "h-[22px] px-3 text-[9px]"
              }`}
          >
            <div className="flex items-center gap-1">
              <span className={`${compact ? "h-1 w-1" : "h-1.5 w-1.5"} rounded-full bg-[#52525b]`} />
              <span className={`${compact ? "h-1 w-1" : "h-1.5 w-1.5"} rounded-full bg-[#71717a]`} />
              <span className={`${compact ? "h-1 w-1" : "h-1.5 w-1.5"} rounded-full bg-[#a1a1aa]`} />
            </div>
            <div className="truncate rounded-xs bg-black/5 px-2 py-[1px] font-mono font-semibold tracking-tight text-[#18181b]/80">
              {activeScene.route}
            </div>
            <span className="font-bold tracking-wider uppercase opacity-55">FIGMA</span>
          </div>

          {/* Viewport Container with Smooth Scroll Track */}
          <div className="relative h-[calc(100%-14px)] w-full overflow-hidden bg-white sm:h-[calc(100%-22px)]">
            {scenes.map((scene, idx) => {
              const isCurrent = idx === sceneIdx;
              return (
                <img
                  key={scene.id}
                  src={scene.image}
                  alt={`Fidiots ${scene.label} screen`}
                  className="absolute top-0 left-0 w-full object-cover object-top"
                  style={{
                    opacity: isCurrent ? 1 : 0,
                    zIndex: isCurrent ? 10 : 0,
                    transform:
                      isCurrent && scrolled
                        ? `translate3d(0, ${scene.scrollY}, 0)`
                        : "translate3d(0, 0, 0)",
                    transition: isCurrent
                      ? "transform 2.1s cubic-bezier(0.42, 0, 0.22, 1), opacity 0.42s ease"
                      : "opacity 0.35s ease"
                  }}
                />
              );
            })}

            {/* Animated Interactive Pointer & Click Ripple */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute z-30"
              style={{
                left: pointerPhase === "idle" ? "24%" : activeScene.cursorPos.left,
                top: pointerPhase === "idle" ? "64%" : activeScene.cursorPos.top,
                transform:
                  pointerPhase === "click"
                    ? "translate(-2px, -2px) scale(0.84)"
                    : "translate(0, 0) scale(1)",
                opacity: pointerPhase === "idle" ? 0.8 : 1,
                transition:
                  "left 0.52s cubic-bezier(0.22, 1, 0.36, 1), top 0.52s cubic-bezier(0.22, 1, 0.36, 1), transform 0.14s ease"
              }}
            >
              {pointerPhase === "click" && (
                <span
                  className={`absolute -top-1.5 -left-1.5 animate-ping rounded-full border border-[#09090b] bg-black/20 ${compact ? "h-4 w-4" : "h-6 w-6"
                    }`}
                />
              )}
              <svg
                viewBox="0 0 18 22"
                className={`${compact ? "h-3 w-3" : "h-4 w-4"} drop-shadow-[0_2px_3px_rgba(0,0,0,0.45)]`}
              >
                <path
                  d="M2 1.5L15 12.2L9.2 13L12.4 19.6L9.9 20.8L6.7 14.1L2.2 17.6Z"
                  fill="#09090b"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Sleek Aluminum MacBook Base Lip */}
        <div
          className={`relative z-10 w-[96%] rounded-b-[6px] border-t border-white/25 bg-gradient-to-b from-[#52525b] via-[#3f3f46] to-[#18181b] ${compact ? "h-[5px]" : "h-[9px]"
            }`}
          style={{ boxShadow: "0 10px 22px rgba(0, 0, 0, 0.85)" }}
        >
          <div
            className={`mx-auto rounded-b-sm bg-[#18181b] ${compact ? "h-[2px] w-7" : "h-[3px] w-14"}`}
          />
        </div>
      </div>

      {/* Floating Tilted Companion Card (Next Frame Peek in 3D Parallax) */}
      <div
        className={`pointer-events-none absolute z-20 overflow-hidden rounded-[5px] border border-[#f4f4f5]/60 bg-[#09090b] transition-all duration-700 ease-out ${compact ? "right-2 bottom-2.5 w-[27%]" : "right-4 bottom-8 w-[24%]"
          }`}
        style={{
          aspectRatio: "4 / 3",
          boxShadow: "0 14px 28px rgba(0, 0, 0, 0.78)",
          transform: `rotate(${tiltDir * -2.2}deg) translateY(${scrolled ? "-3px" : "2px"})`
        }}
      >
        <div
          className={`flex items-center justify-between border-b border-white/15 bg-[#18181b] px-1.5 text-[#f4f4f5] ${compact ? "h-[10px] text-[5px]" : "h-[14px] text-[7px]"
            }`}
        >
          <span className="font-bold tracking-wider uppercase">NEXT</span>
          <span className="opacity-70">{nextScene.label}</span>
        </div>
        <img
          key={nextScene.id}
          src={nextScene.image}
          alt={`Next preview: ${nextScene.label}`}
          className="h-full w-full object-cover object-top"
        />
      </div>

      {/* Bottom Interactive Page Switcher in Detail View / Subtle Progress Bar in Compact */}
      {compact ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[2px] bg-white/15">
          <div
            className="h-full bg-[#f4f4f5] transition-all duration-500"
            style={{ width: `${((sceneIdx + 1) / scenes.length) * 100}%` }}
          />
        </div>
      ) : (
        <div className="absolute inset-x-0 bottom-2 z-30 flex items-center justify-center gap-1.5 px-3">
          {scenes.map((scene, idx) => {
            const active = idx === sceneIdx;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSceneIdx(idx);
                }}
                className={`cursor-none border px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider transition-colors ${active
                  ? "border-[#f4f4f5] bg-[#f4f4f5] text-[#070709]"
                  : "border-[#f4f4f5]/35 bg-[#070709]/85 text-[#f4f4f5]/80 hover:border-[#f4f4f5] hover:text-[#ffffff]"
                  }`}
              >
                {scene.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
