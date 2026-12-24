import { useEffect, useRef } from "react";
import gsap from "gsap";
import { PROJECTS } from "../data/portfolioData";

/**
 * "Clients" Bento Card matching uploaded reference:
 * Top-left "Clients" label + white marquee logo strip (TikTok, Nike, Shiseido, AXA).
 * Clicking any logo opens a case study modal seamlessly.
 */
export default function ClientsCard({ onOpenProject }) {
  const trackRef = useRef(null);

  useEffect(() => {
    if (!trackRef.current) return;
    const tween = gsap.to(trackRef.current, {
      xPercent: -50,
      repeat: -1,
      duration: 16,
      ease: "none"
    });
    return () => tween.kill();
  }, []);

  const brands = [
    { id: "tiktok", project: PROJECTS[0] },
    { id: "nike", project: PROJECTS[1] },
    { id: "shiseido", project: PROJECTS[2] },
    { id: "axa", project: PROJECTS[3] }
  ];

  return (
    <div className="bento-card flex h-full flex-col justify-between p-4">
      <div className="text-[16px] font-medium tracking-tight text-[var(--text-muted)]">
        Clients
      </div>

      {/* Stepped White Marquee Stage */}
      <div className="relative mt-2 flex flex-1 items-center overflow-hidden rounded-2xl bg-white px-2 py-3 shadow-2xs">
        <div
          ref={trackRef}
          className="flex w-max items-center gap-12 whitespace-nowrap px-4"
        >
          {[1, 2].map((dup) => (
            <div key={dup} className="flex items-center gap-12">
              {brands.map((b) => (
                <button
                  key={`${dup}-${b.id}`}
                  type="button"
                  onClick={() => onOpenProject(b.project)}
                  title={`Inspect ${b.project.title}`}
                  className="flex h-10 items-center justify-center transition hover:scale-105"
                >
                  <BrandMark id={b.id} />
                </button>
              ))}
            </div>
          ))}
        </div>

        {/* Soft edge fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-white to-transparent" />
      </div>
    </div>
  );
}

function BrandMark({ id }) {
  if (id === "tiktok") {
    return (
      <div className="flex items-center gap-1.5 text-[#111111]">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
        </svg>
        <span className="text-[16px] font-bold tracking-tight">TikTok</span>
      </div>
    );
  }

  if (id === "nike") {
    return (
      <svg viewBox="0 0 64 24" className="h-6 w-14 text-[#111111]" fill="currentColor">
        <path d="M18.2 21.6c-4.5 1.7-8.8 1.9-11.6.1C3.2 19.6 3.5 14.5 7 9.1 8.8 6.4 11.4 3.6 13.7 1.6c-.9 2.2-1.9 5-.8 7.3 1.4 2.8 5.2 3.4 9.7 2.2L60.8 1 18.2 21.6z" />
      </svg>
    );
  }

  if (id === "shiseido") {
    return (
      <span className="font-serif text-[16px] font-semibold tracking-[0.06em] text-[#E60012]">
        SHISEIDO
      </span>
    );
  }

  return (
    <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-[#00008F] text-[11px] font-extrabold tracking-tight text-white">
      AXA
    </div>
  );
}
