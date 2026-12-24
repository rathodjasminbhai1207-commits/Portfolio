import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Compass,
  Pause,
  Play,
  SlidersHorizontal
} from "lucide-react";
import BeforeAfterSlider from "./BeforeAfterSlider";
import {
  CRAFT_METRICS,
  DESIGNER_INFO,
  PROJECTS,
  RECOGNITION_LIST,
  STUDIO_STAMPS,
  VINYL_RECORDS
} from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

/**
 * Full-Screen Architectural Print Studio & Interactive Vinyl Concept Portfolio:
 * Zero Figma chrome. Features warm drafting-vellum dot matrix (switching to cozy
 * Darkroom Amber Safelight via brass lamp pull-chain), scroll-scrubbed architect compass,
 * GSAP ScrollTrigger case studies + animated craft bars, and an interactive spinning
 * Vinyl Turntable + Record Crate story showcase at the bottom.
 */
export default function AtelierPortfolio({
  darkroom,
  onToggleDarkroom,
  onOpenProject,
  onOpenResume,
  onCopyText,
  onShowToast
}) {
  const [activeNav, setActiveNav] = useState("stProfile");
  const [diffProjId, setDiffProjId] = useState(null);
  const [activeRecordIdx, setActiveRecordIdx] = useState(2);
  const [isPlaying, setIsPlaying] = useState(true);

  const rootRef = useRef(null);
  const chainRef = useRef(null);
  const vinylDiscRef = useRef(null);
  const sleeveNoteRef = useRef(null);

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Morning" : hour < 17 ? "Afternoon" : "Evening";

  // Master GSAP Entrance, Ambient Loops & ScrollTrigger Choreography
  useEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      // Hero Stagger Sequence
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTl
        .from(".st-hero-item", {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.09
        })
        .from(
          ".st-calliper-line",
          {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.55
          },
          "-=0.25"
        )
        .from(
          ".st-stamp",
          {
            y: 16,
            opacity: 0,
            scale: 0.9,
            duration: 0.45,
            stagger: 0.08,
            ease: "back.out(1.7)"
          },
          "-=0.25"
        );

      // Gentle drifting sun/orbital dot along top drafting arc
      gsap.to(".st-orbit-node", {
        x: 24,
        y: -5,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // Scroll-scrubbed concentric compass dial rotation
      gsap.to(".st-scrub-compass", {
        rotation: 240,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.9
        }
      });

      // Case Study cards ScrollTrigger reveal
      gsap.from(".st-work-card", {
        scrollTrigger: {
          trigger: "#stWork",
          start: "top 80%",
          once: true
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out"
      });

      // Skill meter bars ScrollTrigger scaleX grow
      gsap.from(".st-craft-bar", {
        scrollTrigger: {
          trigger: "#stCraft",
          start: "top 82%",
          once: true
        },
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out"
      });

      // Recognition ledger slide reveal
      gsap.from(".st-recog-row", {
        scrollTrigger: {
          trigger: "#stCraft",
          start: "top 75%",
          once: true
        },
        x: -20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out"
      });

      // Vinyl Deck entrance
      gsap.from(".st-deck-wrap", {
        scrollTrigger: {
          trigger: "#stDeck",
          start: "top 82%",
          once: true
        },
        y: 26,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out"
      });

      // Equalizer bars gentle audio dance
      gsap.to(".st-eq-bar", {
        scaleY: 0.25,
        transformOrigin: "bottom center",
        duration: 0.45,
        repeat: -1,
        yoyo: true,
        stagger: { each: 0.12, from: "random" },
        ease: "sine.inOut"
      });

      // Flowing topographic horizon contour gentle wave glide
      gsap.to(".st-contour-wave-1", {
        x: -36,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
      gsap.to(".st-contour-wave-2", {
        x: 32,
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  // Continuous vinyl rotation tween toggled smoothly by isPlaying
  useEffect(() => {
    if (!vinylDiscRef.current) return;
    const spinTween = gsap.to(vinylDiscRef.current, {
      rotation: "+=360",
      duration: 5.2,
      repeat: -1,
      ease: "none",
      paused: !isPlaying
    });
    return () => spinTween.kill();
  }, [isPlaying, activeRecordIdx]);

  // Animate Liner-Notes sleeve pop-out whenever selected record changes
  useEffect(() => {
    if (!sleeveNoteRef.current) return;
    gsap.fromTo(
      sleeveNoteRef.current,
      { y: -12, opacity: 0.35, scale: 0.94, rotation: -3 },
      { y: 0, opacity: 1, scale: 1, rotation: 1, duration: 0.36, ease: "back.out(1.6)" }
    );
  }, [activeRecordIdx]);

  // Live Scroll-Spy for Sticky Left Section Index
  useEffect(() => {
    const ids = ["stProfile", "stWork", "stCraft", "stDeck"];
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

  const handlePullChain = () => {
    if (chainRef.current) {
      gsap.fromTo(
        chainRef.current,
        { y: 18 },
        { y: 0, duration: 0.65, ease: "elastic.out(1, 0.38)" }
      );
    }
    onToggleDarkroom();
  };

  const scrollToSection = (id) => {
    setActiveNav(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setActiveNav("stProfile");
  };

  const activeRecord = VINYL_RECORDS[activeRecordIdx] || VINYL_RECORDS[0];

  return (
    <div
      ref={rootRef}
      style={{
        backgroundColor: darkroom ? "#0e1014" : "#f7f4ec",
        backgroundImage: darkroom
          ? "radial-gradient(rgba(255, 107, 43, 0.14) 1px, transparent 1px)"
          : "radial-gradient(rgba(120, 110, 95, 0.22) 1px, transparent 1px)",
        backgroundSize: "22px 22px"
      }}
      className={`relative min-h-screen w-full overflow-x-hidden transition-colors duration-500 ${
        darkroom ? "text-[#f3f1eb]" : "text-[#18181b]"
      }`}
    >
      {/* =============================================================
          1. FULL-WIDTH STUDIO SKYLINE HORIZON + PULL-CHAIN LAMP
         ============================================================= */}
      <header
        className="relative h-36 w-full overflow-hidden transition-colors duration-500 sm:h-40"
        style={{
          background: darkroom
            ? "radial-gradient(circle at 75% 0%, rgba(255, 107, 43, 0.22) 0%, rgba(14, 16, 20, 0) 68%)"
            : "linear-gradient(180deg, rgba(226, 217, 198, 0.65) 0%, rgba(247, 244, 236, 0) 100%)"
        }}
      >
        {/* Subtle Drafting Horizon Orbit Arc */}
        <svg viewBox="0 0 1200 120" className="pointer-events-none absolute inset-x-0 top-0 h-32 w-full">
          <path
            d="M -40 105 Q 600 10 1240 105"
            fill="none"
            stroke={darkroom ? "rgba(255,107,43,0.22)" : "rgba(30,64,175,0.16)"}
            strokeWidth="1.2"
            strokeDasharray="4 6"
          />
          <circle
            cx="260"
            cy="55"
            r="9"
            fill={darkroom ? "#ff6b2b" : "#ff4d00"}
            opacity={darkroom ? 0.85 : 0.9}
            className="st-orbit-node"
          />
          <circle
            cx="260"
            cy="55"
            r="16"
            fill="none"
            stroke={darkroom ? "#ff6b2b" : "#ff4d00"}
            strokeOpacity="0.35"
            strokeWidth="1"
            className="st-orbit-node"
          />
        </svg>

        {/* Top Bar Inside Drafting Margin */}
        <div className="relative z-20 mx-auto flex max-w-5xl items-center justify-between px-5 pt-6 sm:px-10">
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-3 text-left transition hover:opacity-80"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#ff4d00]/40 bg-[#ff4d00] text-[11px] font-bold text-white shadow-xs">
              {DESIGNER_INFO.initials}
            </span>
            <div>
              <div className="font-mono-code text-[12.5px] font-semibold leading-tight">
                {DESIGNER_INFO.name}
              </div>
              <div
                className={`font-mono-code text-[10px] ${
                  darkroom ? "text-[#989389]" : "text-[#6b665c]"
                }`}
              >
                Atelier · {DESIGNER_INFO.city}
              </div>
            </div>
          </button>

          <nav className="font-mono-code mr-20 flex items-center gap-4 text-[12px] sm:mr-28 sm:gap-7">
            <button
              type="button"
              onClick={() => onCopyText(DESIGNER_INFO.email, "Copied email")}
              className="transition hover:text-[#ff4d00]"
            >
              Email
            </button>
            <button
              type="button"
              onClick={() => onShowToast("Opening LinkedIn profile")}
              className="inline-flex items-center gap-0.5 transition hover:text-[#ff4d00]"
            >
              LinkedIn <ArrowUpRight size={12} />
            </button>
            <button
              type="button"
              onClick={onOpenResume}
              className="rounded-full border border-current/25 px-3 py-0.5 transition hover:border-[#ff4d00] hover:text-[#ff4d00]"
            >
              Resume
            </button>
          </nav>
        </div>

        {/* Interactive Hanging Brass Lamp Pull-Chain Top-Right */}
        <button
          ref={chainRef}
          type="button"
          onClick={handlePullChain}
          title="Pull brass chain for Darkroom Safelight / Daylight"
          className="group absolute top-0 right-5 z-30 flex flex-col items-end pr-1 focus:outline-none sm:right-10"
        >
          <div className="mr-[4px] flex flex-col items-center gap-[3px]">
            {Array.from({ length: 11 }).map((_, bi) => (
              <span
                key={`bead-${bi}`}
                className={`h-1 w-1 rounded-full ${
                  darkroom ? "bg-[#f59e0b]" : "bg-[#78716c]"
                }`}
              />
            ))}
          </div>
          <div className="mt-0.5 flex items-center gap-2">
            <span
              className={`font-mono-code text-[10px] transition ${
                darkroom
                  ? "text-[#f59e0b] group-hover:text-white"
                  : "text-[#6b665c] group-hover:text-[#18181b]"
              }`}
            >
              {darkroom ? "Lights on" : "Safelight"}
            </span>
            <span
              className={`h-3 w-3 rounded-full border transition group-hover:scale-125 ${
                darkroom
                  ? "border-[#fbbf24] bg-[#ff6b2b] shadow-[0_0_10px_#ff6b2b]"
                  : "border-[#57534e] bg-[#d6d3d1]"
              }`}
            />
          </div>
        </button>
      </header>

      {/* =============================================================
          2. STICKY LEFT BLUEPRINT INDEX + PRIMARY ARCHITECTURAL COLUMN
         ============================================================= */}
      <main className="relative mx-auto flex max-w-5xl gap-8 px-5 pt-2 pb-16 sm:px-10">
        {/* Sticky Left Blueprint Index */}
        <aside className="sticky top-12 hidden h-fit w-40 shrink-0 pt-6 md:block">
          <nav className="font-mono-code flex flex-col gap-3.5 text-[10.5px] tracking-wider">
            {[
              { id: "stProfile", code: "01", label: "PROFILE" },
              { id: "stWork", code: "02", label: "CASE STUDIES" },
              { id: "stCraft", code: "03", label: "CRAFT" },
              { id: "stDeck", code: "04", label: "STUDIO DECK" }
            ].map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`flex items-center gap-2.5 text-left transition ${
                    active
                      ? "font-semibold text-[#ff4d00]"
                      : darkroom
                        ? "text-[#6c707a] hover:text-[#f3f1eb]"
                        : "text-[#8e887d] hover:text-[#18181b]"
                  }`}
                >
                  <span
                    className={`inline-block h-[1.5px] transition-all duration-300 ${
                      active ? "w-6 bg-[#ff4d00]" : "w-2 bg-current opacity-50"
                    }`}
                  />
                  <span>
                    {item.code} · {item.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Right Primary Studio Content */}
        <div className="min-w-0 flex-1 space-y-24">
          {/* ---------------------------------------------------------
              01 · PROFILE HERO + SCROLL-SCRUBBED COMPASS DIAL
             --------------------------------------------------------- */}
          <section id="stProfile" className="pt-2">
            <div className="st-hero-item mb-5 inline-flex items-center gap-2 rounded-full border border-current/15 bg-current/[0.03] px-3 py-1 font-mono-code text-[11px]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              <span className="font-semibold text-[#ff4d00]">Good {greeting}</span>
              <span className={darkroom ? "text-[#989389]" : "text-[#6b665c]"}>
                · Studio Open in {DESIGNER_INFO.city}
              </span>
            </div>

            <div className="relative pr-4">
              <h1 className="st-hero-item max-w-[660px] text-[30px] leading-[1.16] font-semibold tracking-[-0.03em] sm:text-[43px]">
                Crafting products that feel{" "}
                <span className="font-display-bento font-normal italic text-[#ff4d00]">
                  inevitable
                </span>
                , design systems that scale{" "}
                <span className="font-display-bento font-normal italic">
                  without friction
                </span>
                , and prototypes built{" "}
                <span className="font-display-bento font-normal italic">
                  in living code
                </span>
                .
              </h1>

              {/* Scroll-Scrubbed Concentric Architect Compass Dial */}
              <div
                title="Rotates smoothly as you scroll"
                className="st-scrub-compass absolute top-2 right-0 hidden h-24 w-24 items-center justify-center sm:flex"
              >
                <svg viewBox="0 0 100 100" className="h-full w-full">
                  <circle
                    cx="50"
                    cy="50"
                    r="44"
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.18"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="30"
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.28"
                    strokeWidth="1"
                  />
                  <line x1="50" y1="6" x2="50" y2="20" stroke="#ff4d00" strokeWidth="2.2" />
                  <line x1="50" y1="80" x2="50" y2="94" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
                  <line x1="6" y1="50" x2="20" y2="50" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
                  <line x1="80" y1="50" x2="94" y2="50" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
                  <circle cx="50" cy="50" r="3.5" fill="#ff4d00" />
                </svg>
              </div>
            </div>

            {/* Expanding Calliper Tenure Row */}
            <div className="st-hero-item mt-8 font-mono-code text-[13px]">
              <div className="flex flex-wrap items-center gap-2">
                <Compass size={15} className="text-[#ff4d00]" />
                <span>Currently Senior UX Designer at</span>
                <span className="font-semibold underline decoration-[#ff4d00]/60 underline-offset-4">
                  {DESIGNER_INFO.currentCompany}
                </span>
              </div>

              <div className="mt-2 flex items-center gap-2.5 text-[10.5px] opacity-75">
                <span>2021</span>
                <span className="st-calliper-line inline-block h-[1.5px] w-36 bg-[#ff4d00]" />
                <span>2026 · Lead Systems &amp; AI</span>
              </div>
            </div>

            <p
              className={`st-hero-item mt-5 max-w-xl text-[14px] leading-relaxed ${
                darkroom ? "text-[#989389]" : "text-[#6b665c]"
              }`}
            >
              {DESIGNER_INFO.bio}
            </p>

            {/* 4 Tilted Studio Rubber Stamp Badges */}
            <div className="mt-7 flex flex-wrap gap-3.5">
              {STUDIO_STAMPS.map((st) => (
                <div
                  key={st.code}
                  style={{
                    transform: `rotate(${st.tilt})`,
                    boxShadow: "2.5px 2.5px 0 #ff4d00"
                  }}
                  className={`st-stamp font-mono-code flex items-center gap-2 border px-3 py-1.5 text-[11.5px] transition-transform duration-200 hover:-translate-y-0.5 hover:rotate-0 ${
                    darkroom
                      ? "border-[#4b5162] bg-[#15171c] text-[#f3f1eb]"
                      : "border-[#18181b] bg-[#fffdf8] text-[#18181b]"
                  }`}
                >
                  <span className="text-[9.5px] font-bold text-[#ff4d00]">{st.code}</span>
                  <span className="font-medium">{st.label}</span>
                </div>
              ))}
            </div>
          </section>

          {/* ---------------------------------------------------------
              02 · ARCHITECTURAL CROP-MARK CASE STUDIES
             --------------------------------------------------------- */}
          <section
            id="stWork"
            className="border-t border-current/12 pt-12"
          >
            <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
              <div>
                <div className="font-mono-code text-[10.5px] uppercase tracking-widest text-[#ff4d00]">
                  02 / Selected Prints
                </div>
                <h2 className="mt-1 text-[23px] font-semibold tracking-tight">
                  Case studies with measurable lift
                </h2>
              </div>
              <span
                className={`font-mono-code text-[11px] ${
                  darkroom ? "text-[#989389]" : "text-[#6b665c]"
                }`}
              >
                Click Diff to compare Wireframe ↔ UI
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {PROJECTS.map((proj) => {
                const isDiff = diffProjId === proj.id;
                return (
                  <article
                    key={proj.id}
                    className={`st-work-card group relative flex flex-col justify-between border p-4 transition-transform duration-200 hover:-translate-y-1 ${
                      darkroom
                        ? "border-[#2c313d] bg-[#15171c]"
                        : "border-[#d8d0c0] bg-[#fffdf8] shadow-[4px_4px_0_rgba(24,24,27,0.08)]"
                    }`}
                  >
                    {/* Crisp Corner Crosshair Crop Marks */}
                    <span className="pointer-events-none absolute -top-2 -left-2 font-mono-code text-[11px] text-[#ff4d00]/70">
                      +
                    </span>
                    <span className="pointer-events-none absolute -right-2 -bottom-2 font-mono-code text-[11px] text-[#ff4d00]/70">
                      +
                    </span>

                    <div>
                      <div className="mb-3 flex items-center justify-between text-[11px]">
                        <span className="font-mono-code font-semibold text-[#ff4d00]">
                          {proj.num} · {proj.category}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono-code rounded-full border border-[#ff4d00]/35 bg-[#ff4d00]/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#ff4d00]">
                            {proj.impact}
                          </span>
                          <button
                            type="button"
                            onClick={() => setDiffProjId(isDiff ? null : proj.id)}
                            className="font-mono-code inline-flex items-center gap-1 border border-current/25 px-2 py-0.5 text-[10px] transition hover:border-[#ff4d00] hover:text-[#ff4d00]"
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
                          className="block h-48 w-full overflow-hidden border border-current/15 bg-black"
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
                          darkroom ? "text-[#989389]" : "text-[#6b665c]"
                        }`}
                      >
                        {proj.subtitle}
                      </p>
                    </div>

                    <div className="mt-3.5 flex items-center justify-between border-t border-current/10 pt-2.5 font-mono-code text-[11px]">
                      <span className="opacity-65">{proj.role}</span>
                      <button
                        type="button"
                        onClick={() => onOpenProject(proj)}
                        className="inline-flex items-center gap-0.5 font-semibold text-[#ff4d00] hover:underline"
                      >
                        Open dossier <ArrowUpRight size={12} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* ---------------------------------------------------------
              03 · CRAFT METERS + RECOGNITION LEDGER
             --------------------------------------------------------- */}
          <section
            id="stCraft"
            className="border-t border-current/12 pt-12"
          >
            <div className="font-mono-code mb-5 text-[10.5px] uppercase tracking-widest text-[#ff4d00]">
              03 / Craft Stack &amp; Recognition
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left 5 Cols: Animated Craft Bars */}
              <div
                className={`space-y-4 border p-4 lg:col-span-5 ${
                  darkroom
                    ? "border-[#2c313d] bg-[#15171c]"
                    : "border-[#d8d0c0] bg-[#fffdf8]"
                }`}
              >
                {CRAFT_METRICS.map((cm) => (
                  <div key={cm.name}>
                    <div className="mb-1 flex items-center justify-between text-[12px]">
                      <span className="font-medium">{cm.name}</span>
                      <span className="font-mono-code text-[10.5px] text-[#ff4d00]">
                        {cm.tag}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden bg-current/10">
                      <div
                        style={{ width: `${cm.val}%` }}
                        className="st-craft-bar h-full bg-[#ff4d00]"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Right 7 Cols: Recognition Rows */}
              <div
                className={`divide-y border lg:col-span-7 ${
                  darkroom
                    ? "divide-[#2c313d] border-[#2c313d] bg-[#15171c]"
                    : "divide-[#e8e1d1] border-[#d8d0c0] bg-[#fffdf8]"
                }`}
              >
                {RECOGNITION_LIST.map((item) => (
                  <div
                    key={item.title}
                    className="st-recog-row flex flex-col justify-between gap-1 px-4 py-3 transition hover:bg-[#ff4d00]/5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="text-[13px] font-semibold">{item.title}</div>
                      <div className="font-mono-code text-[11px] opacity-65">{item.org}</div>
                    </div>
                    <span className="font-mono-code text-[11px] font-semibold text-[#ff4d00]">
                      {item.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ---------------------------------------------------------
              04 · INTERACTIVE VINYL TURNTABLE + RECORD SLEEVE CRATE
             --------------------------------------------------------- */}
          <section
            id="stDeck"
            className="border-t border-current/12 pt-12"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono-code text-[10.5px] uppercase tracking-widest text-[#ff4d00]">
                04 / Off the clock · Vinyl Crate
              </div>
              <span className="font-mono-code text-[10.5px] opacity-65">
                Pick a record sleeve to spin its story
              </span>
            </div>

            <div
              className={`st-deck-wrap grid grid-cols-1 gap-6 border p-5 sm:grid-cols-12 ${
                darkroom
                  ? "border-[#2c313d] bg-[#15171c]"
                  : "border-[#d8d0c0] bg-[#fffdf8] shadow-[4px_4px_0_rgba(24,24,27,0.08)]"
              }`}
            >
              {/* Left 5 Cols: Spinning Vinyl Platter + Tonearm + EQ Bars */}
              <div className="flex flex-col items-center justify-between sm:col-span-5">
                <div className="relative flex h-48 w-48 items-center justify-center rounded-2xl border border-current/15 bg-current/[0.04] p-3">
                  {/* Vinyl Disc */}
                  <div
                    ref={vinylDiscRef}
                    style={{ backgroundColor: activeRecord.vinylColor }}
                    className="relative flex h-36 w-36 items-center justify-center rounded-full shadow-xl"
                  >
                    {/* Fine Concentric Grooves */}
                    <span className="absolute inset-3 rounded-full border border-white/10" />
                    <span className="absolute inset-6 rounded-full border border-white/10" />
                    <span className="absolute inset-9 rounded-full border border-white/10" />
                    {/* Center Label */}
                    <span
                      style={{ backgroundColor: activeRecord.accent }}
                      className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full text-[9px] font-bold text-white"
                    >
                      33RPM
                    </span>
                    <span className="absolute z-20 h-2.5 w-2.5 rounded-full bg-[#fffdf8]" />
                  </div>

                  {/* Articulated Turntable Tonearm */}
                  <div
                    style={{
                      transform: isPlaying ? "rotate(24deg)" : "rotate(0deg)"
                    }}
                    className="absolute top-3 right-3 origin-top-right transition-transform duration-500 ease-out"
                  >
                    <div className="h-4 w-4 rounded-full border-2 border-current/40 bg-current/20" />
                    <div className="mx-auto -mt-1 h-20 w-[2.5px] rounded-full bg-current/60" />
                    <div className="mx-auto h-3 w-2 rounded-xs bg-[#ff4d00]" />
                  </div>
                </div>

                {/* Play/Pause + Live Equalizer */}
                <div className="mt-3 flex w-full max-w-[192px] items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-current/25 px-3 py-1 font-mono-code text-[10.5px] font-semibold transition hover:border-[#ff4d00] hover:text-[#ff4d00]"
                  >
                    {isPlaying ? <Pause size={11} /> : <Play size={11} />}
                    {isPlaying ? "Pause Deck" : "Spin Deck"}
                  </button>

                  <div className="flex h-4 items-end gap-1">
                    {[1, 2, 3, 4, 5].map((b) => (
                      <span
                        key={b}
                        style={{ opacity: isPlaying ? 0.9 : 0.2 }}
                        className="st-eq-bar h-full w-1 rounded-full bg-[#ff4d00]"
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Right 7 Cols: 4 Interactive Record Sleeves + Liner-Notes Card */}
              <div className="flex flex-col justify-between gap-4 sm:col-span-7">
                <div className="grid grid-cols-2 gap-2.5">
                  {VINYL_RECORDS.map((rec, idx) => {
                    const active = idx === activeRecordIdx;
                    return (
                      <button
                        key={rec.id}
                        type="button"
                        onMouseEnter={() => {
                          setActiveRecordIdx(idx);
                          setIsPlaying(true);
                        }}
                        onClick={() => {
                          setActiveRecordIdx(idx);
                          setIsPlaying(true);
                        }}
                        className={`flex flex-col justify-between border p-2.5 text-left transition ${
                          active
                            ? "border-[#ff4d00] bg-[#ff4d00]/10"
                            : "border-current/15 hover:border-current/40"
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono-code text-[9.5px] opacity-70">
                          <span>{rec.side}</span>
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: rec.accent }}
                          />
                        </div>
                        <div className="mt-1.5 text-[12px] font-semibold leading-snug">
                          {rec.title}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Animated Pop-Out Liner Notes Card */}
                <div
                  ref={sleeveNoteRef}
                  className="flex items-center gap-3.5 border border-[#d8d0c0] bg-white p-3 text-[#18181b] shadow-lg"
                >
                  {activeRecord.previewImage ? (
                    <img
                      src={activeRecord.previewImage}
                      alt={activeRecord.title}
                      className="h-16 w-16 shrink-0 border border-[#d8d0c0] object-cover"
                    />
                  ) : (
                    <div
                      style={{ backgroundColor: activeRecord.accent }}
                      className="flex h-16 w-16 shrink-0 items-center justify-center font-mono-code text-[10px] font-bold text-white"
                    >
                      {activeRecord.tag.split(" ")[0]}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="font-mono-code text-[9.5px] font-bold tracking-wider text-[#ff4d00]">
                      {activeRecord.tag}
                    </div>
                    <div className="text-[13px] font-semibold">{activeRecord.title}</div>
                    <p className="mt-0.5 text-[11.5px] leading-snug text-[#52525b]">
                      {activeRecord.note}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Colophon Metadata Strip */}
            <div className="mt-14 grid grid-cols-1 gap-6 border-t border-current/12 pt-7 font-mono-code text-[11.5px] sm:grid-cols-3">
              <div>
                <div className="text-[9.5px] uppercase tracking-widest opacity-60">
                  BUILT WITH
                </div>
                <div className="mt-1 font-medium">
                  React, GSAP, Figma &amp; Espresso
                </div>
              </div>

              <div>
                <div className="text-[9.5px] uppercase tracking-widest opacity-60">
                  STUDIO BASE
                </div>
                <div className="mt-1">
                  {DESIGNER_INFO.city}, India · IST
                </div>
              </div>

              <div className="flex flex-wrap items-start gap-5 sm:justify-end">
                <button
                  type="button"
                  onClick={() => onCopyText(DESIGNER_INFO.email, "Copied email")}
                  className="hover:text-[#ff4d00]"
                >
                  Email
                </button>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="hover:text-[#ff4d00]"
                >
                  Resume
                </button>
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="font-semibold text-[#ff4d00] hover:underline"
                >
                  Top ↑
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* =============================================================
          3. FULL-WIDTH ANIMATED TOPOGRAPHIC CONTOUR HORIZON
         ============================================================= */}
      <footer className="pointer-events-none relative mt-2 w-full overflow-hidden">
        <svg viewBox="0 0 1200 110" className="block h-28 w-full" preserveAspectRatio="none">
          <path
            d="M -60 72 Q 220 22, 540 66 T 1260 54 L 1260 110 L -60 110 Z"
            fill={darkroom ? "#181a21" : "#ebe4d5"}
            className="st-contour-wave-1"
          />
          <path
            d="M -60 88 Q 300 42, 660 82 T 1260 70 L 1260 110 L -60 110 Z"
            fill={darkroom ? "#1f232c" : "#ded5c1"}
            className="st-contour-wave-2"
          />
          <path
            d="M -40 72 Q 240 22, 560 66 T 1240 54"
            fill="none"
            stroke="#ff4d00"
            strokeOpacity={darkroom ? "0.45" : "0.35"}
            strokeWidth="1.5"
            strokeDasharray="5 5"
            className="st-contour-wave-1"
          />
        </svg>
      </footer>
    </div>
  );
}
