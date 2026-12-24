import { useEffect, useState } from "react";
import { DESIGNER_INFO, MOOD_TAGS, PROJECTS } from "../data/portfolioData";

/**
 * Moodboard Bento Card matching uploaded reference:
 * Clean "Moodboard" header, bold expressive display wordmark,
 * bottom quote + auto-cycling sharp square photo flanked by thick grey curved ( ) brackets + vertical hairline,
 * and subtle bottom pill tags.
 */
export default function MoodboardCard({ onOpenProject }) {
  const [previewIdx, setPreviewIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const currentProj = PROJECTS[previewIdx] || PROJECTS[0];

  useEffect(() => {
    if (isPaused || PROJECTS.length <= 1) return undefined;
    const timer = setInterval(() => {
      setPreviewIdx((i) => (i + 1) % PROJECTS.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <div className="bento-card flex h-full flex-col justify-between p-5">
      <div className="text-[12px] font-medium text-[var(--text-muted)]">Moodboard</div>

      {/* Expressive Bold Decorative Serif Wordmark */}
      <div className="my-auto flex items-center justify-center py-2">
        <div
          className="font-display-bento select-none text-center text-[68px] leading-[0.86] font-black italic tracking-[-0.04em] text-[var(--text-primary)] sm:text-[88px] lg:text-[102px]"
          style={{ fontVariationSettings: '"SOFT" 100, "WONK" 1' }}
        >
          {DESIGNER_INFO.wordmark}
        </div>
      </div>

      {/* Bottom Quote + Sharp Square ( [Image] ) + Tags */}
      <div className="flex flex-col gap-3">
        <div className="flex items-end justify-between gap-4">
          <p className="whitespace-pre-line text-[13px] leading-snug text-[var(--text-primary)]">
            {DESIGNER_INFO.moodQuote}
          </p>

          {/* Curved Thick Grey Brackets ( [Square Photo] ) + Far-Right Vertical Hairline */}
          <div className="flex items-center gap-2">
            {/* Left Curved Bracket */}
            <svg
              viewBox="0 0 18 90"
              className="h-[88px] w-[14px] shrink-0 text-[var(--border-strong)]"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M15 4 C5 24, 5 66, 15 86"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="butt"
              />
            </svg>

            <button
              type="button"
              onClick={() => onOpenProject(currentProj)}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              title={`Open ${currentProj.title}`}
              className="relative h-[88px] w-[88px] shrink-0 overflow-hidden bg-black transition-transform duration-200 hover:scale-[1.03]"
            >
              {PROJECTS.map((proj, idx) => (
                <img
                  key={proj.id || proj.title}
                  src={proj.image}
                  alt={proj.title}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-out ${
                    idx === previewIdx ? "scale-100 opacity-100" : "scale-105 opacity-0"
                  }`}
                />
              ))}
            </button>

            {/* Right Curved Bracket */}
            <svg
              viewBox="0 0 18 90"
              className="h-[88px] w-[14px] shrink-0 text-[var(--border-strong)]"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 4 C13 24, 13 66, 3 86"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="butt"
              />
            </svg>

            <span className="ml-1 hidden h-[92px] w-[1px] bg-[var(--border)] sm:block" />
          </div>
        </div>

        {/* Bottom Subtle Pill Tags */}
        <div className="flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-2.5">
          {MOOD_TAGS.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-2.5 py-0.5 text-[10px] text-[var(--text-muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
