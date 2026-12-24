import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, SlidersHorizontal } from "lucide-react";
import BeforeAfterSlider from "./BeforeAfterSlider";
import {
  DESIGNER_INFO,
  FILMSTRIP_FRAMES,
  PIXEL_TRAITS,
  PROJECTS,
  RECOGNITION_LIST
} from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

/**
 * Full-Screen Animated Pixel-Sky + Graph-Paper Craft Portfolio:
 * Zero Figma chrome; edge-to-edge animated pixel sky, clouds & flying bird,
 * elastic "Close window" pull-cord blind toggle, GSAP ScrollTrigger reveals,
 * scroll-spy nav rail, animated 35mm filmstrip + bouncy Polaroid story card,
 * and full-width swaying pixel wildflower meadow.
 */
export default function PixelCraftPortfolio({
  windowClosed,
  onToggleWindow,
  onOpenProject,
  onOpenResume,
  onCopyText,
  onShowToast
}) {
  const [activeNav, setActiveNav] = useState("pxNow");
  const [activeFrameIdx, setActiveFrameIdx] = useState(2);
  const [diffProjId, setDiffProjId] = useState(null);
  const [scatterPixels, setScatterPixels] = useState(false);

  const rootRef = useRef(null);
  const cordRef = useRef(null);
  const polaroidRef = useRef(null);

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

  // Orchestrated GSAP Entrance, Ambient Loops & ScrollTrigger Section Reveals
  useEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      // Hero staggered entrance
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTl
        .from(".hero-stagger", {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1
        })
        .from(
          ".hero-bracket",
          {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.55
          },
          "-=0.25"
        )
        .from(
          ".hero-trait",
          {
            y: 16,
            opacity: 0,
            scale: 0.9,
            duration: 0.45,
            stagger: 0.08,
            ease: "back.out(1.7)"
          },
          "-=0.3"
        );

      // Drifting Pixel Clouds (slow parallax layers)
      gsap.to(".px-cloud-slow", {
        x: 34,
        duration: 8.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
      gsap.to(".px-cloud-fast", {
        x: -28,
        duration: 6.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // Flying Pixel Bird gliding across upper sky
      gsap.fromTo(
        ".px-sky-bird",
        { x: -60, y: 12 },
        {
          x: () => window.innerWidth + 80,
          y: -10,
          duration: 18,
          repeat: -1,
          ease: "none"
        }
      );
      gsap.to(".px-sky-bird-wing", {
        y: -3,
        duration: 0.28,
        repeat: -1,
        yoyo: true,
        ease: "steps(2)"
      });

      // Subtle teacup steam rise loop
      gsap.to(".px-steam", {
        y: -4,
        opacity: 0.2,
        duration: 1.3,
        repeat: -1,
        yoyo: true,
        stagger: 0.3,
        ease: "sine.inOut"
      });

      // Continuous subtle wave on right hero pixel dots
      gsap.to(".px-arc-dot", {
        y: -4,
        duration: 1.4,
        repeat: -1,
        yoyo: true,
        stagger: 0.12,
        ease: "sine.inOut"
      });

      // Twinkling night stars & pulsing pixel sun
      gsap.to(".px-star-twinkle", {
        opacity: 0.25,
        scale: 0.75,
        duration: 1.1,
        repeat: -1,
        yoyo: true,
        stagger: 0.25,
        ease: "sine.inOut"
      });
      gsap.to(".px-sun-ray", {
        scale: 1.12,
        transformOrigin: "center",
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // Work Case Study cards ScrollTrigger reveal
      gsap.from(".px-work-card", {
        scrollTrigger: {
          trigger: "#pxWork",
          start: "top 80%",
          once: true
        },
        y: 28,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out"
      });

      // Recognition rows ScrollTrigger reveal
      gsap.from(".px-recog-row", {
        scrollTrigger: {
          trigger: "#pxRecog",
          start: "top 82%",
          once: true
        },
        x: -22,
        opacity: 0,
        duration: 0.5,
        stagger: 0.09,
        ease: "power2.out"
      });

      // 35mm Filmstrip unspooling slide reveal
      gsap.from(".px-filmstrip-wrap", {
        scrollTrigger: {
          trigger: "#pxMe",
          start: "top 82%",
          once: true
        },
        x: -44,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out"
      });

      // Gentle swaying meadow wildflowers & floating fireflies
      gsap.to(".px-flower-sway", {
        y: -2.5,
        rotation: 2,
        transformOrigin: "bottom center",
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        stagger: { each: 0.14, from: "random" },
        ease: "sine.inOut"
      });
      gsap.to(".px-firefly", {
        y: -14,
        x: 6,
        opacity: 0.15,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        stagger: 0.35,
        ease: "sine.inOut"
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  // Live Scroll-Spy for NOW / WORK / RECOGNITION / ME
  useEffect(() => {
    const ids = ["pxNow", "pxWork", "pxRecog", "pxMe"];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: 0.05 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  // Animate Polaroid card whenever active filmstrip frame switches
  useEffect(() => {
    if (!polaroidRef.current) return;
    gsap.fromTo(
      polaroidRef.current,
      { y: -14, opacity: 0.4, scale: 0.93, rotation: -5 },
      { y: 0, opacity: 1, scale: 1, rotation: -2, duration: 0.36, ease: "back.out(1.6)" }
    );
  }, [activeFrameIdx]);

  const handlePullCord = () => {
    if (cordRef.current) {
      gsap.fromTo(
        cordRef.current,
        { y: 18 },
        { y: 0, duration: 0.65, ease: "elastic.out(1, 0.38)" }
      );
    }
    onToggleWindow();
  };

  const scrollToSection = (id) => {
    setActiveNav(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setActiveNav("pxNow");
  };

  const activeFrame = FILMSTRIP_FRAMES[activeFrameIdx] || FILMSTRIP_FRAMES[2];

  return (
    <div
      ref={rootRef}
      style={{
        backgroundColor: windowClosed ? "#0f1722" : "#fafbf9",
        backgroundImage: windowClosed
          ? "linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)"
          : "linear-gradient(to right, rgba(140,155,160,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(140,155,160,0.14) 1px, transparent 1px)",
        backgroundSize: "24px 24px"
      }}
      className={`relative min-h-screen w-full overflow-x-hidden transition-colors duration-500 ${
        windowClosed ? "text-[#edf2f7]" : "text-[#1d232a]"
      }`}
    >
      {/* =============================================================
          1. FULL-WIDTH ANIMATED PIXEL SKY HEADER + PULL-CORD SHADE
         ============================================================= */}
      <header
        className="relative h-40 w-full overflow-hidden transition-colors duration-500 sm:h-44"
        style={{
          background: windowClosed
            ? "linear-gradient(180deg, rgba(20,38,68,0.96) 0%, rgba(15,23,34,0) 100%)"
            : "linear-gradient(180deg, rgba(124,194,242,0.88) 0%, rgba(188,226,248,0.45) 58%, rgba(250,251,249,0) 100%)"
        }}
      >
        {/* Pixel Sun (Day) OR Pixel Moon + Twinkling Stars (Night) */}
        {windowClosed ? (
          <svg viewBox="0 0 280 70" className="pointer-events-none absolute top-4 left-6 h-16 w-72">
            <rect x="24" y="16" width="18" height="18" fill="#fef08a" />
            <rect x="20" y="20" width="26" height="10" fill="#fef08a" />
            <rect x="33" y="16" width="14" height="12" fill="#142644" />
            {[
              [82, 12],
              [124, 28],
              [168, 14],
              [218, 26],
              [254, 10]
            ].map(([sx, sy], idx) => (
              <rect
                key={`st-${idx}`}
                x={sx}
                y={sy}
                width="4"
                height="4"
                fill="#fef08a"
                className="px-star-twinkle"
              />
            ))}
          </svg>
        ) : (
          <svg viewBox="0 0 120 70" className="pointer-events-none absolute top-3 left-6 h-20 w-36 sm:left-14">
            <g className="px-sun-ray">
              <rect x="26" y="8" width="8" height="28" fill="#fde047" />
              <rect x="16" y="18" width="28" height="8" fill="#fde047" />
            </g>
            <rect x="20" y="12" width="20" height="20" fill="#fcd34d" />
            <rect x="10" y="20" width="3" height="3" fill="#fef08a" />
            <rect x="48" y="20" width="3" height="3" fill="#fef08a" />
            <rect x="28" y="42" width="3" height="3" fill="#fef08a" />
          </svg>
        )}

        {/* Multi-layered Drifting Pixel Clouds */}
        <svg viewBox="0 0 1200 110" className="pointer-events-none absolute inset-x-0 top-2 h-28 w-full opacity-95">
          <g className="px-cloud-slow" fill={windowClosed ? "#213650" : "#ffffff"}>
            <rect x="110" y="22" width="36" height="10" />
            <rect x="98" y="30" width="60" height="10" />
            <rect x="520" y="32" width="44" height="10" />
            <rect x="506" y="40" width="72" height="11" />
            <rect x="920" y="24" width="48" height="10" />
            <rect x="908" y="32" width="74" height="10" />
          </g>
          <g className="px-cloud-fast" fill={windowClosed ? "#1b2e44" : "#ffffff"} opacity="0.72">
            <rect x="180" y="66" width="90" height="10" />
            <rect x="360" y="60" width="110" height="11" />
            <rect x="740" y="64" width="96" height="10" />
          </g>
        </svg>

        {/* Flying Pixel Bird Gliding Across Sky */}
        <svg
          viewBox="0 0 24 14"
          className="px-sky-bird pointer-events-none absolute top-10 left-0 h-4 w-7"
          shapeRendering="crispEdges"
        >
          <rect x="9" y="6" width="6" height="4" fill={windowClosed ? "#94a3b8" : "#475569"} />
          <g className="px-sky-bird-wing" fill={windowClosed ? "#cbd5e1" : "#64748b"}>
            <rect x="3" y="2" width="6" height="4" />
            <rect x="15" y="2" width="6" height="4" />
          </g>
        </svg>

        {/* Centered Top Nav Bar */}
        <div className="relative z-20 mx-auto flex max-w-5xl items-center justify-between px-5 pt-6 sm:px-10">
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-3 text-left transition hover:opacity-80"
          >
            {/* Crisp 8-Bit Portrait Avatar */}
            <svg viewBox="0 0 16 16" className="h-8 w-8 shrink-0 shadow-xs" shapeRendering="crispEdges">
              <rect x="3" y="1" width="10" height="12" fill="#1e293b" />
              <rect x="4" y="4" width="8" height="8" fill="#ffffff" />
              <rect x="5" y="6" width="2" height="2" fill="#1e293b" />
              <rect x="9" y="6" width="2" height="2" fill="#1e293b" />
              <rect x="6" y="10" width="4" height="1" fill="#1e293b" />
              <rect x="2" y="13" width="12" height="3" fill="#2d6b7d" />
            </svg>
            <span className="font-mono-code text-[13px] font-medium">
              {DESIGNER_INFO.name}
            </span>
          </button>

          <nav className="font-mono-code mr-20 flex items-center gap-4 text-[12px] sm:mr-28 sm:gap-7">
            <button
              type="button"
              onClick={() => onCopyText(DESIGNER_INFO.email, "Copied email")}
              className="transition hover:text-[#2d6b7d]"
            >
              Email
            </button>
            <button
              type="button"
              onClick={() => onShowToast("Opening LinkedIn profile")}
              className="inline-flex items-center gap-0.5 transition hover:text-[#2d6b7d]"
            >
              LinkedIn <ArrowUpRight size={12} />
            </button>
            <button
              type="button"
              onClick={onOpenResume}
              className="transition hover:text-[#2d6b7d]"
            >
              Resume
            </button>
          </nav>
        </div>

        {/* Top-Right Interactive "Close window" Hanging Pull Cord */}
        <button
          ref={cordRef}
          type="button"
          onClick={handlePullCord}
          title="Pull cord to switch Day / Night sky"
          className="group absolute top-0 right-5 z-30 flex flex-col items-end pr-1 focus:outline-none sm:right-10"
        >
          <div className="mr-[4px] h-20 w-[1.5px] bg-[#2d6b7d] transition-all group-hover:h-22" />
          <div className="flex items-center gap-2">
            <span
              className={`font-mono-code text-[10.5px] transition ${
                windowClosed
                  ? "text-[#94a3b8] group-hover:text-white"
                  : "text-[#475569] group-hover:text-[#1d232a]"
              }`}
            >
              {windowClosed ? "Open window" : "Close window"}
            </span>
            <span className="h-2.5 w-2.5 rounded-full bg-[#1d4e5a] ring-3 ring-[#2d6b7d]/25 transition group-hover:scale-125" />
          </div>
        </button>
      </header>

      {/* =============================================================
          2. FIXED/STICKY LEFT RAIL + MAIN CONTENT COLUMN
         ============================================================= */}
      <main className="relative mx-auto flex max-w-5xl gap-8 px-5 pt-4 pb-16 sm:px-10">
        {/* Left Dotted Scroll-Spy Rail */}
        <aside className="sticky top-12 hidden h-fit w-36 shrink-0 pt-6 md:block">
          <nav className="font-mono-code flex flex-col gap-3.5 text-[11px] tracking-wider">
            {[
              { id: "pxNow", label: "NOW" },
              { id: "pxWork", label: "WORK" },
              { id: "pxRecog", label: "RECOGNITION" },
              { id: "pxMe", label: "ME" }
            ].map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`flex items-center gap-2.5 text-left transition ${
                    active
                      ? "font-semibold text-[#2d6b7d]"
                      : windowClosed
                        ? "text-[#64748b] hover:text-[#cbd5e1]"
                        : "text-[#94a3b8] hover:text-[#1d232a]"
                  }`}
                >
                  <span className="transition-all">{active ? "------" : "—"}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Right Primary Content Column */}
        <div className="min-w-0 flex-1 space-y-24">
          {/* ---------------------------------------------------------
              NOW (HERO SECTION)
             --------------------------------------------------------- */}
          <section id="pxNow" className="pt-2">
            {/* Pixel Teacup + Dynamic Time Greeting */}
            <div className="hero-stagger mb-5 flex items-center gap-2.5 font-mono-code text-[12.5px]">
              <svg viewBox="0 0 14 14" className="h-4.5 w-4.5 shrink-0" shapeRendering="crispEdges">
                <rect x="4" y="1" width="1" height="2" fill="#94a3b8" className="px-steam" />
                <rect x="7" y="1" width="1" height="2" fill="#94a3b8" className="px-steam" />
                <rect x="2" y="5" width="8" height="6" fill="#2d6b7d" />
                <rect x="3" y="6" width="6" height="4" fill="#ffffff" />
                <rect x="10" y="6" width="2" height="3" fill="#2d6b7d" />
                <rect x="1" y="11" width="10" height="1" fill="#1e293b" />
              </svg>
              <span className="font-semibold text-[#2d6b7d]">{greeting}</span>
              <span className={windowClosed ? "text-[#94a3b8]" : "text-[#64748b]"}>
                from {DESIGNER_INFO.city}
              </span>
            </div>

            {/* Hero Statement + Right Decorative Pixel Arc */}
            <div className="relative">
              <h1 className="hero-stagger max-w-[680px] text-[30px] leading-[1.18] font-semibold tracking-[-0.025em] sm:text-[42px]">
                I’m {DESIGNER_INFO.name.split(" ")[0]}. A Senior Product Designer who brings{" "}
                <span className="font-display-bento font-normal italic">
                  clarity and trust to complex products
                </span>
                , designs{" "}
                <span className="font-display-bento font-normal italic">with AI</span>, and{" "}
                <span className="font-display-bento font-normal italic">ships in code</span>.
              </h1>

              {/* Interactive Animated Pixel Arc Curve on Right */}
              <button
                type="button"
                onClick={() => setScatterPixels((s) => !s)}
                onMouseEnter={() => setScatterPixels(true)}
                onMouseLeave={() => setScatterPixels(false)}
                title="Hover to scatter pixels"
                className="absolute top-14 right-0 hidden grid-cols-6 gap-1.5 opacity-95 sm:grid"
              >
                {[
                  [0, 4, "#2d6b7d"],
                  [1, 1, "#38788a"],
                  [2, 2, "#639eab"],
                  [2, 5, "#8cb8c2"],
                  [3, 0, "#b0cdd4"],
                  [4, 2, "#cbd5e1"],
                  [5, 4, "#94a3b8"]
                ].map(([r, c, col], i) => (
                  <span
                    key={`dot-${i}`}
                    style={{
                      gridRowStart: r + 1,
                      gridColumnStart: c + 1,
                      backgroundColor: col,
                      transform: scatterPixels
                        ? `translate(${(i % 2 === 0 ? 1 : -1) * 10}px, ${(i - 3) * 4}px) rotate(${i * 15}deg)`
                        : undefined
                    }}
                    className="px-arc-dot h-2.5 w-2.5 transition-transform duration-300 ease-out"
                  />
                ))}
              </button>
            </div>

            {/* Company & Animated Bracketed Tenure */}
            <div className="hero-stagger mt-8 font-mono-code text-[13.5px]">
              <div className="flex flex-wrap items-center gap-2">
                <span className={windowClosed ? "text-[#cbd5e1]" : "text-[#475569]"}>At</span>
                <svg viewBox="0 0 12 12" className="h-4 w-4" shapeRendering="crispEdges">
                  <rect x="6" y="1" width="3" height="3" fill="#2d6b7d" />
                  <rect x="4" y="3" width="4" height="4" fill="#38bdf8" />
                  <rect x="2" y="6" width="3" height="3" fill="#2d6b7d" />
                  <rect x="1" y="9" width="2" height="2" fill="#f97316" />
                </svg>
                <span className="font-semibold">{DESIGNER_INFO.currentCompany}</span>
                <span className={windowClosed ? "text-[#cbd5e1]" : "text-[#475569]"}>
                  since 2021, intern to senior.
                </span>
              </div>

              <div className="hero-bracket mt-1.5 ml-36 inline-flex flex-col items-center text-[10px] text-[#64748b] sm:ml-44">
                <div className="flex items-center">
                  <span className="h-2 w-[1px] bg-[#64748b]" />
                  <span className="h-[1px] w-32 bg-[#64748b]" />
                  <span className="h-2 w-[1px] bg-[#64748b]" />
                </div>
                <span className="mt-0.5 tracking-tight">2021 - 2026</span>
              </div>
            </div>

            <p
              className={`hero-stagger mt-5 max-w-xl text-[14px] leading-relaxed ${
                windowClosed ? "text-[#94a3b8]" : "text-[#64748b]"
              }`}
            >
              Designing across Design Systems, Business Banking, Expense Management,
              Payments and the new Agentic AI Dashboards.
            </p>

            {/* 4 Animated Tilted Trait Tags */}
            <div className="mt-7 flex flex-wrap gap-3.5">
              {PIXEL_TRAITS.map((trait) => (
                <span
                  key={trait.label}
                  style={{
                    transform: `rotate(${trait.tilt})`,
                    boxShadow: windowClosed ? "2.5px 2.5px 0 #38bdf8" : "2.5px 2.5px 0 #2d6b7d"
                  }}
                  className={`hero-trait font-mono-code inline-block cursor-default border px-3.5 py-1.5 text-[12px] font-medium transition-transform duration-200 hover:-translate-y-0.5 hover:rotate-0 ${
                    windowClosed
                      ? "border-[#94a3b8] bg-[#17212e] text-[#f1f5f9]"
                      : "border-[#1e293b] bg-white text-[#1e293b]"
                  }`}
                >
                  {trait.label}
                </span>
              ))}
            </div>
          </section>

          {/* ---------------------------------------------------------
              WORK (SCROLL-TRIGGERED CASE STUDIES + DIFF)
             --------------------------------------------------------- */}
          <section
            id="pxWork"
            className="border-t border-dashed border-[#cbd5e1]/60 pt-12"
          >
            <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
              <div>
                <div className="font-mono-code text-[11px] uppercase tracking-widest text-[#2d6b7d]">
                  02 / Selected Work
                </div>
                <h2 className="mt-1 text-[23px] font-semibold tracking-tight">
                  Shipped products &amp; measurable outcomes
                </h2>
              </div>
              <span className="font-mono-code text-[11px] text-[#64748b]">
                Toggle Diff to scrub Wireframe ↔ UI
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {PROJECTS.map((proj) => {
                const isDiff = diffProjId === proj.id;
                return (
                  <article
                    key={proj.id}
                    className={`px-work-card flex flex-col justify-between border p-4 transition-transform duration-200 hover:-translate-y-1 ${
                      windowClosed
                        ? "border-[#334155] bg-[#16202c]/95 shadow-[4px_4px_0_rgba(56,189,248,0.14)]"
                        : "border-[#cbd5e1] bg-white/95 shadow-[4px_4px_0_rgba(45,107,125,0.15)]"
                    }`}
                  >
                    <div>
                      <div className="mb-3 flex items-center justify-between text-[11px]">
                        <span className="font-mono-code font-semibold text-[#2d6b7d]">
                          {proj.num} · {proj.category}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono-code border border-[#2d6b7d]/40 bg-[#2d6b7d]/10 px-2 py-0.5 text-[10px] font-semibold text-[#2d6b7d]">
                            {proj.impact}
                          </span>
                          <button
                            type="button"
                            onClick={() => setDiffProjId(isDiff ? null : proj.id)}
                            className="font-mono-code inline-flex items-center gap-1 border border-[#94a3b8]/50 px-2 py-0.5 text-[10px] transition hover:border-[#2d6b7d] hover:text-[#2d6b7d]"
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
                          className="group block h-48 w-full overflow-hidden border border-[#cbd5e1]/60 bg-black"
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
                          windowClosed ? "text-[#94a3b8]" : "text-[#64748b]"
                        }`}
                      >
                        {proj.subtitle}
                      </p>
                    </div>

                    <div className="mt-3.5 flex items-center justify-between border-t border-dashed border-[#cbd5e1]/50 pt-2.5 font-mono-code text-[11px]">
                      <span className="text-[#64748b]">{proj.role}</span>
                      <button
                        type="button"
                        onClick={() => onOpenProject(proj)}
                        className="inline-flex items-center gap-0.5 font-semibold text-[#2d6b7d] hover:underline"
                      >
                        Read case study <ArrowUpRight size={12} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* ---------------------------------------------------------
              RECOGNITION
             --------------------------------------------------------- */}
          <section
            id="pxRecog"
            className="border-t border-dashed border-[#cbd5e1]/60 pt-12"
          >
            <div className="font-mono-code mb-5 text-[11px] uppercase tracking-widest text-[#2d6b7d]">
              03 / Recognition &amp; Milestones
            </div>

            <div
              className={`divide-y border ${
                windowClosed
                  ? "divide-[#334155] border-[#334155] bg-[#16202c]/85"
                  : "divide-[#e2e8f0] border-[#cbd5e1] bg-white/95"
              }`}
            >
              {RECOGNITION_LIST.map((item) => (
                <div
                  key={item.title}
                  className="px-recog-row flex flex-col justify-between gap-1 px-5 py-3.5 transition hover:bg-[#2d6b7d]/5 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="text-[13.5px] font-semibold">{item.title}</div>
                    <div className="font-mono-code text-[11px] text-[#64748b]">{item.org}</div>
                  </div>
                  <span className="font-mono-code text-[11.5px] font-semibold text-[#2d6b7d]">
                    {item.year}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* ---------------------------------------------------------
              ME — UNSPOOLING 35MM FILMSTRIP + POLAROID STORY CARD
             --------------------------------------------------------- */}
          <section
            id="pxMe"
            className="border-t border-dashed border-[#cbd5e1]/60 pt-12"
          >
            <div className="mb-3 flex items-center justify-end">
              <span className="font-mono-code text-[10.5px] uppercase tracking-widest text-[#64748b]">
                A FEW FRAMES FROM OFF THE CLOCK
              </span>
            </div>

            <div className="px-filmstrip-wrap relative flex flex-col items-start">
              <div className="flex w-full items-center overflow-x-auto pb-2">
                {/* 35mm Film Canister */}
                <div className="flex h-[112px] w-14 shrink-0 flex-col items-center justify-between border-2 border-[#334155] bg-[#e2e8f0] py-2 text-[#1e293b]">
                  <div className="h-2 w-6 bg-[#475569]" />
                  <div className="flex w-10 flex-col gap-1 bg-[#64748b] p-1.5">
                    <span className="h-1 w-4 bg-white" />
                    <span className="h-1 w-6 bg-white" />
                    <span className="h-1 w-3 bg-white" />
                  </div>
                  <div className="h-2 w-8 bg-[#475569]" />
                </div>

                {/* Black Filmstrip Track */}
                <div className="flex flex-1 flex-col justify-between bg-[#1e2124] px-2 py-1.5 shadow-xl">
                  <div className="mb-1.5 flex justify-between gap-2 px-1">
                    {Array.from({ length: 24 }).map((_, i) => (
                      <span
                        key={`ts-${i}`}
                        className={`h-2 w-2.5 shrink-0 ${
                          windowClosed ? "bg-[#0f1722]" : "bg-[#fafbf9]"
                        }`}
                      />
                    ))}
                  </div>

                  <div className="grid min-w-[480px] grid-cols-4 gap-2 px-1">
                    {FILMSTRIP_FRAMES.map((frame, fIdx) => {
                      const isHot = fIdx === activeFrameIdx;
                      return (
                        <button
                          key={frame.id}
                          type="button"
                          onMouseEnter={() => setActiveFrameIdx(fIdx)}
                          onClick={() => setActiveFrameIdx(fIdx)}
                          className={`relative h-[70px] overflow-hidden border transition duration-200 ${
                            isHot
                              ? "scale-[1.04] border-[#fde047] ring-2 ring-[#fde047]/65"
                              : "border-white/15 opacity-85 hover:opacity-100"
                          }`}
                        >
                          <PixelFilmScene scene={frame.scene} />
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-1.5 flex justify-between gap-2 px-1">
                    {Array.from({ length: 24 }).map((_, i) => (
                      <span
                        key={`bs-${i}`}
                        className={`h-2 w-2.5 shrink-0 ${
                          windowClosed ? "bg-[#0f1722]" : "bg-[#fafbf9]"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Jagged Film Leader End */}
                <svg viewBox="0 0 14 112" className="h-[112px] w-3.5 shrink-0" preserveAspectRatio="none">
                  <polygon
                    points="0,0 14,14 0,28 14,42 0,56 14,70 0,84 14,98 0,112"
                    fill="#1e2124"
                  />
                </svg>
              </div>

              <div className="font-mono-code mt-2 flex items-center gap-1.5 text-[11px] text-[#64748b]">
                <span>↖ Hover or click a frame to see the story behind...</span>
              </div>

              {/* Animated Pop-Out Polaroid Card */}
              <div className="mt-5 flex w-full justify-center">
                <div
                  ref={polaroidRef}
                  className="w-[260px] border border-[#cbd5e1] bg-white p-2.5 pb-4 text-[#1e293b] shadow-2xl"
                >
                  <div className="h-40 w-full overflow-hidden border border-[#e2e8f0] bg-[#e0f2fe]">
                    {activeFrame.previewImage ? (
                      <img
                        src={activeFrame.previewImage}
                        alt={activeFrame.category}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <PixelFilmScene scene={activeFrame.scene} />
                    )}
                  </div>
                  <div className="font-mono-code mt-2.5 text-[9.5px] font-semibold tracking-wider text-[#64748b]">
                    {activeFrame.category}
                  </div>
                  <p className="mt-1 text-[12px] leading-snug font-medium text-[#1e293b]">
                    {activeFrame.caption}
                  </p>
                </div>
              </div>
            </div>

            {/* Colophon Metadata Strip */}
            <div className="mt-14 grid grid-cols-1 gap-6 border-t border-[#cbd5e1]/60 pt-7 font-mono-code text-[11.5px] sm:grid-cols-3">
              <div>
                <div className="text-[9.5px] uppercase tracking-widest text-[#64748b]">
                  MADE WITH
                </div>
                <div className="mt-1 font-medium">
                  React, GSAP, Figma &amp; <span className="text-[#2d6b7d]">♥</span>
                </div>
              </div>

              <div>
                <div className="text-[9.5px] uppercase tracking-widest text-[#64748b]">
                  MADE IN
                </div>
                <div className="mt-1">
                  {DESIGNER_INFO.city}, one chai &amp; prototype at a time
                </div>
              </div>

              <div className="flex flex-wrap items-start gap-5 sm:justify-end">
                <button
                  type="button"
                  onClick={() => onCopyText(DESIGNER_INFO.email, "Copied email")}
                  className="hover:text-[#2d6b7d]"
                >
                  Email
                </button>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="hover:text-[#2d6b7d]"
                >
                  Resume
                </button>
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="font-semibold text-[#2d6b7d] hover:underline"
                >
                  Back to top ↑
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* =============================================================
          3. FULL-WIDTH ANIMATED BOTTOM PIXEL WILDFLOWER MEADOW
         ============================================================= */}
      <footer className="pointer-events-none relative mt-4 w-full overflow-hidden">
        <svg
          viewBox="0 0 1200 100"
          className="block h-28 w-full"
          preserveAspectRatio="none"
          shapeRendering="crispEdges"
        >
          <rect x="0" y="58" width="1200" height="32" fill={windowClosed ? "#173025" : "#d9f2b8"} />
          <rect x="0" y="72" width="1200" height="20" fill={windowClosed ? "#214a36" : "#9be068"} />

          {Array.from({ length: 24 }).map((_, i) => {
            const x = 16 + i * 50;
            const palette = ["#f97316", "#ec4899", "#38bdf8", "#fb7185", "#facc15"];
            const col = palette[i % palette.length];
            const stemH = i % 2 === 0 ? 36 : 26;
            const flowerY = 70 - stemH;
            return (
              <g key={`fl-${i}`} className="px-flower-sway">
                <rect x={x + 6} y={flowerY + 8} width="3" height={stemH} fill="#4d9a36" />
                <rect x={x + 2} y={flowerY + 18} width="4" height="3" fill="#65b741" />
                <rect x={x + 9} y={flowerY + 22} width="4" height="3" fill="#65b741" />
                <rect x={x} y={flowerY + 3} width="15" height="9" fill={col} />
                <rect x={x + 3} y={flowerY} width="9" height="15" fill={col} />
                <rect x={x + 6} y={flowerY + 6} width="3" height="3" fill="#fef08a" />
              </g>
            );
          })}

          {/* Night fireflies or daytime floating pollen */}
          {[90, 260, 440, 680, 890, 1080].map((fx, fi) => (
            <rect
              key={`ff-${fi}`}
              x={fx}
              y={34 + (fi % 3) * 8}
              width="4"
              height="4"
              fill={windowClosed ? "#fde047" : "#ffffff"}
              className="px-firefly"
            />
          ))}

          {/* Soil Bottom Row */}
          <rect x="0" y="90" width="1200" height="10" fill="#5c422c" />
          <rect x="30" y="92" width="14" height="3" fill="#7c5b3e" />
          <rect x="220" y="94" width="16" height="3" fill="#47311f" />
          <rect x="520" y="92" width="14" height="3" fill="#7c5b3e" />
          <rect x="810" y="93" width="18" height="3" fill="#47311f" />
          <rect x="1040" y="92" width="12" height="3" fill="#7c5b3e" />
        </svg>
      </footer>
    </div>
  );
}

/**
 * Crisp SVG Pixel-Art Thumbnail Scenes for each 35mm Filmstrip Frame
 */
function PixelFilmScene({ scene }) {
  if (scene === "court") {
    return (
      <svg viewBox="0 0 100 68" className="h-full w-full" shapeRendering="crispEdges">
        <rect width="100" height="68" fill="#1b4332" />
        <rect x="10" y="14" width="80" height="50" fill="#2d6a4f" stroke="#d8f3dc" strokeWidth="2" />
        <line x1="50" y1="14" x2="50" y2="64" stroke="#ffffff" strokeWidth="2" />
        <line x1="10" y1="38" x2="90" y2="38" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="3 2" />
        <rect x="64" y="42" width="6" height="10" fill="#fde047" />
        <rect x="65" y="38" width="4" height="4" fill="#1e293b" />
      </svg>
    );
  }
  if (scene === "camera") {
    return (
      <svg viewBox="0 0 100 68" className="h-full w-full" shapeRendering="crispEdges">
        <rect width="100" height="42" fill="#f2b880" />
        <rect y="42" width="100" height="26" fill="#7dd3fc" />
        <rect x="78" y="10" width="12" height="12" fill="#f97316" />
        <rect x="32" y="22" width="36" height="24" fill="#1e293b" />
        <rect x="44" y="27" width="12" height="12" fill="#bae6fd" />
        <rect x="38" y="18" width="10" height="4" fill="#334155" />
      </svg>
    );
  }
  if (scene === "window") {
    return (
      <svg viewBox="0 0 100 68" className="h-full w-full" shapeRendering="crispEdges">
        <rect width="100" height="68" fill="#cbd5e1" />
        <rect x="28" y="8" width="44" height="52" rx="18" fill="#60a5fa" stroke="#e2e8f0" strokeWidth="4" />
        <rect x="36" y="34" width="24" height="7" fill="#ffffff" />
        <rect x="42" y="30" width="14" height="5" fill="#ffffff" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 68" className="h-full w-full" shapeRendering="crispEdges">
      <rect width="100" height="68" fill="#f6c78c" />
      <rect x="34" y="14" width="32" height="54" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
      <rect x="44" y="28" width="12" height="16" fill="#3b82f6" />
      <rect x="45" y="22" width="10" height="6" fill="#1e293b" />
    </svg>
  );
}
