import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, SlidersHorizontal } from "lucide-react";
import BeforeAfterSlider from "./BeforeAfterSlider";
import {
  CRAFT_METRICS,
  DESIGNER_INFO,
  NATURE_FIELD_NOTES,
  NATURE_STAMPS,
  PROJECTS,
  RECOGNITION_LIST
} from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

/**
 * Full-Screen Minimal Botanical & Alpine Valley Theme Portfolio ("Natural Theme"):
 * Clean pure editorial vector art, Morning Meadow Linen <-> Firefly Forest Night modes,
 * hanging trailing vine pull-cord, scroll-scrubbed botanical mandala,
 * GSAP ScrollTrigger case studies & craft meters, 4 seasonal botanical vista frames,
 * and an animated misty mountain valley horizon with flowing river, swaying pines,
 * gliding butterflies/fireflies, and forest deer silhouette.
 */
export default function NaturePortfolio({
  forestNight,
  onToggleNight,
  onOpenProject,
  onOpenResume,
  onCopyText,
  onShowToast
}) {
  const [activeNav, setActiveNav] = useState("ntRoots");
  const [diffProjId, setDiffProjId] = useState(null);
  const [activeNoteIdx, setActiveNoteIdx] = useState(2);

  const rootRef = useRef(null);
  const vineCordRef = useRef(null);
  const fieldCardRef = useRef(null);

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

  useEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      // Hero Stagger Sequence
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTl
        .from(".nt-hero-stagger", {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1
        })
        .from(
          ".nt-branch-line",
          { scaleX: 0, transformOrigin: "left center", duration: 0.55 },
          "-=0.25"
        )
        .from(
          ".nt-stamp",
          {
            y: 14,
            opacity: 0,
            scale: 0.92,
            duration: 0.45,
            stagger: 0.08,
            ease: "back.out(1.6)"
          },
          "-=0.25"
        );

      // Herbal tea steam & hanging firefly pulse
      gsap.to(".nt-steam", {
        y: -4,
        opacity: 0.2,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        stagger: 0.32,
        ease: "sine.inOut"
      });

      gsap.to(".nt-orb-pulse", {
        scale: 1.18,
        opacity: 0.75,
        transformOrigin: "center",
        duration: 1.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // Soft Valley Clouds & Songbirds
      gsap.to(".nt-cloud", {
        x: 40,
        duration: 11,
        repeat: -1,
        yoyo: true,
        stagger: 2,
        ease: "sine.inOut"
      });

      gsap.to(".nt-star", {
        opacity: 0.2,
        scale: 0.72,
        transformOrigin: "center",
        duration: 1.4,
        repeat: -1,
        yoyo: true,
        stagger: 0.28,
        ease: "sine.inOut"
      });

      gsap.fromTo(
        ".nt-sky-birds",
        { x: -100, y: 8 },
        {
          x: () => window.innerWidth + 130,
          y: -12,
          duration: 24,
          repeat: -1,
          ease: "none"
        }
      );

      // Scroll-Scrubbed Botanical Phyllotaxis Compass
      gsap.to(".nt-botanical-scrub", {
        rotation: 250,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.9
        }
      });

      // ScrollTrigger Section Reveals
      gsap.from(".nt-work-card", {
        scrollTrigger: { trigger: "#ntHarvest", start: "top 80%", once: true },
        y: 28,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out"
      });

      gsap.from(".nt-growth-bar", {
        scrollTrigger: { trigger: "#ntGrowth", start: "top 82%", once: true },
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out"
      });

      gsap.from(".nt-honor-row", {
        scrollTrigger: { trigger: "#ntGrowth", start: "top 75%", once: true },
        x: -20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out"
      });

      gsap.from(".nt-notes-stage", {
        scrollTrigger: { trigger: "#ntNotes", start: "top 82%", once: true },
        y: 24,
        opacity: 0,
        duration: 0.65,
        ease: "power3.out"
      });

      // Swaying Forest Pine Silhouettes & Top Leaves
      gsap.to(".nt-pine-sway", {
        skewX: 2.2,
        transformOrigin: "bottom center",
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        stagger: 0.4,
        ease: "sine.inOut"
      });

      // Flowing River Ripples Animation
      gsap.to(".nt-river-flow", {
        strokeDashoffset: -36,
        duration: 2.4,
        repeat: -1,
        ease: "none"
      });

      // Calm Forest Stag Gentle Look-Up Head Motion
      gsap.to(".nt-deer-head", {
        rotation: -6,
        transformOrigin: "left bottom",
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // Drifting Butterflies / Fireflies in Valley Mist
      gsap.to(".nt-valley-mote", {
        x: 16,
        y: -12,
        opacity: 0.25,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        stagger: { each: 0.35, from: "random" },
        ease: "sine.inOut"
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!fieldCardRef.current) return;
    gsap.fromTo(
      fieldCardRef.current,
      { y: -12, opacity: 0.35, scale: 0.94, rotation: -3 },
      { y: 0, opacity: 1, scale: 1, rotation: -1, duration: 0.36, ease: "back.out(1.6)" }
    );
  }, [activeNoteIdx]);

  useEffect(() => {
    const ids = ["ntRoots", "ntHarvest", "ntGrowth", "ntNotes"];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveNav(entry.target.id);
        });
      },
      { rootMargin: "-28% 0px -52% 0px", threshold: 0.05 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const handlePullVine = () => {
    if (vineCordRef.current) {
      gsap.fromTo(
        vineCordRef.current,
        { y: 18 },
        { y: 0, duration: 0.65, ease: "elastic.out(1, 0.38)" }
      );
    }
    onToggleNight();
  };

  const scrollToSection = (id) => {
    setActiveNav(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setActiveNav("ntRoots");
  };

  const activeNote = NATURE_FIELD_NOTES[activeNoteIdx] || NATURE_FIELD_NOTES[0];

  return (
    <div
      ref={rootRef}
      style={{
        backgroundColor: forestNight ? "#0b1410" : "#f4f7f2",
        backgroundImage: forestNight
          ? "radial-gradient(rgba(104, 182, 132, 0.1) 1px, transparent 1px)"
          : "radial-gradient(rgba(47, 93, 80, 0.1) 1px, transparent 1px)",
        backgroundSize: "24px 24px"
      }}
      className={`relative min-h-screen w-full overflow-x-hidden transition-colors duration-500 ${
        forestNight ? "text-[#ecf3ee]" : "text-[#1b241e]"
      }`}
    >
      {/* =============================================================
          1. CLEAN VECTOR LEAF CANOPY HEADER + HANGING VINE PULL-CORD
         ============================================================= */}
      <header
        className="relative h-44 w-full overflow-hidden transition-colors duration-500 sm:h-48"
        style={{
          background: forestNight
            ? "linear-gradient(180deg, rgba(16,36,28,0.96) 0%, rgba(11,20,16,0) 100%)"
            : "linear-gradient(180deg, rgba(196,223,204,0.65) 0%, rgba(244,247,242,0) 100%)"
        }}
      >
        {/* Fine-Line Trailing Eucalyptus Leaf Garland Across Top Edge */}
        <svg viewBox="0 0 1200 24" className="pointer-events-none block h-5 w-full" preserveAspectRatio="none">
          <path
            d={Array.from({ length: 24 })
              .map((_, i) => `M ${i * 50} 2 Q ${i * 50 + 25} 18 ${(i + 1) * 50} 2`)
              .join(" ")}
            fill="none"
            stroke={forestNight ? "#4d7c59" : "#2f5d50"}
            strokeOpacity="0.55"
            strokeWidth="1.4"
          />
          {Array.from({ length: 24 }).map((_, i) => (
            <path
              key={`lf-${i}`}
              d={`M ${i * 50 + 25} 10 Q ${i * 50 + 31} 17 ${i * 50 + 25} 21 Q ${i * 50 + 19} 17 ${i * 50 + 25} 10 Z`}
              fill={i % 2 === 0 ? "#4d7c59" : "#629460"}
              opacity="0.7"
            />
          ))}
        </svg>

        {/* Sun/Moon + Soft Valley Mist Clouds + Gliding Birds */}
        <svg viewBox="0 0 1200 120" className="pointer-events-none absolute inset-x-0 top-3 h-32 w-full">
          <defs>
            <radialGradient id="meadowSun" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={forestNight ? "#fef08a" : "#fbbf24"} stopOpacity="0.88" />
              <stop offset="65%" stopColor={forestNight ? "#86efac" : "#f59e0b"} stopOpacity="0.18" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
          </defs>

          {forestNight ? (
            <g>
              <circle cx="96" cy="46" r="18" fill="#fef08a" />
              <circle cx="104" cy="41" r="15" fill="#10241c" />
              {[
                [210, 26],
                [350, 46],
                [540, 22],
                [770, 34],
                [990, 24]
              ].map(([sx, sy], si) => (
                <circle key={`st-${si}`} cx={sx} cy={sy} r="2" fill="#86efac" className="nt-star" />
              ))}
            </g>
          ) : (
            <g>
              <circle cx="96" cy="46" r="36" fill="url(#meadowSun)" />
              <circle cx="96" cy="46" r="16" fill="#d99b26" opacity="0.88" />
            </g>
          )}

          <g className="nt-cloud" fill={forestNight ? "#1a3329" : "#ffffff"} opacity="0.6">
            <path d="M180,52 C192,38 228,36 248,52 Z" />
            <path d="M620,42 C636,24 686,24 708,42 Z" />
            <path d="M920,56 C934,42 968,42 986,56 Z" />
          </g>

          <g className="nt-sky-birds" fill="none" stroke={forestNight ? "#86efac" : "#4d7c59"} strokeWidth="1.4" strokeLinecap="round">
            <path d="M 10 34 Q 18 27 24 34 Q 30 27 38 34" />
            <path d="M 48 44 Q 54 39 59 44 Q 64 39 70 44" />
          </g>
        </svg>

        {/* Top Bar */}
        <div className="relative z-20 mx-auto flex max-w-5xl items-center justify-between px-5 pt-4 sm:px-10">
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-3 text-left transition hover:opacity-80"
          >
            {/* Clean Fine-Line Botanical Leaf Emblem */}
            <svg viewBox="0 0 36 36" className="h-9 w-9 shrink-0" fill="none">
              <path
                d="M18 3 C28 7 32 18 28 28 C22 33 14 33 8 28 C4 18 8 7 18 3 Z"
                stroke={forestNight ? "#68b684" : "#2f5d50"}
                strokeWidth="1.7"
              />
              <line
                x1="18"
                y1="9"
                x2="18"
                y2="31"
                stroke={forestNight ? "#68b684" : "#2f5d50"}
                strokeWidth="1.2"
              />
              <text
                x="18"
                y="21"
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill={forestNight ? "#ecf3ee" : "#1b241e"}
              >
                {DESIGNER_INFO.initials}
              </text>
            </svg>
            <div>
              <div className="font-mono-code text-[13px] font-semibold leading-tight">
                {DESIGNER_INFO.name}
              </div>
              <div
                className={`font-mono-code text-[10px] ${
                  forestNight ? "text-[#8ea896]" : "text-[#5a6d5e]"
                }`}
              >
                Green Studio · {DESIGNER_INFO.city}
              </div>
            </div>
          </button>

          <nav className="font-mono-code mr-20 flex items-center gap-4 text-[12px] sm:mr-28 sm:gap-7">
            <button
              type="button"
              onClick={() => onCopyText(DESIGNER_INFO.email, "Copied email")}
              className="transition hover:text-[var(--accent-primary)]"
            >
              Email
            </button>
            <button
              type="button"
              onClick={() => onShowToast("Opening LinkedIn profile")}
              className="inline-flex items-center gap-0.5 transition hover:text-[var(--accent-primary)]"
            >
              LinkedIn <ArrowUpRight size={12} />
            </button>
            <button
              type="button"
              onClick={onOpenResume}
              className="rounded-full border border-[var(--accent-primary)]/50 px-3 py-0.5 font-medium text-[var(--accent-primary)] transition hover:bg-[var(--accent-primary)] hover:text-white"
            >
              Resume
            </button>
          </nav>
        </div>

        {/* Trailing Vine & Dewdrop / Firefly Lantern Pull-Cord Top-Right */}
        <button
          ref={vineCordRef}
          type="button"
          onClick={handlePullVine}
          title="Pull vine to switch Morning Meadow / Firefly Forest Night"
          className="group absolute top-4 right-5 z-30 flex flex-col items-end pr-1 focus:outline-none sm:right-10"
        >
          <div className="mr-[11px] h-14 w-[1.5px] bg-[#4d7c59]" />
          <div className="flex items-center gap-2">
            <span
              className={`font-mono-code text-[10.5px] transition ${
                forestNight
                  ? "text-[#86efac] group-hover:text-white"
                  : "text-[#5a6d5e] group-hover:text-[#1b241e]"
              }`}
            >
              {forestNight ? "Morning" : "Firefly Night"}
            </span>
            <svg viewBox="0 0 24 28" className="h-7 w-6 transition group-hover:scale-110">
              <path
                d="M12 2 Q19 10 17 18 Q12 23 7 18 Q5 10 12 2 Z"
                fill={forestNight ? "rgba(253,224,71,0.22)" : "rgba(47,93,80,0.12)"}
                stroke={forestNight ? "#86efac" : "#2f5d50"}
                strokeWidth="1.4"
              />
              <circle
                cx="12"
                cy="14"
                r="3.2"
                fill={forestNight ? "#fde047" : "#4d7c59"}
                className="nt-orb-pulse"
              />
            </svg>
          </div>
        </button>
      </header>

      {/* =============================================================
          2. STICKY LEFT BOTANICAL INDEX + MAIN CONTENT COLUMN
         ============================================================= */}
      <main className="relative mx-auto flex max-w-5xl gap-8 px-5 pt-2 pb-12 sm:px-10">
        <aside className="sticky top-12 hidden h-fit w-40 shrink-0 pt-6 md:block">
          <nav className="font-mono-code flex flex-col gap-3.5 text-[10.5px] tracking-wider">
            {[
              { id: "ntRoots", code: "01", label: "ROOTS" },
              { id: "ntHarvest", code: "02", label: "HARVEST" },
              { id: "ntGrowth", code: "03", label: "GROWTH" },
              { id: "ntNotes", code: "04", label: "FIELD NOTES" }
            ].map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`flex items-center gap-2 text-left transition ${
                    active
                      ? "font-bold text-[var(--accent-primary)]"
                      : forestNight
                        ? "text-[#587061] hover:text-[#ecf3ee]"
                        : "text-[#829686] hover:text-[#1b241e]"
                  }`}
                >
                  <span className="text-[11px]">{active ? "✿" : "·"}</span>
                  <span>
                    {item.code} · {item.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </aside>

        <div className="min-w-0 flex-1 space-y-24">
          {/* ---------------------------------------------------------
              01 · ROOTS HERO + FINE-LINE BOTANICAL COMPASS
             --------------------------------------------------------- */}
          <section id="ntRoots" className="pt-2">
            <div className="nt-hero-stagger mb-5 inline-flex items-center gap-2.5 rounded-full border border-[var(--accent-primary)]/30 px-3.5 py-1 font-mono-code text-[12px]">
              {/* Minimalist Matcha Ceramic Cup */}
              <svg viewBox="0 0 22 22" className="h-4.5 w-4.5 shrink-0" fill="none">
                <path d="M8 5 Q10 2.5 8 0.5 M13 5 Q15 2.5 13 0.5" stroke="#4d7c59" strokeWidth="1.2" strokeLinecap="round" className="nt-steam" />
                <path d="M4 8 L16 8 C16 15 14 18 10 18 C6 18 4 15 4 8 Z" stroke="#2f5d50" strokeWidth="1.4" />
                <path d="M16 10 C19 10 19 14 16 14" stroke="#2f5d50" strokeWidth="1.2" />
              </svg>
              <span className="font-semibold text-[var(--accent-primary)]">{greeting}</span>
              <span className={forestNight ? "text-[#8ea896]" : "text-[#5a6d5e]"}>
                from {DESIGNER_INFO.city}
              </span>
            </div>

            <div className="relative pr-4">
              <h1 className="nt-hero-stagger max-w-[660px] text-[30px] leading-[1.18] font-semibold tracking-[-0.025em] sm:text-[42px]">
                Rooted in clarity, designing products that grow{" "}
                <span className="font-display-bento font-normal italic text-[var(--accent-primary)]">
                  organic trust
                </span>
                , simplify workflows{" "}
                <span className="font-display-bento font-normal italic">with AI</span>, and bloom{" "}
                <span className="font-display-bento font-normal italic">in living code</span>.
              </h1>

              {/* Geometric Botanical Compass (Scroll-Scrubbed) */}
              <div
                title="Rotates gently with scroll"
                className="nt-botanical-scrub absolute top-0 right-0 hidden h-32 w-32 items-center justify-center opacity-85 sm:flex"
              >
                <svg viewBox="0 0 140 140" className="h-full w-full" fill="none">
                  <circle cx="70" cy="70" r="62" stroke="#4d7c59" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="3 4" />
                  <circle cx="70" cy="70" r="46" stroke="#2f5d50" strokeOpacity="0.5" strokeWidth="1" />
                  {Array.from({ length: 12 }).map((_, pi) => (
                    <g key={`bp-${pi}`} transform={`rotate(${pi * 30} 70 70)`}>
                      <path
                        d="M70 14 Q77 30 70 46 Q63 30 70 14 Z"
                        fill={pi % 2 === 0 ? "#4d7c59" : "#d99b26"}
                        fillOpacity="0.2"
                        stroke={pi % 2 === 0 ? "#4d7c59" : "#d99b26"}
                        strokeWidth="0.9"
                      />
                    </g>
                  ))}
                  <circle cx="70" cy="70" r="14" stroke="#2f5d50" strokeWidth="1.4" />
                  <circle cx="70" cy="70" r="4.5" fill="#d99b26" />
                </svg>
              </div>
            </div>

            <div className="nt-hero-stagger mt-8 font-mono-code text-[13px]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[#d99b26]">✿</span>
                <span>Currently Senior UX Designer at</span>
                <span className="font-bold text-[var(--accent-primary)]">
                  {DESIGNER_INFO.currentCompany}
                </span>
                <span className="opacity-75">· Intern to Senior</span>
              </div>
              <div className="mt-2 flex items-center gap-2.5 text-[10.5px] opacity-80">
                <span>2021</span>
                <span className="nt-branch-line inline-block h-[1.5px] w-36 bg-gradient-to-r from-[#2f5d50] to-[#d99b26]" />
                <span>2026 · Natural Systems &amp; AI</span>
              </div>
            </div>

            <p
              className={`nt-hero-stagger mt-5 max-w-xl text-[14px] leading-relaxed ${
                forestNight ? "text-[#8ea896]" : "text-[#5a6d5e]"
              }`}
            >
              {DESIGNER_INFO.bio}
            </p>

            <div className="mt-7 flex flex-wrap gap-3.5">
              {NATURE_STAMPS.map((st) => (
                <div
                  key={st.label}
                  style={{
                    transform: `rotate(${st.tilt})`,
                    boxShadow: "2px 2px 0 var(--accent-primary)"
                  }}
                  className={`nt-stamp font-mono-code cursor-default border px-3.5 py-1.5 transition-transform duration-200 hover:-translate-y-0.5 hover:rotate-0 ${
                    forestNight
                      ? "border-[#4d7c59]/60 bg-[#121e19] text-[#ecf3ee]"
                      : "border-[#2f5d50]/70 bg-white text-[#1b241e]"
                  }`}
                >
                  <div className="text-[8.5px] font-bold tracking-widest text-[#d99b26]">
                    {st.sub}
                  </div>
                  <div className="text-[11.5px] font-semibold">{st.label}</div>
                </div>
              ))}
            </div>
          </section>

          {/* ---------------------------------------------------------
              02 · HARVEST CASE STUDIES
             --------------------------------------------------------- */}
          <section
            id="ntHarvest"
            className="border-t border-dashed border-[var(--accent-primary)]/30 pt-12"
          >
            <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
              <div>
                <div className="font-mono-code text-[10.5px] uppercase tracking-widest text-[var(--accent-primary)]">
                  ✿ 02 / Harvest · Selected Works
                </div>
                <h2 className="mt-1 text-[23px] font-semibold tracking-tight">
                  Cultivated systems &amp; shipped outcomes
                </h2>
              </div>
              <span className="font-mono-code text-[11px] opacity-70">
                Toggle Diff for Wireframe ↔ Final UI
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {PROJECTS.map((proj) => {
                const isDiff = diffProjId === proj.id;
                return (
                  <article
                    key={proj.id}
                    className={`nt-work-card group relative flex flex-col justify-between overflow-hidden border transition-transform duration-200 hover:-translate-y-1 ${
                      forestNight
                        ? "border-[#263d33] bg-[#121e19]"
                        : "border-[#cedbc9] bg-white shadow-[4px_4px_0_rgba(47,93,80,0.12)]"
                    }`}
                  >
                    <div className="h-1.5 w-full bg-gradient-to-r from-[#2f5d50] via-[#629460] to-[#d99b26]" />

                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <div className="mb-3 flex items-center justify-between text-[11px]">
                          <span className="font-mono-code font-semibold text-[var(--accent-primary)]">
                            {proj.num} · {proj.category}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono-code border border-[#4d7c59]/40 bg-[#4d7c59]/12 px-2 py-0.5 text-[10px] font-bold text-[var(--accent-leaf)]">
                              {proj.impact}
                            </span>
                            <button
                              type="button"
                              onClick={() => setDiffProjId(isDiff ? null : proj.id)}
                              className="font-mono-code inline-flex items-center gap-1 border border-current/20 px-2 py-0.5 text-[10px] transition hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                            >
                              <SlidersHorizontal size={10} />
                              {isDiff ? "UI" : "Diff"}
                            </button>
                          </div>
                        </div>

                        {isDiff ? (
                          <BeforeAfterSlider
                            project={proj}
                            heightClass="h-48"
                            fullColor={true}
                            hideHeader={true}
                          />
                        ) : (
                          <button
                            type="button"
                            onClick={() => onOpenProject(proj)}
                            className="block h-48 w-full overflow-hidden border border-current/12 bg-black"
                          >
                            <img
                              src={proj.image}
                              alt={proj.title}
                              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                            />
                          </button>
                        )}

                        <h3 className="mt-3.5 text-[16px] font-semibold">{proj.title}</h3>
                        <p
                          className={`mt-1 text-[12.5px] leading-relaxed ${
                            forestNight ? "text-[#8ea896]" : "text-[#5a6d5e]"
                          }`}
                        >
                          {proj.subtitle}
                        </p>
                      </div>

                      <div className="mt-3.5 flex items-center justify-between border-t border-dashed border-current/15 pt-2.5 font-mono-code text-[11px]">
                        <span className="opacity-70">{proj.role}</span>
                        <button
                          type="button"
                          onClick={() => onOpenProject(proj)}
                          className="inline-flex items-center gap-0.5 font-semibold text-[var(--accent-primary)] hover:underline"
                        >
                          Explore Study <ArrowUpRight size={12} />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* ---------------------------------------------------------
              03 · GROWTH & HONORS
             --------------------------------------------------------- */}
          <section
            id="ntGrowth"
            className="border-t border-dashed border-[var(--accent-primary)]/30 pt-12"
          >
            <div className="font-mono-code mb-5 text-[10.5px] uppercase tracking-widest text-[var(--accent-primary)]">
              ✿ 03 / Growth · Craft &amp; Milestones
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div
                className={`space-y-4 border p-4 lg:col-span-5 ${
                  forestNight
                    ? "border-[#263d33] bg-[#121e19]"
                    : "border-[#cedbc9] bg-white"
                }`}
              >
                {CRAFT_METRICS.map((cm) => (
                  <div key={cm.name}>
                    <div className="mb-1 flex items-center justify-between text-[12px]">
                      <span className="font-medium">{cm.name}</span>
                      <span className="font-mono-code text-[10.5px] text-[#d99b26]">
                        {cm.tag}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-current/10">
                      <div
                        style={{ width: `${cm.val}%` }}
                        className="nt-growth-bar h-full rounded-full bg-gradient-to-r from-[#2f5d50] to-[#629460]"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div
                className={`divide-y border lg:col-span-7 ${
                  forestNight
                    ? "divide-[#263d33] border-[#263d33] bg-[#121e19]"
                    : "divide-[#e2ebe0] border-[#cedbc9] bg-white"
                }`}
              >
                {RECOGNITION_LIST.map((item) => (
                  <div
                    key={item.title}
                    className="nt-honor-row flex flex-col justify-between gap-1 px-4 py-3 transition hover:bg-[#2f5d50]/5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="text-[13px] font-semibold">
                        <span className="mr-1.5 text-[#4d7c59]">✿</span>
                        {item.title}
                      </div>
                      <div className="font-mono-code pl-4 text-[11px] opacity-70">{item.org}</div>
                    </div>
                    <span className="font-mono-code text-[11px] font-bold text-[var(--accent-primary)]">
                      {item.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ---------------------------------------------------------
              04 · FIELD NOTES — BOTANICAL VISTA FRAMES & HERBARIUM CARD
             --------------------------------------------------------- */}
          <section
            id="ntNotes"
            className="border-t border-dashed border-[var(--accent-primary)]/30 pt-12"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono-code text-[10.5px] uppercase tracking-widest text-[var(--accent-primary)]">
                ✿ 04 / Field Notes · Off the Clock
              </div>
              <span className="font-mono-code text-[10.5px] opacity-70">
                Hover or click any nature vista frame
              </span>
            </div>

            <div className="nt-notes-stage space-y-6">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {NATURE_FIELD_NOTES.map((note, idx) => {
                  const active = idx === activeNoteIdx;
                  return (
                    <button
                      key={note.id}
                      type="button"
                      onMouseEnter={() => setActiveNoteIdx(idx)}
                      onClick={() => setActiveNoteIdx(idx)}
                      className={`group relative flex flex-col items-center border p-3 transition duration-200 ${
                        active
                          ? "scale-[1.03] border-[var(--accent-primary)] bg-[var(--accent-primary)]/8 shadow-md"
                          : forestNight
                            ? "border-[#263d33] bg-[#121e19] hover:border-[#68b684]"
                            : "border-[#cedbc9] bg-white hover:border-[#2f5d50]"
                      }`}
                    >
                      <div className="relative h-32 w-full overflow-hidden rounded-t-[44px] border border-[var(--accent-primary)]/40">
                        <MinimalNatureScene scene={note.scene} skyTop={note.skyTop} />
                      </div>
                      <div className="font-mono-code mt-2.5 text-[10px] font-bold tracking-wider text-[#d99b26]">
                        {note.region}
                      </div>
                      <div className="text-[11.5px] font-semibold">{note.title}</div>
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-center">
                <div
                  ref={fieldCardRef}
                  className="relative flex w-full max-w-[460px] flex-col gap-3 border border-[#2f5d50]/50 bg-white p-3.5 text-[#1b241e] shadow-xl sm:flex-row sm:items-center"
                >
                  <div className="h-32 w-full shrink-0 overflow-hidden border border-[#cedbc9] sm:h-28 sm:w-36">
                    {activeNote.previewImage ? (
                      <img
                        src={activeNote.previewImage}
                        alt={activeNote.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <MinimalNatureScene scene={activeNote.scene} skyTop={activeNote.skyTop} />
                    )}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span
                        style={{ backgroundColor: activeNote.accent }}
                        className="font-mono-code px-2 py-0.5 text-[9.5px] font-bold tracking-wider text-white"
                      >
                        {activeNote.region}
                      </span>
                      <span className="font-mono-code text-[9.5px] text-[#5a6d5e]">
                        ✿ HERBARIUM NOTE
                      </span>
                    </div>
                    <h4 className="mt-1.5 text-[14px] font-bold">{activeNote.title}</h4>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-[#3e5043]">
                      {activeNote.caption}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Colophon */}
            <div className="mt-14 grid grid-cols-1 gap-6 border-t border-dashed border-[var(--accent-primary)]/30 pt-7 font-mono-code text-[11.5px] sm:grid-cols-3">
              <div>
                <div className="text-[9.5px] uppercase tracking-widest opacity-60">
                  GROWN WITH
                </div>
                <div className="mt-1 font-medium">
                  React, GSAP, Figma &amp; Matcha <span className="text-[#4d7c59]">✿</span>
                </div>
              </div>

              <div>
                <div className="text-[9.5px] uppercase tracking-widest opacity-60">
                  HABITAT
                </div>
                <div className="mt-1">
                  {DESIGNER_INFO.city} · Western Ghats · Himalayas
                </div>
              </div>

              <div className="flex flex-wrap items-start gap-5 sm:justify-end">
                <button
                  type="button"
                  onClick={() => onCopyText(DESIGNER_INFO.email, "Copied email")}
                  className="hover:text-[var(--accent-primary)]"
                >
                  Email
                </button>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="hover:text-[var(--accent-primary)]"
                >
                  Resume
                </button>
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="font-bold text-[var(--accent-primary)] hover:underline"
                >
                  Top ↑
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* =============================================================
          3. PURE CLEAN VECTOR FOREST VALLEY, FLOWING RIVER & FOREST DEER
         ============================================================= */}
      <footer className="pointer-events-none relative mt-4 w-full overflow-hidden">
        <svg viewBox="0 0 1440 250" className="block h-56 w-full sm:h-68" preserveAspectRatio="xMidYMax slice">
          <defs>
            <linearGradient id="natSkyFade" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={forestNight ? "#0b1410" : "#f4f7f2"} stopOpacity="0" />
              <stop offset="52%" stopColor={forestNight ? "#12241d" : "#dcebd9"} stopOpacity="0.88" />
              <stop offset="100%" stopColor={forestNight ? "#162d24" : "#bdd8c1"} stopOpacity="1" />
            </linearGradient>
            <linearGradient id="mntFar" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={forestNight ? "#193329" : "#9dc0a6"} />
              <stop offset="100%" stopColor={forestNight ? "#12261e" : "#7da688"} />
            </linearGradient>
            <linearGradient id="mntMid" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={forestNight ? "#142921" : "#6b9977"} />
              <stop offset="100%" stopColor={forestNight ? "#0e1e18" : "#4d7c59"} />
            </linearGradient>
            <linearGradient id="mntFront" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={forestNight ? "#0f2019" : "#3a664b"} />
              <stop offset="100%" stopColor={forestNight ? "#08120e" : "#244734"} />
            </linearGradient>
            <linearGradient id="riverGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={forestNight ? "#1e4b45" : "#89cbe3"} />
              <stop offset="50%" stopColor={forestNight ? "#2a6961" : "#b8e5f5"} />
              <stop offset="100%" stopColor={forestNight ? "#193d38" : "#7bbcd4"} />
            </linearGradient>
          </defs>

          <rect width="1440" height="250" fill="url(#natSkyFade)" />

          {/* Glowing Sun / Moon Behind Mountain Saddle */}
          <circle
            cx="1090"
            cy="118"
            r="36"
            fill={forestNight ? "#fef08a" : "#fcd34d"}
            opacity={forestNight ? "0.85" : "0.75"}
          />

          {/* Layer 1: Misty Far Mountain Peaks */}
          <path
            d="M0,152 L190,104 L380,144 L610,92 L840,140 L1080,88 L1310,136 L1440,116 L1440,250 L0,250 Z"
            fill="url(#mntFar)"
          />

          {/* Layer 2: Soft Rolling Woodland Hills */}
          <path
            d="M0,170 Q240,126 520,164 T1060,146 T1440,166 L1440,250 L0,250 Z"
            fill="url(#mntMid)"
          />

          {/* Swaying Clean Vector Pine Tree Clusters Rooted Inside Mid Ridge */}
          {[
            [115, 168, 1.05],
            [148, 174, 0.85],
            [178, 166, 1.15],
            [935, 158, 0.95],
            [970, 152, 1.15],
            [1260, 162, 1.0],
            [1296, 168, 0.82]
          ].map(([px, py, ps], idx) => (
            <g key={`pine-${idx}`} transform={`translate(${px}, ${py}) scale(${ps})`}>
              <g className="nt-pine-sway">
                <polygon
                  points="0,-58 -16,-24 -8,-24 -22,6 -12,6 -26,34 26,34 12,6 22,6 8,-24 16,-24"
                  fill={forestNight ? "#0d1c16" : "#2c543e"}
                />
              </g>
            </g>
          ))}

          {/* Calm Minimalist Editorial Vector Forest Deer Standing on Right Ridge */}
          <g transform="translate(825, 114)">
            {/* Graceful Slender Legs */}
            <path d="M18,38 L14,62 L17,62 L21,38 Z" fill={forestNight ? "#4d7c59" : "#1f3d2d"} />
            <path d="M26,38 L25,62 L28,62 L30,38 Z" fill={forestNight ? "#3c6347" : "#2a4e3b"} />
            <path d="M44,37 L42,62 L45,62 L48,37 Z" fill={forestNight ? "#4d7c59" : "#1f3d2d"} />
            <path d="M51,37 L53,62 L56,62 L54,37 Z" fill={forestNight ? "#3c6347" : "#2a4e3b"} />
            {/* Slender Body */}
            <path
              d="M12,28 C14,20 26,20 38,21 C48,22 57,21 58,30 C58,38 48,40 35,40 L20,40 C13,39 11,35 12,28 Z"
              fill={forestNight ? "#68b684" : "#264736"}
            />
            {/* Animated Looking Head & Antlers */}
            <g transform="translate(48, 24)">
              <g className="nt-deer-head">
                <path
                  d="M0,4 C4,-6 6,-16 10,-20 C14,-21 21,-18 22,-15 C22,-12 16,-11 12,-10 C9,-2 7,8 0,10 Z"
                  fill={forestNight ? "#68b684" : "#264736"}
                />
                {/* Delicate Vector Antlers */}
                <path
                  d="M10,-20 Q8,-30 2,-33 M9,-26 Q14,-31 15,-36"
                  fill="none"
                  stroke={forestNight ? "#a7f3d0" : "#1b241e"}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </g>
            </g>
          </g>

          {/* Floating Valley Fireflies / Butterflies */}
          {[
            [240, 128],
            [420, 144],
            [620, 122],
            [780, 146],
            [1020, 124],
            [1190, 138]
          ].map(([vx, vy], vi) => (
            <circle
              key={`vm-${vi}`}
              cx={vx}
              cy={vy}
              r={forestNight ? "2.6" : "2.2"}
              fill={forestNight ? "#fde047" : "#ffffff"}
              opacity={forestNight ? "0.85" : "0.65"}
              className="nt-valley-mote"
            />
          ))}

          {/* Winding Shimmering Valley River Stream + Flowing Ripples */}
          <path
            d="M0,198 Q340,180 680,198 T1440,188 L1440,250 L0,250 Z"
            fill="url(#mntFront)"
          />
          <path
            d="M280,250 Q420,214 680,212 T1120,192 L1240,192 Q920,224 720,228 T440,250 Z"
            fill="url(#riverGrad)"
          />
          <path
            d="M460,236 Q660,220 960,206"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.65"
            strokeWidth="1.6"
            strokeDasharray="10 8"
            className="nt-river-flow"
          />
          <path
            d="M640,226 Q860,210 1120,198"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.5"
            strokeWidth="1.3"
            strokeDasharray="8 10"
            className="nt-river-flow"
          />
        </svg>
      </footer>
    </div>
  );
}

/**
 * Pure Minimal Flat-Vector Botanical Vista Prints for Field Notes
 */
function MinimalNatureScene({ scene, skyTop }) {
  if (scene === "ghats") {
    return (
      <svg viewBox="0 0 120 110" className="h-full w-full">
        <rect width="120" height="110" fill={skyTop} />
        <circle cx="88" cy="28" r="10" fill="#fde047" opacity="0.85" />
        <path d="M0,58 Q36,36 74,56 T120,48 L120,110 L0,110 Z" fill="#6b9977" />
        <path d="M0,76 Q48,58 92,76 T120,70 L120,110 L0,110 Z" fill="#2f5d50" />
      </svg>
    );
  }
  if (scene === "munnar") {
    return (
      <svg viewBox="0 0 120 110" className="h-full w-full">
        <rect width="120" height="110" fill={skyTop} />
        <path d="M0,52 Q50,38 120,56 L120,110 L0,110 Z" fill="#82b086" />
        <path d="M0,68 Q62,54 120,72 L120,110 L0,110 Z" fill="#4d7c59" />
        <path d="M0,84 Q56,72 120,88 L120,110 L0,110 Z" fill="#2f5d50" />
      </svg>
    );
  }
  if (scene === "alpine") {
    return (
      <svg viewBox="0 0 120 110" className="h-full w-full">
        <rect width="120" height="110" fill={skyTop} />
        <polygon points="0,78 44,30 88,78" fill="#5e8a9c" />
        <polygon points="40,78 86,24 120,74 120,110 0,110 0,78" fill="#3a664b" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 110" className="h-full w-full">
      <rect width="120" height="110" fill={skyTop} />
      <circle cx="34" cy="30" r="12" fill="#d99b26" opacity="0.85" />
      <path d="M60,110 C60,72 78,48 96,42 C96,68 78,92 64,110 Z" fill="#4d7c59" />
      <path d="M58,110 C56,74 36,54 22,50 C26,74 44,94 56,110 Z" fill="#2f5d50" />
    </svg>
  );
}
