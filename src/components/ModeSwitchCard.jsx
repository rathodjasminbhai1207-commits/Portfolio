import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Giant Minimal "Mode switch" Pill Toggle matching uploaded reference:
 * Clean pure solid #F55400 orange circular knob (no text inside).
 */
export default function ModeSwitchCard({ theme, onToggle }) {
  const knobRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    if (!knobRef.current || !trackRef.current) return;
    const isDark = theme === "light"; // Light outer Figma toggles dark Bento, Dark outer toggles light Bento
    const travel = Math.max(trackRef.current.clientWidth - knobRef.current.clientWidth - 16, 48);

    gsap.to(knobRef.current, {
      x: isDark ? travel : 0,
      duration: 0.45,
      ease: "back.out(1.6)"
    });
  }, [theme]);

  return (
    <div className="flex h-full flex-col justify-between">
      <span className="mb-1.5 text-[11.5px] font-medium text-[var(--text-muted)]">
        Mode switch
      </span>

      <button
        ref={trackRef}
        type="button"
        onClick={onToggle}
        aria-label="Toggle Light and Dark Mode"
        className="bento-card relative flex min-h-[82px] w-full flex-1 items-center rounded-full p-2 transition hover:border-[var(--border-strong)]"
      >
        <span
          ref={knobRef}
          style={{ background: "#F55400" }}
          className="h-[64px] w-[64px] rounded-full shadow-sm sm:h-[68px] sm:w-[68px]"
        />
      </button>
    </div>
  );
}
