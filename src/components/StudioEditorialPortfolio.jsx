import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronRight,
  Copy,
  Layers,
  Moon,
  RefreshCw,
  SlidersHorizontal,
  Sparkles,
  Sun
} from "lucide-react";
import BeforeAfterSlider from "./BeforeAfterSlider";
import {
  DESIGNER_INFO,
  EXPERIENCE_LEDGER,
  PROJECTS,
  RECOGNITION_LIST
} from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const SIDE_LAB_ITEMS = [
  {
    id: "rebinge",
    name: "ReBinge Picker",
    tag: "WEB UTILITY · 2026",
    desc: "Kills decision fatigue by shuffling curated sitcom episodes & 15-min creative breaks.",
    badge: "Interactive"
  },
  {
    id: "clipt",
    name: "Clipt Tray",
    tag: "DESIGN UTILITY · 2025",
    desc: "Zero-friction snippet tray for CSS shadows, cubic-beziers, and semantic color tokens.",
    badge: "Copy Tool"
  },
  {
    id: "archives",
    name: "Craft Archive",
    tag: "CURATED HUB · 2025",
    desc: "Pocket library of interaction principles, essays, and micro-UX benchmarks.",
    badge: "Library"
  },
  {
    id: "contrast",
    name: "Token Check",
    tag: "A11Y HELPER · 2024",
    desc: "Instant surface pairing verifier ensuring WCAG AA/AAA legibility across themes.",
    badge: "Live Swatch"
  }
];

const SHUFFLE_PICKS = [
  "The Office · S02E12 — The Injury (22m)",
  "Brooklyn 99 · S05E14 — The Box (21m)",
  "Walk outside without phone · Reset focus (15m)",
  "Sketch 3 micro-states on paper before Figma (10m)",
  "Modern Family · S01E09 — Fizbo (22m)"
];

const DESIGN_NOTES = [
  {
    id: "progressive-kyc",
    date: "Feb 2026",
    read: "4 min read",
    title: "Why progressive disclosure beats 6-step onboarding walls",
    tldr: [
      "Let users experience the core value canvas before asking for documents.",
      "Split heavy verification into contextual checkpoints right before money movement.",
      "Cut first-session drop-offs by 34% on FinPay mobile."
    ]
  },
  {
    id: "design-engineer-gap",
    date: "Nov 2025",
    read: "5 min read",
    title: "Prototyping motion in living React instead of static Figma noodles",
    tldr: [
      "Real spring physics and keyboard shortcuts expose edge cases static frames hide.",
      "Syncing 1:1 Tailwind & Figma semantic variables removes redline guesswork.",
      "Engineers ship 40% faster when interactive specs live in code."
    ]
  },
  {
    id: "calm-ai-ux",
    date: "Aug 2025",
    read: "3 min read",
    title: "Designing AI workflows without chatbox bloat",
    tldr: [
      "Default to Command-K inline triggers where users already look — not blank prompts.",
      "Show structured confidence previews and instant undo instead of black-box magic.",
      "Keep latency transparent with subtle skeleton states."
    ]
  }
];

/**
 * Minimalist Modern Product Designer & Design Engineer Portfolio:
 * Inspired by clean obsidian/alabaster designer portfolios (gowthamoleti-style
 * clarity, structured editorial typography, high-impact case studies with live
 * Wireframe Diff, an interactive Side Projects & Micro-Apps Lab, clean About Me
 * with monochrome-to-color hover portrait, expandable Design Notes, and live clock.
 */
export default function StudioEditorialPortfolio({
  isDark,
  onToggleTheme,
  onOpenProject,
  onOpenResume,
  onCopyText
}) {
  const [activeNav, setActiveNav] = useState("hero");
  const [diffProjId, setDiffProjId] = useState(null);
  const [activeLabId, setActiveLabId] = useState("rebinge");
  const [shuffleIdx, setShuffleIdx] = useState(0);
  const [swatchDark, setSwatchDark] = useState(true);
  const [openNoteId, setOpenNoteId] = useState("progressive-kyc");
  const [copiedId, setCopiedId] = useState(null);
  const [clockText, setClockText] = useState("");

  const rootRef = useRef(null);

  // Live IST Clock in Header/Footer
  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        setClockText(
          now.toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
            timeZone: "Asia/Kolkata"
          })
        );
      } catch {
        setClockText("IST");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  // GSAP Entrance & ScrollTrigger Choreography
  useEffect(() => {
    if (!rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".ed-hero-stagger", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out"
      });

      gsap.utils.toArray(".ed-reveal").forEach((el) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
          y: 22,
          opacity: 0,
          duration: 0.58,
          ease: "power3.out"
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  // Scroll-Spy for Sticky Pill Nav
  useEffect(() => {
    const ids = ["hero", "work", "lab", "about", "notes"];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveNav(entry.target.id);
        });
      },
      { rootMargin: "-25% 0px -58% 0px", threshold: 0.04 }
    );
    ids.forEach((id) => {
      const node = document.getElementById(id);
      if (node) obs.observe(node);
    });
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id) => {
    setActiveNav(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleQuickCopy = (text, label, idKey) => {
    onCopyText(text, label);
    setCopiedId(idKey);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div
      ref={rootRef}
      className={`relative min-h-screen w-full transition-colors duration-300 ${
        isDark ? "bg-[#09090b] text-[#f4f4f5]" : "bg-[#fafaf9] text-[#18181b]"
      }`}
    >
      {/* Subtle Ambient Radial Studio Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px] opacity-60"
        style={{
          background: isDark
            ? "radial-gradient(60% 55% at 50% 0%, rgba(255, 92, 53, 0.11) 0%, rgba(9, 9, 11, 0) 100%)"
            : "radial-gradient(60% 55% at 50% 0%, rgba(255, 92, 53, 0.08) 0%, rgba(250, 250, 249, 0) 100%)"
        }}
      />

      {/* =============================================================
          1. FLOATING MINIMAL FROSTED NAVBAR PILL
         ============================================================= */}
      <header className="sticky top-4 z-40 px-4 sm:px-6">
        <div
          className={`mx-auto flex max-w-3xl items-center justify-between rounded-full border px-3.5 py-2 backdrop-blur-md transition ${
            isDark
              ? "border-white/10 bg-[#121215]/85 shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
              : "border-black/10 bg-white/85 shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
          }`}
        >
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2.5 text-left"
          >
            <img
              src="/about-portrait.jpg"
              alt={DESIGNER_INFO.name}
              className="h-7 w-7 rounded-full object-cover ring-1 ring-white/20"
            />
            <span className="text-[13px] font-semibold tracking-tight">
              {DESIGNER_INFO.name.split(" ")[0]}
            </span>
          </button>

          <nav className="hidden items-center gap-1 sm:flex">
            {[
              { id: "work", label: "Work" },
              { id: "lab", label: "Side Lab" },
              { id: "about", label: "About" },
              { id: "notes", label: "Notes" }
            ].map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`rounded-full px-3 py-1 text-[12.5px] font-medium transition ${
                    active
                      ? isDark
                        ? "bg-white text-[#09090b]"
                        : "bg-[#18181b] text-white"
                      : "text-[var(--ui-muted)] hover:text-[var(--ui-text)]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle dark or light theme"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--ui-border)] text-[var(--ui-muted)] transition hover:text-[var(--ui-text)]"
            >
              {isDark ? <Sun size={14} /> : <Moon size={14} />}
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="rounded-full bg-[#ff5c35] px-3.5 py-1.5 text-[12px] font-semibold text-white transition hover:brightness-110"
            >
              Resume
            </button>
          </div>
        </div>
      </header>

      {/* =============================================================
          MAIN EDITORIAL CANVAS
         ============================================================= */}
      <main className="relative z-10 mx-auto max-w-4xl px-5 pt-14 pb-24 sm:px-8 sm:pt-20">
        {/* ---------------------------------------------------------
            01 · HERO SECTION
           --------------------------------------------------------- */}
        <section id="hero" className="pb-20">
          <div className="ed-hero-stagger mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[var(--ui-border)] bg-[var(--ui-bg)]/80 px-3.5 py-1 text-[12px]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#22c55e]" />
            <span className="font-medium">Available for 2026 Product Roles</span>
            <span className="font-mono-code text-[11px] text-[var(--ui-muted)]">
              · {DESIGNER_INFO.city}, IN {clockText ? `· ${clockText}` : ""}
            </span>
          </div>

          <h1 className="ed-hero-stagger max-w-3xl text-[34px] leading-[1.12] font-semibold tracking-[-0.03em] sm:text-[52px]">
            Product Designer crafting{" "}
            <span className="font-display-bento font-normal italic text-[#ff5c35]">
              clear interfaces
            </span>{" "}
            for scale, prototyping{" "}
            <span className="font-display-bento font-normal italic">with AI,</span> and shipping in
            code.
          </h1>

          <p className="ed-hero-stagger mt-6 max-w-2xl text-[15.5px] leading-relaxed text-[var(--ui-muted)] sm:text-[16.5px]">
            I’m <span className="font-medium text-[var(--ui-text)]">{DESIGNER_INFO.name}</span> —{" "}
            {DESIGNER_INFO.currentRole} at{" "}
            <span className="font-medium text-[var(--ui-text)]">
              {DESIGNER_INFO.currentCompany}
            </span>
            . Previously shaped mobile FinTech onboarding (+34%) at FinPay. I bridge system
            thinking in Figma with 60fps React &amp; GSAP craft.
          </p>

          <div className="ed-hero-stagger mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo("work")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold transition ${
                isDark
                  ? "bg-white text-[#09090b] hover:bg-[#e4e4e7]"
                  : "bg-[#18181b] text-white hover:bg-[#27272a]"
              }`}
            >
              Selected Work
              <ArrowDown size={14} />
            </button>

            <button
              type="button"
              onClick={() => handleQuickCopy(DESIGNER_INFO.email, "Copied email", "hero-email")}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--ui-border)] bg-[var(--ui-bg)] px-4 py-2.5 font-mono-code text-[12px] transition hover:border-[#ff5c35]"
            >
              {copiedId === "hero-email" ? (
                <>
                  <Check size={13} className="text-[#22c55e]" /> Copied!
                </>
              ) : (
                <>
                  <Copy size={13} className="text-[var(--ui-muted)]" /> {DESIGNER_INFO.email}
                </>
              )}
            </button>
          </div>
        </section>

        {/* ---------------------------------------------------------
            02 · SELECTED CASE STUDIES (CLEAN ARCHITECTURAL ROWS)
           --------------------------------------------------------- */}
        <section id="work" className="border-t border-[var(--ui-border)] pt-16">
          <div className="ed-reveal mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono-code text-[11px] uppercase tracking-widest text-[#ff5c35]">
                01 / Selected Work
              </span>
              <h2 className="mt-1.5 text-[26px] font-semibold tracking-tight sm:text-[30px]">
                Shipped products &amp; measurable craft
              </h2>
            </div>
            <span className="font-mono-code text-[11.5px] text-[var(--ui-muted)]">
              Toggle Diff on any card for Wireframe ↔ UI
            </span>
          </div>

          <div className="space-y-8">
            {PROJECTS.map((proj) => {
              const isDiff = diffProjId === proj.id;
              return (
                <article
                  key={proj.id}
                  className="ed-reveal group grid grid-cols-1 gap-6 rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-bg)] p-4 transition duration-300 hover:border-[#ff5c35]/50 sm:p-5 md:grid-cols-12 md:items-center"
                >
                  {/* Visual Showcase / Diff */}
                  <div className="md:col-span-6">
                    {isDiff ? (
                      <BeforeAfterSlider
                        project={proj}
                        heightClass="h-56 sm:h-64"
                        fullColor={true}
                        hideHeader={true}
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenProject(proj)}
                        className="block h-56 w-full overflow-hidden rounded-xl border border-[var(--ui-border)] bg-black sm:h-64"
                      >
                        <img
                          src={proj.image}
                          alt={proj.title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                        />
                      </button>
                    )}
                  </div>

                  {/* Case Study Details */}
                  <div className="flex flex-col justify-between md:col-span-6 md:pl-2">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-code text-[11px] text-[var(--ui-muted)]">
                          {proj.num} · {proj.category} · {proj.year}
                        </span>
                        <span className="font-mono-code rounded-full border border-[#22c55e]/35 bg-[#22c55e]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#22c55e]">
                          {proj.impact}
                        </span>
                      </div>

                      <h3 className="mt-3 text-[20px] font-semibold tracking-tight sm:text-[22px]">
                        {proj.title}
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--ui-muted)]">
                        {proj.subtitle}
                      </p>

                      <div className="mt-3.5 rounded-xl border border-dashed border-[var(--ui-border)] px-3.5 py-2.5 text-[12.5px] leading-relaxed text-[var(--ui-muted)]">
                        <span className="font-semibold text-[var(--ui-text)]">Outcome: </span>
                        {proj.impactText}
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--ui-border)] pt-3.5">
                      <button
                        type="button"
                        onClick={() => setDiffProjId(isDiff ? null : proj.id)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ui-border)] px-3 py-1 font-mono-code text-[11px] transition hover:bg-[var(--ui-hover)]"
                      >
                        <SlidersHorizontal size={11} />
                        {isDiff ? "Final UI" : "Wireframe Diff"}
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenProject(proj)}
                        className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#ff5c35] transition hover:gap-1.5"
                      >
                        Read Case Study <ArrowUpRight size={15} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ---------------------------------------------------------
            03 · SIDE PROJECTS & INTERACTIVE MICRO-APPS LAB
           --------------------------------------------------------- */}
        <section id="lab" className="border-t border-[var(--ui-border)] pt-16">
          <div className="ed-reveal mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono-code text-[11px] uppercase tracking-widest text-[#ff5c35]">
                02 / Side Lab &amp; Utilities
              </span>
              <h2 className="mt-1.5 text-[26px] font-semibold tracking-tight sm:text-[30px]">
                Small apps, tools &amp; playful builds
              </h2>
            </div>
            <span className="font-mono-code text-[11.5px] text-[var(--ui-muted)]">
              Click any card to test its live micro-widget
            </span>
          </div>

          <div className="ed-reveal grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {SIDE_LAB_ITEMS.map((item) => {
              const active = activeLabId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveLabId(item.id)}
                  className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                    active
                      ? "border-[#ff5c35] bg-[#ff5c35]/8"
                      : "border-[var(--ui-border)] bg-[var(--ui-bg)] hover:border-[var(--ui-muted)]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-code text-[9.5px] text-[var(--ui-muted)]">
                        {item.tag}
                      </span>
                      <Sparkles
                        size={12}
                        className={active ? "text-[#ff5c35]" : "text-[var(--ui-muted)]"}
                      />
                    </div>
                    <h3 className="mt-2 text-[15px] font-semibold">{item.name}</h3>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-[var(--ui-muted)]">
                      {item.desc}
                    </p>
                  </div>
                  <div className="mt-3 font-mono-code text-[10.5px] font-medium text-[#ff5c35]">
                    {active ? "Active Preview ↓" : item.badge}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Live Micro-Widget Stage for Selected Side App */}
          <div className="ed-reveal mt-4 rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-bg)] p-5">
            {activeLabId === "rebinge" && (
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <div className="font-mono-code text-[10.5px] text-[#ff5c35]">
                    LIVE DEMO · REBINGE SHUFFLER
                  </div>
                  <div className="mt-1 text-[16px] font-semibold">
                    {SHUFFLE_PICKS[shuffleIdx]}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShuffleIdx((i) => (i + 1) % SHUFFLE_PICKS.length)}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#ff5c35] px-4 py-2 text-[12px] font-semibold text-white transition hover:brightness-110"
                >
                  <RefreshCw size={13} />
                  Shuffle Pick
                </button>
              </div>
            )}

            {activeLabId === "clipt" && (
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <div className="font-mono-code text-[10.5px] text-[#ff5c35]">
                    LIVE DEMO · CLIPT SNIPPET TRAY
                  </div>
                  <code className="font-mono-code mt-1 block text-[12.5px] text-[var(--ui-muted)]">
                    cubic-bezier(0.22, 1, 0.36, 1) · Spring Crisp Ease
                  </code>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleQuickCopy("cubic-bezier(0.22, 1, 0.36, 1)", "Copied easing curve", "clipt")
                  }
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--ui-border)] px-4 py-2 font-mono-code text-[11.5px] hover:border-[#ff5c35]"
                >
                  {copiedId === "clipt" ? <Check size={13} /> : <Copy size={13} />}
                  Copy CSS Curve
                </button>
              </div>
            )}

            {activeLabId === "archives" && (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-mono-code text-[10.5px] text-[#ff5c35]">
                    BOOKMARKED PRINCIPLES · CRAFT ARCHIVE
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-2">
                    {[
                      "Dieter Rams: Less, but better",
                      "8pt Spatial Rhythm",
                      "Zero-Latency Feedback",
                      "Progressive Verification"
                    ].map((pr) => (
                      <span
                        key={pr}
                        className="rounded-full border border-[var(--ui-border)] px-3 py-1 text-[11.5px]"
                      >
                        {pr}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeLabId === "contrast" && (
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div
                  className={`flex flex-1 items-center justify-between rounded-xl border px-4 py-3 transition ${
                    swatchDark
                      ? "border-white/15 bg-[#09090b] text-white"
                      : "border-black/15 bg-[#fafaf9] text-[#18181b]"
                  }`}
                >
                  <div>
                    <div className="text-[13px] font-semibold">
                      #FF5C35 Accent + Neutral Surface
                    </div>
                    <div className="font-mono-code text-[11px] opacity-75">
                      {swatchDark ? "Obsidian 19.2:1 Ink Contrast" : "Alabaster 17.8:1 Ink Contrast"}
                    </div>
                  </div>
                  <span className="font-mono-code rounded bg-[#22c55e]/20 px-2 py-0.5 text-[10px] font-bold text-[#22c55e]">
                    WCAG AAA
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSwatchDark((s) => !s)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--ui-border)] px-4 py-2 text-[12px] font-medium hover:border-[#ff5c35]"
                >
                  <Layers size={13} />
                  Flip Surface
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ---------------------------------------------------------
            04 · ABOUT ME + FRAMED PORTRAIT & EXPERIENCE LEDGER
           --------------------------------------------------------- */}
        <section id="about" className="border-t border-[var(--ui-border)] pt-16">
          <div className="ed-reveal grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
            {/* Editorial Studio Portrait (Monochrome to Full-Color on Hover) */}
            <div className="md:col-span-5">
              <div className="group relative mx-auto max-w-[320px] overflow-hidden rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-bg)] p-2">
                <div className="relative aspect-square overflow-hidden rounded-xl">
                  <img
                    src="/about-portrait.jpg"
                    alt={DESIGNER_INFO.name}
                    className="h-full w-full object-cover grayscale transition duration-500 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/75 to-transparent px-3.5 pt-8 pb-3 text-white">
                    <span className="text-[12px] font-semibold">{DESIGNER_INFO.name}</span>
                    <span className="font-mono-code text-[10px] opacity-80">
                      {DESIGNER_INFO.city}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bio & Experience Timeline */}
            <div className="md:col-span-7">
              <span className="font-mono-code text-[11px] uppercase tracking-widest text-[#ff5c35]">
                03 / About &amp; Journey
              </span>
              <h2 className="mt-1.5 text-[26px] font-semibold tracking-tight">
                Designer by training, builder by habit.
              </h2>
              <p className="mt-3.5 text-[14px] leading-relaxed text-[var(--ui-muted)]">
                Graduated from <span className="font-medium text-[var(--ui-text)]">NID Ahmedabad</span>{" "}
                and spent the last few years obsessing over onboarding clarity, tokenized design
                systems, and interactive code prototypes.
              </p>

              <div className="mt-5 divide-y divide-[var(--ui-border)] rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-bg)]">
                {EXPERIENCE_LEDGER.map((exp) => (
                  <div
                    key={`${exp.company}-${exp.period}`}
                    className="flex flex-col justify-between gap-1 px-4 py-3 sm:flex-row sm:items-center"
                  >
                    <div>
                      <span className="text-[13.5px] font-semibold">{exp.role}</span>
                      <span className="text-[13px] text-[var(--ui-muted)]"> · {exp.company}</span>
                      <div className="font-mono-code text-[11px] text-[var(--ui-muted)]">
                        {exp.scope}
                      </div>
                    </div>
                    <span className="font-mono-code shrink-0 text-[11px] text-[#ff5c35]">
                      {exp.period}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------
            05 · DESIGN NOTES (EXPANDABLE ESSAYS) + RECOGNITION
           --------------------------------------------------------- */}
        <section id="notes" className="border-t border-[var(--ui-border)] pt-16">
          <div className="ed-reveal grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Expandable Writing Ledger */}
            <div className="lg:col-span-7">
              <span className="font-mono-code text-[11px] uppercase tracking-widest text-[#ff5c35]">
                04 / Field Notes
              </span>
              <h2 className="mt-1.5 mb-5 text-[24px] font-semibold tracking-tight">
                Notes on product craft
              </h2>

              <div className="divide-y divide-[var(--ui-border)] rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-bg)]">
                {DESIGN_NOTES.map((note) => {
                  const open = openNoteId === note.id;
                  return (
                    <div key={note.id} className="px-4 py-3.5">
                      <button
                        type="button"
                        onClick={() => setOpenNoteId(open ? null : note.id)}
                        className="flex w-full items-start justify-between gap-3 text-left"
                      >
                        <div>
                          <div className="font-mono-code text-[10.5px] text-[var(--ui-muted)]">
                            {note.date} · {note.read}
                          </div>
                          <div className="mt-1 text-[14.5px] font-semibold">{note.title}</div>
                        </div>
                        <ChevronRight
                          size={16}
                          className={`mt-2 shrink-0 text-[var(--ui-muted)] transition-transform ${
                            open ? "rotate-90 text-[#ff5c35]" : ""
                          }`}
                        />
                      </button>

                      {open && (
                        <ul className="mt-3 space-y-1.5 border-t border-dashed border-[var(--ui-border)] pt-3 text-[12.5px] text-[var(--ui-muted)]">
                          {note.tldr.map((pt) => (
                            <li key={pt} className="flex gap-2">
                              <span className="text-[#ff5c35]">•</span>
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recognition */}
            <div className="lg:col-span-5">
              <span className="font-mono-code text-[11px] uppercase tracking-widest text-[#ff5c35]">
                Recognition
              </span>
              <h2 className="mt-1.5 mb-5 text-[24px] font-semibold tracking-tight">
                Highlights
              </h2>

              <div className="space-y-2.5">
                {RECOGNITION_LIST.map((rec) => (
                  <div
                    key={rec.title}
                    className="rounded-xl border border-[var(--ui-border)] bg-[var(--ui-bg)] px-4 py-3"
                  >
                    <div className="flex items-center justify-between font-mono-code text-[10.5px] text-[var(--ui-muted)]">
                      <span>{rec.org}</span>
                      <span>{rec.year}</span>
                    </div>
                    <div className="mt-1 text-[13px] font-medium">{rec.title}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------
            06 · EDITORIAL STUDIO FOOTER
           --------------------------------------------------------- */}
        <footer className="ed-reveal mt-20 border-t border-[var(--ui-border)] pt-12">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-code text-[11px] text-[#ff5c35]">LET’S COLLABORATE</span>
              <h2 className="mt-1.5 text-[24px] font-semibold tracking-tight sm:text-[28px]">
                Have an idea worth shipping?
              </h2>
              <button
                type="button"
                onClick={() => handleQuickCopy(DESIGNER_INFO.email, "Copied email", "foot-email")}
                className="mt-2 inline-flex items-center gap-2 font-mono-code text-[14px] text-[var(--ui-muted)] transition hover:text-[#ff5c35]"
              >
                {DESIGNER_INFO.email}
                {copiedId === "foot-email" ? (
                  <Check size={14} className="text-[#22c55e]" />
                ) : (
                  <Copy size={13} />
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[13px] text-[var(--ui-muted)]">
              <button type="button" onClick={onOpenResume} className="hover:text-[var(--ui-text)]">
                Resume
              </button>
              <button
                type="button"
                onClick={() => handleQuickCopy(DESIGNER_INFO.phone, "Copied phone", "foot-phone")}
                className="hover:text-[var(--ui-text)]"
              >
                Phone
              </button>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="font-mono-code text-[#ff5c35] hover:underline"
              >
                Back to top ↑
              </button>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-2 font-mono-code text-[11px] text-[var(--ui-muted)]">
            <span>
              © {new Date().getFullYear()} {DESIGNER_INFO.name} · Crafted in React, Tailwind &amp;
              GSAP
            </span>
            <span>{DESIGNER_INFO.city}, India</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
