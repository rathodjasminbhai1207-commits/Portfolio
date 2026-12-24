import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Award,
  Check,
  Copy,
  Eye,
  FileText,
  Mail,
  Menu,
  Moon,
  Phone,
  Sliders,
  Sparkles,
  Sun,
  X
} from "lucide-react";
import BeforeAfterSlider from "./BeforeAfterSlider";
import {
  CRAFT_METRICS,
  DESIGNER_INFO,
  EXPERIENCE_LEDGER,
  PROJECTS,
  RECOGNITION_LIST,
  THINKING_STEPS
} from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const TRAIL_SOURCES = [
  { src: "/projects/finpay.jpg", tag: "01 · FINPAY" },
  { src: "/projects/pulse.jpg", tag: "02 · PULSE" },
  { src: "/projects/aura.jpg", tag: "03 · AURA" },
  { src: "/projects/nomad.jpg", tag: "04 · NOMAD" },
  { src: "/about-portrait.jpg", tag: "ATELIER" }
];

const TICKER_WORDS = [
  "KINETIC EDITORIAL",
  "DESIGN SYSTEMS",
  "AGENTIC AI UX",
  "0 → 1 FINTECH",
  "DESIGN ENGINEER",
  "AHMEDABAD · INDIA"
];

const PROJECT_MOODS = {
  finpay: "#E6482E",
  pulse: "#2563EB",
  aura: "#10B981",
  nomad: "#D97706"
};

const MENU_LINKS = [
  { num: "01", label: "Work Reel", target: "work-reel", preview: "/projects/finpay.jpg", sub: "Horizontal case spreads" },
  { num: "02", label: "Archive Index", target: "index-archive", preview: "/projects/pulse.jpg", sub: "Filterable ledger & preview" },
  { num: "03", label: "Atelier & Craft", target: "atelier", preview: "/about-portrait.jpg", sub: "Bio, thinking spine & stack" },
  { num: "04", label: "Contact", target: "contact", preview: "/projects/nomad.jpg", sub: "Let’s build something memorable" }
];

/**
 * Tactile Magnetic Wrapper that subtly pulls interactive buttons toward cursor.
 */
function MagneticWrap({ children, strength = 0.28, className = "" }) {
  const wrapRef = useRef(null);

  const onMove = (e) => {
    const el = wrapRef.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    gsap.to(el, { x: dx, y: dy, duration: 0.35, ease: "power3.out" });
  };

  const onLeave = () => {
    const el = wrapRef.current;
    if (!el) return;
    gsap.to(el, { x: 0, y: 0, duration: 0.55, ease: "elastic.out(1, 0.45)" });
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Rotating Circular Editorial Seal for Hero & Reel.
 */
function RotatingCraftSeal({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-cursor="SCROLL"
      aria-label="Scroll to selected work reel"
      className="group relative flex h-24 w-24 items-center justify-center rounded-full border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/70 transition-colors hover:border-[#E6482E]"
    >
      <svg
        viewBox="0 0 100 100"
        className="ed-spin-slow h-20 w-20 text-[var(--ui-muted)] transition-colors group-hover:text-[#E6482E]"
      >
        <defs>
          <path
            id="edSealCircle"
            d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
          />
        </defs>
        <text className="fill-current font-mono-code text-[8.5px] font-semibold uppercase tracking-[0.22em]">
          <textPath href="#edSealCircle" startOffset="0%">
            EXPLORE REEL • 60FPS CRAFT • DESIGN SYSTEMS •
          </textPath>
        </text>
      </svg>
      <ArrowDown className="absolute h-4 w-4 text-[var(--ui-text)] transition-transform duration-300 group-hover:translate-y-1 group-hover:text-[#E6482E]" />
    </button>
  );
}

/**
 * Interactive Spotlight Lens Portrait inside Atelier section.
 */
function AtelierSpotlightPortrait() {
  const frameRef = useRef(null);
  const [spot, setSpot] = useState({ x: 50, y: 40, active: false });
  const [lockedColor, setLockedColor] = useState(false);

  const onMove = (e) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true
    });
  };

  return (
    <div
      ref={frameRef}
      data-cursor="LENS"
      onPointerMove={onMove}
      onPointerLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
      onClick={() => setLockedColor((prev) => !prev)}
      className="group relative cursor-crosshair overflow-hidden border border-[var(--ui-border)] bg-[#0B0B0D]"
    >
      {/* Stylized Monochrome Print Layer */}
      <img
        src="/about-portrait.jpg"
        alt={`${DESIGNER_INFO.name} monochrome print`}
        className="ed-portrait-curtain h-[420px] w-full object-cover object-top grayscale contrast-125 brightness-90 sm:h-[520px]"
      />

      {/* Full-Color Reveal Lens */}
      <img
        src="/about-portrait.jpg"
        alt={DESIGNER_INFO.name}
        style={{
          clipPath: lockedColor
            ? "circle(135% at 50% 50%)"
            : `circle(${spot.active ? "125px" : "0px"} at ${spot.x}% ${spot.y}%)`,
          transition:
            spot.active && !lockedColor ? "none" : "clip-path 420ms cubic-bezier(0.22, 1, 0.36, 1)"
        }}
        className="pointer-events-none absolute inset-0 h-[420px] w-full object-cover object-top sm:h-[520px]"
      />

      {/* Subtle Lens Aperture Ring */}
      {spot.active && !lockedColor && (
        <div
          aria-hidden="true"
          style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
          className="pointer-events-none absolute h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#E6482E]/80 shadow-[0_0_50px_rgba(230,72,46,0.28)]"
        />
      )}

      <div className="pointer-events-none absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2">
        <span className="font-mono-code bg-black/80 px-3 py-1.5 text-[10px] uppercase tracking-widest text-white backdrop-blur-sm">
          {lockedColor ? "Studio Color Locked · Click Reset" : "Move Spotlight · Click to Lock"}
        </span>
        <span className="font-mono-code flex items-center gap-1 bg-[#E6482E] px-2.5 py-1.5 text-[10px] font-bold uppercase text-white">
          <Eye className="h-3 w-3" />
          <span>LENS</span>
        </span>
      </div>
    </div>
  );
}

export default function AwwwardsEditorialPortfolio({
  isDark,
  onToggleTheme,
  onOpenProject,
  onOpenResume,
  onCopyText
}) {
  const rootRef = useRef(null);
  const progressBarRef = useRef(null);
  const customCursorRef = useRef(null);
  const cursorLabelRef = useRef(null);

  // Horizontal gallery & scrollTrigger ref for direct chapter jumps
  const pinSectionRef = useRef(null);
  const trackRef = useRef(null);
  const horizScrollTriggerRef = useRef(null);

  // Hover floating preview card ref (Archive Index)
  const floatingPreviewRef = useRef(null);

  // Cursor Image Trail pool inside Hero
  const heroRef = useRef(null);
  const lastTrailPos = useRef({ x: 0, y: 0, idx: 0, uid: 0 });
  const [trailItems, setTrailItems] = useState([]);

  const [preloaderDone, setPreloaderDone] = useState(false);
  const [loadPct, setLoadPct] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuHoverIdx, setMenuHoverIdx] = useState(0);

  const [galleryProgress, setGalleryProgress] = useState(0);
  const [activeSpreadIdx, setActiveSpreadIdx] = useState(0);
  const [diffOpenMap, setDiffOpenMap] = useState({});
  const [hoveredProject, setHoveredProject] = useState(null);
  const [archiveFilter, setArchiveFilter] = useState("ALL");
  const [activeProcessIdx, setActiveProcessIdx] = useState(0);
  const [istTime, setIstTime] = useState("");
  const [copiedField, setCopiedField] = useState("");

  const activeMoodColor = PROJECT_MOODS[PROJECTS[activeSpreadIdx]?.id] || "#E6482E";

  const categories = useMemo(
    () => ["ALL", ...Array.from(new Set(PROJECTS.map((p) => p.category)))],
    []
  );

  const filteredProjects = useMemo(
    () =>
      archiveFilter === "ALL"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === archiveFilter),
    [archiveFilter]
  );

  // Live Ahmedabad IST clock
  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime("IST");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 15000);
    return () => window.clearInterval(timer);
  }, []);

  // Fast Kinetic Preloader Curtain (00 -> 100)
  useEffect(() => {
    const obj = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => setPreloaderDone(true)
    });
    tl.to(obj, {
      val: 100,
      duration: 0.72,
      ease: "power2.out",
      onUpdate: () => setLoadPct(Math.round(obj.val))
    }).to(".ed-preloader", {
      yPercent: -100,
      duration: 0.68,
      ease: "power4.inOut"
    });

    return () => tl.kill();
  }, []);

  // Lock body scroll when Menu curtain is open
  useEffect(() => {
    if (!menuOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  // Desktop Custom Morphing Cursor + Archive Index Floating Preview
  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    if (!mq.matches) return undefined;

    let mx = -200;
    let my = -200;
    let cx = -200;
    let cy = -200;
    let px = -200;
    let py = -200;
    let animId = 0;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      const cursorTarget = e.target?.closest?.("[data-cursor]");
      if (cursorLabelRef.current) {
        cursorLabelRef.current.textContent = cursorTarget?.getAttribute("data-cursor") || "";
      }
      if (customCursorRef.current) {
        if (cursorTarget) {
          customCursorRef.current.classList.add("ed-cursor-active");
        } else {
          customCursorRef.current.classList.remove("ed-cursor-active");
        }
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });

    const tick = () => {
      cx += (mx - cx) * 0.22;
      cy += (my - cy) * 0.22;
      px += (mx - px) * 0.13;
      py += (my - py) * 0.13;

      if (customCursorRef.current) {
        customCursorRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      }
      if (floatingPreviewRef.current) {
        const rot = Math.max(-10, Math.min(10, (mx - px) * 0.32));
        floatingPreviewRef.current.style.transform = `translate3d(${px + 28}px, ${py - 115}px, 0) rotate(${rot.toFixed(1)}deg)`;
      }

      animId = window.requestAnimationFrame(tick);
    };

    animId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  // GSAP Entrance, Horizontal Scroll Pin + Inner containerAnimation Parallax, Portrait & Bars
  useEffect(() => {
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      gsap.from(".ed-hero-line", {
        yPercent: 110,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        delay: 0.88,
        ease: "power4.out",
        clearProps: "transform,opacity"
      });

      // Top Progress Bar
      ScrollTrigger.create({
        trigger: rootRef.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${self.progress})`;
          }
        }
      });

      // Hero headline subtle scrub parallax
      gsap.to(".ed-drift-left", {
        xPercent: -7,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });
      gsap.to(".ed-drift-right", {
        xPercent: 7,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });

      // Desktop Horizontal Scroll-Jack Gallery with Inner Cinema Parallax
      mm.add("(min-width: 768px)", () => {
        const track = trackRef.current;
        const container = pinSectionRef.current;
        if (!track || !container) return;

        const skewSetter = gsap.quickTo(".ed-spread-card", "skewX", {
          duration: 0.32,
          ease: "power3"
        });
        const clampSkew = gsap.utils.clamp(-3.8, 3.8);

        const horizTween = gsap.to(track, {
          x: () => -(track.scrollWidth - window.innerWidth),
          ease: "none",
          scrollTrigger: {
            trigger: container,
            pin: true,
            scrub: 0.9,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            end: () => `+=${Math.max(600, track.scrollWidth - window.innerWidth)}`,
            onUpdate: (self) => {
              setGalleryProgress(self.progress);
              // Map 0..1 cleanly across spreads (skip intro panel slightly)
              const adjusted = Math.max(0, (self.progress - 0.12) / 0.88);
              const idx = Math.min(
                PROJECTS.length - 1,
                Math.max(0, Math.floor(adjusted * PROJECTS.length))
              );
              setActiveSpreadIdx(idx);
              skewSetter(clampSkew(self.getVelocity() / -360));
            },
            onScrubComplete: () => skewSetter(0)
          }
        });

        horizScrollTriggerRef.current = horizTween.scrollTrigger;

        // Inner Cinema Frame Image Parallax scrubbed by containerAnimation
        gsap.utils.toArray(".ed-parallax-img").forEach((imgEl) => {
          gsap.fromTo(
            imgEl,
            { xPercent: -7, scale: 1.12 },
            {
              xPercent: 7,
              scale: 1.12,
              ease: "none",
              scrollTrigger: {
                trigger: imgEl.closest(".ed-spread-card"),
                containerAnimation: horizTween,
                start: "left right",
                end: "right left",
                scrub: true
              }
            }
          );
        });
      });

      // Portrait Curtain Reveal
      gsap.fromTo(
        ".ed-portrait-curtain",
        { clipPath: "inset(12% 0% 12% 0%)", scale: 1.1 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".ed-portrait-wrap",
            start: "top 80%",
            once: true
          }
        }
      );

      // Atelier Craft Metric Bars Animate In
      gsap.utils.toArray(".ed-craft-bar").forEach((barEl) => {
        const targetVal = barEl.getAttribute("data-val") || "80";
        gsap.fromTo(
          barEl,
          { width: "0%" },
          {
            width: `${targetVal}%`,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: barEl,
              start: "top 90%",
              once: true
            }
          }
        );
      });

      // Atelier Rows Stagger
      gsap.from(".ed-stagger-row", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "#atelier",
          start: "top 78%",
          once: true
        }
      });
    }, rootRef);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 350);
    document.fonts?.ready?.then(() => ScrollTrigger.refresh());

    return () => {
      horizScrollTriggerRef.current = null;
      window.clearTimeout(refreshId);
      mm.revert();
      ctx.revert();
    };
  }, []);

  // Spawn Cursor Image Trail inside Hero Section
  const handleHeroPointerMove = (e) => {
    const hero = heroRef.current;
    if (!hero) return;
    const rect = hero.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const dx = x - lastTrailPos.current.x;
    const dy = y - lastTrailPos.current.y;
    if (Math.hypot(dx, dy) < 74) return;

    const nextIdx = (lastTrailPos.current.idx + 1) % TRAIL_SOURCES.length;
    const uid = lastTrailPos.current.uid + 1;
    lastTrailPos.current = { x, y, idx: nextIdx, uid };

    const item = {
      id: uid,
      x,
      y,
      rot: (uid % 2 === 0 ? 1 : -1) * (3 + (uid % 7)),
      ...TRAIL_SOURCES[nextIdx]
    };

    setTrailItems((prev) => [...prev.slice(-6), item]);

    window.setTimeout(() => {
      setTrailItems((prev) => prev.filter((t) => t.id !== uid));
    }, 850);
  };

  const scrollToId = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Smooth jump to specific horizontal project spread on desktop
  const jumpToSpread = (index) => {
    const st = horizScrollTriggerRef.current;
    if (!st) {
      scrollToId(`spread-${PROJECTS[index].id}`);
      return;
    }
    const targetProgress = 0.16 + (index / (PROJECTS.length - 1)) * 0.82;
    const targetY = st.start + (st.end - st.start) * Math.min(1, targetProgress);
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const handleCopy = (val, label) => {
    onCopyText(val, label);
    setCopiedField(label);
    window.setTimeout(() => setCopiedField(""), 1800);
  };

  const toggleSpreadDiff = (id) => {
    setDiffOpenMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div
      ref={rootRef}
      className="relative min-h-screen overflow-x-clip bg-[var(--ui-bg)] text-[var(--ui-text)] transition-colors duration-300 selection:bg-[#E6482E] selection:text-white"
    >
      {/* Subtle Tactile Print Grain Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[55] opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`
        }}
      />

      {/* Opening Kinetic Curtain Preloader */}
      {!preloaderDone && (
        <div
          aria-hidden="true"
          className="ed-preloader fixed inset-0 z-[75] flex flex-col justify-between bg-[#0B0B0D] px-6 py-8 text-[#F3EFE6] sm:px-10"
        >
          <div className="font-mono-code flex items-center justify-between text-xs uppercase tracking-widest opacity-75">
            <span>{DESIGNER_INFO.name} · STUDIO EDITION</span>
            <span>{DESIGNER_INFO.city}, IN</span>
          </div>
          <div className="flex items-end justify-between">
            <span className="font-display-bento italic text-3xl text-[#E6482E] sm:text-5xl">
              Curating Motion...
            </span>
            <span className="font-mono-code text-6xl font-bold tracking-tighter tabular-nums sm:text-8xl">
              {String(loadPct).padStart(2, "0")}%
            </span>
          </div>
        </div>
      )}

      {/* Full-Screen Editorial Curtain Menu Overlay */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[65] flex flex-col justify-between bg-[#0B0B0D] px-6 py-8 text-[#F3EFE6] transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] sm:px-12 ${
          menuOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-full opacity-0"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/15 pb-4">
          <span className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#E6482E]">
            NAVIGATION DIRECTORY
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="font-mono-code flex items-center gap-2 border border-white/25 px-4 py-1.5 text-xs uppercase tracking-widest text-white transition-colors hover:border-[#E6482E] hover:bg-[#E6482E]"
          >
            <span>Close</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-12">
          <div className="divide-y divide-white/15 lg:col-span-7">
            {MENU_LINKS.map((item, idx) => (
              <button
                key={item.num}
                type="button"
                onMouseEnter={() => setMenuHoverIdx(idx)}
                onClick={() => scrollToId(item.target)}
                className="group flex w-full items-center justify-between py-5 text-left transition-all hover:pl-4"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono-code text-xs text-[#E6482E]">{item.num}</span>
                  <span className="text-3xl font-black tracking-tight uppercase transition-colors group-hover:text-[#E6482E] sm:text-5xl">
                    {item.label}
                  </span>
                </div>
                <ArrowUpRight className="h-6 w-6 text-white/40 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#E6482E]" />
              </button>
            ))}
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="overflow-hidden border border-white/15 bg-white/5 p-3">
              <img
                src={MENU_LINKS[menuHoverIdx].preview}
                alt={MENU_LINKS[menuHoverIdx].label}
                className="h-64 w-full object-cover transition-all duration-500"
              />
              <div className="mt-3 flex items-center justify-between font-mono-code text-xs text-white/70">
                <span>{MENU_LINKS[menuHoverIdx].sub}</span>
                <span className="text-[#E6482E]">◆</span>
              </div>
            </div>
          </div>
        </div>

        <div className="font-mono-code flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4 text-xs text-white/60">
          <span>{DESIGNER_INFO.email}</span>
          <span>{DESIGNER_INFO.city} · {istTime}</span>
        </div>
      </div>

      {/* Custom Magnetic Studio Cursor (Desktop) */}
      <div
        ref={customCursorRef}
        aria-hidden="true"
        className="ed-cursor pointer-events-none fixed top-0 left-0 z-[70] hidden items-center justify-center rounded-full border border-[#E6482E] transition-[width,height,background-color] duration-200 md:flex"
      >
        <span
          ref={cursorLabelRef}
          className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-white"
        />
      </div>

      {/* Floating Archive Preview Image */}
      <div
        ref={floatingPreviewRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-40 hidden w-64 overflow-hidden border border-[var(--ui-border)] bg-[var(--ui-bg)] shadow-2xl transition-opacity duration-200 md:block ${
          hoveredProject ? "opacity-100" : "opacity-0"
        }`}
      >
        {hoveredProject && (
          <div>
            <img
              src={hoveredProject.image}
              alt={hoveredProject.title}
              className="h-40 w-full object-cover"
            />
            <div className="flex items-center justify-between border-t border-[var(--ui-border)] px-3 py-2">
              <span className="font-mono-code text-[10px] font-bold uppercase text-[#E6482E]">
                {hoveredProject.category}
              </span>
              <span className="font-mono-code text-[10px] text-[var(--ui-muted)]">
                {hoveredProject.impact}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Razor Top Scroll Progress Line */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent">
        <div
          ref={progressBarRef}
          style={{ transform: "scaleX(0)", transformOrigin: "left center" }}
          className="h-full w-full bg-[#E6482E]"
        />
      </div>

      {/* Minimal Architectural Header */}
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-[var(--ui-border)] bg-[var(--ui-bg)]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3 sm:px-8">
          <button
            type="button"
            onClick={() => scrollToId("hero")}
            className="flex items-center gap-3 text-left"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#E6482E]" />
            <span className="text-xs font-extrabold uppercase tracking-[0.2em]">
              {DESIGNER_INFO.name}
            </span>
            <span className="font-mono-code hidden text-[11px] text-[var(--ui-muted)] lg:inline">
              / {istTime}
            </span>
          </button>

          <nav className="hidden items-center gap-7 md:flex">
            {MENU_LINKS.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => scrollToId(item.target)}
                className="font-mono-code text-[11px] uppercase tracking-[0.16em] text-[var(--ui-muted)] transition-colors hover:text-[#E6482E]"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle light and dark editorial mode"
              className="font-mono-code flex items-center gap-1.5 border border-[var(--ui-border)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest transition-colors hover:border-[#E6482E]"
            >
              {isDark ? (
                <>
                  <Sun className="h-3 w-3 text-[#E6482E]" />
                  <span className="hidden sm:inline">Cream</span>
                </>
              ) : (
                <>
                  <Moon className="h-3 w-3 text-[#E6482E]" />
                  <span className="hidden sm:inline">Obsidian</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onOpenResume}
              className="font-mono-code hidden items-center gap-1.5 bg-[var(--ui-text)] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[var(--ui-bg)] transition-colors hover:bg-[#E6482E] hover:text-white sm:flex"
            >
              <FileText className="h-3 w-3" />
              <span>Resume</span>
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open directory menu"
              className="font-mono-code flex items-center gap-1.5 border border-[var(--ui-border)] bg-[var(--ui-tabbar)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest transition-colors hover:border-[#E6482E]"
            >
              <Menu className="h-3 w-3 text-[#E6482E]" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* ACT I · Giant Kinetic Masthead Hero + Cursor Image Trail */}
      <section
        id="hero"
        ref={heroRef}
        onPointerMove={handleHeroPointerMove}
        className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-24 pb-0"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px] border-x border-[var(--ui-border)] opacity-60"
        />

        {/* Cursor Image Trail Layer */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
          {trailItems.map((item) => (
            <div
              key={item.id}
              style={{
                left: `${item.x}px`,
                top: `${item.y}px`,
                transform: `translate(-50%, -50%) rotate(${item.rot}deg)`
              }}
              className="ed-trail-pop absolute w-40 overflow-hidden border border-[var(--ui-border)] bg-[var(--ui-bg)] p-1 shadow-2xl sm:w-52"
            >
              <img src={item.src} alt="" className="h-28 w-full object-cover sm:h-36" />
              <div className="font-mono-code flex items-center justify-between px-1.5 pt-1 text-[9px] font-semibold tracking-wider text-[var(--ui-muted)]">
                <span>{item.tag}</span>
                <span className="text-[#E6482E]">◆</span>
              </div>
            </div>
          ))}
        </div>

        <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-4 py-12 sm:px-10">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--ui-border)] pb-4">
            <div className="font-mono-code flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[var(--ui-muted)]">
              <Sparkles className="h-3.5 w-3.5 text-[#E6482E]" />
              <span>VOL. 04 — PRODUCT DESIGN &amp; MOTION ENGINEERING</span>
            </div>
            <span className="font-mono-code hidden text-[11px] uppercase tracking-[0.2em] text-[#E6482E] md:inline">
              MOVE CURSOR FOR SNAPSHOT TRAIL
            </span>
          </div>

          <div className="space-y-1 sm:space-y-2">
            <div className="overflow-hidden">
              <h1 className="ed-hero-line ed-drift-left text-[13vw] font-black leading-[0.88] tracking-[-0.045em] uppercase sm:text-[9.2vw]">
                CRAFTING
              </h1>
            </div>
            <div className="overflow-hidden">
              <div className="ed-hero-line ed-drift-right flex flex-wrap items-baseline gap-x-4 text-[13vw] leading-[0.9] tracking-[-0.04em] sm:text-[9.2vw]">
                <span className="font-display-bento italic font-normal text-[#E6482E] transition-transform duration-300 hover:skew-x-[-6deg]">
                  Kinetic
                </span>
                <span className="font-black uppercase">SYSTEMS</span>
              </div>
            </div>
            <div className="overflow-hidden">
              <div className="ed-hero-line ed-drift-left flex flex-wrap items-center justify-between gap-6">
                <span className="text-[12vw] font-black leading-[0.9] tracking-[-0.045em] uppercase sm:text-[9vw]">
                  &amp; CALM AI
                </span>
                <p className="max-w-xs text-xs leading-relaxed text-[var(--ui-muted)] sm:text-sm">
                  {DESIGNER_INFO.currentRole} at{" "}
                  <strong className="text-[var(--ui-text)]">{DESIGNER_INFO.currentCompany}</strong>.
                  Turning complex fintech &amp; AI workflows into tactile, unforgettable web experiences.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-[var(--ui-border)] pt-6">
            <div className="font-mono-code flex flex-wrap items-center gap-5 text-[11px] uppercase tracking-widest text-[var(--ui-muted)]">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                AVAILABLE FOR SELECT WORK
              </span>
              <span className="hidden sm:inline">·</span>
              <span>{DESIGNER_INFO.city}, IN</span>
            </div>

            <div className="flex items-center gap-4">
              <MagneticWrap>
                <button
                  type="button"
                  onClick={() => scrollToId("work-reel")}
                  data-cursor="SCROLL"
                  className="group flex items-center gap-2.5 border border-[var(--ui-border)] bg-[var(--ui-tabbar)] px-6 py-3 font-mono-code text-[11px] font-bold uppercase tracking-widest transition-all hover:border-[#E6482E] hover:bg-[#E6482E] hover:text-white"
                >
                  <span>Enter Work Reel</span>
                  <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
                </button>
              </MagneticWrap>
              <div className="hidden sm:block">
                <RotatingCraftSeal onClick={() => scrollToId("work-reel")} />
              </div>
            </div>
          </div>
        </div>

        {/* Continuous Newspaper Ticker */}
        <div className="relative z-20 overflow-hidden border-y border-[var(--ui-border)] bg-[var(--ui-tabbar)] py-3">
          <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
            {[...TICKER_WORDS, ...TICKER_WORDS, ...TICKER_WORDS].map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className="font-mono-code flex items-center gap-8 text-[11px] font-semibold uppercase tracking-[0.25em] text-[var(--ui-muted)]"
              >
                <span>{word}</span>
                <span className="text-[#E6482E]">✦</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ACT II · Horizontal Scroll-Jacked Showcase Gallery */}
      <section
        id="work-reel"
        ref={pinSectionRef}
        className="relative overflow-hidden border-b border-[var(--ui-border)] bg-[var(--ui-bg)]"
      >
        {/* Subtle Dynamic Ambient Mood Wash per Spread */}
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle at 75% 40%, ${activeMoodColor}1a, transparent 60%)`
          }}
          className="pointer-events-none absolute inset-0 transition-all duration-700"
        />

        <div
          ref={trackRef}
          className="relative z-10 flex flex-col md:h-screen md:w-max md:flex-row md:items-stretch"
        >
          {/* Lead Editorial Panel */}
          <div className="flex flex-col justify-between border-b border-[var(--ui-border)] px-6 py-16 md:w-[44vw] md:shrink-0 md:border-r md:border-b-0 md:px-12 md:py-24">
            <div className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#E6482E]">
              [01] SELECTED WORK REEL
            </div>
            <div className="my-8 md:my-0">
              <h2 className="text-4xl font-black leading-[0.95] tracking-tight sm:text-6xl">
                Designed for{" "}
                <span className="font-display-bento italic font-normal text-[#E6482E]">
                  impact,
                </span>{" "}
                motion &amp; speed.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-[var(--ui-muted)]">
                Scroll vertically to glide horizontally through full-bleed case spreads — or click
                any spread pill below to jump directly.
              </p>
            </div>
            <div className="font-mono-code hidden items-center gap-3 text-xs uppercase tracking-widest text-[var(--ui-muted)] md:flex">
              <span>SCROLL TO GLIDE →</span>
            </div>
          </div>

          {/* 4 Cinema Project Spreads */}
          {PROJECTS.map((proj) => {
            const isDiffOpen = !!diffOpenMap[proj.id];
            const accent = PROJECT_MOODS[proj.id] || "#E6482E";
            return (
              <article
                id={`spread-${proj.id}`}
                key={proj.id}
                className="ed-spread-card relative flex flex-col justify-between border-b border-[var(--ui-border)] px-6 py-14 md:w-[82vw] md:shrink-0 md:border-r md:border-b-0 md:px-12 md:pt-24 md:pb-16 lg:w-[76vw]"
              >
                <span
                  aria-hidden="true"
                  className="font-display-bento pointer-events-none absolute top-10 right-8 text-[20vw] italic leading-none text-[var(--ui-text)] opacity-[0.04] md:text-[14vw]"
                >
                  {proj.num}
                </span>

                <div className="relative z-10 grid h-full items-center gap-8 md:grid-cols-12">
                  {/* Left Story */}
                  <div className="flex flex-col justify-between space-y-6 md:col-span-5">
                    <div>
                      <div className="font-mono-code flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[var(--ui-muted)]">
                        <span className="font-bold" style={{ color: accent }}>
                          {proj.num}
                        </span>
                        <span>/</span>
                        <span>{proj.category}</span>
                        <span>·</span>
                        <span>{proj.year}</span>
                      </div>

                      <h3 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
                        {proj.name}
                      </h3>
                      <p className="mt-2 font-display-bento italic text-lg text-[var(--ui-muted)] sm:text-xl">
                        {proj.title.split("—")[1]?.trim() || proj.subtitle}
                      </p>
                    </div>

                    <div className="border-y border-[var(--ui-border)] py-4">
                      <span className="font-mono-code text-[10px] uppercase tracking-widest text-[var(--ui-muted)]">
                        Measured Outcome
                      </span>
                      <p className="mt-1 text-2xl font-extrabold" style={{ color: accent }}>
                        {proj.impact}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--ui-muted)]">
                        {proj.solution}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <MagneticWrap>
                        <button
                          type="button"
                          data-cursor="OPEN"
                          onClick={() => onOpenProject(proj)}
                          className="font-mono-code flex items-center gap-2 bg-[var(--ui-text)] px-5 py-3 text-[11px] font-bold uppercase tracking-widest text-[var(--ui-bg)] transition-colors hover:bg-[#E6482E] hover:text-white"
                        >
                          <span>Case Study</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </MagneticWrap>

                      <button
                        type="button"
                        onClick={() => toggleSpreadDiff(proj.id)}
                        className={`font-mono-code flex items-center gap-2 border px-4 py-3 text-[11px] font-semibold uppercase tracking-widest transition-colors ${
                          isDiffOpen
                            ? "border-[#E6482E] bg-[#E6482E]/15 text-[#E6482E]"
                            : "border-[var(--ui-border)] text-[var(--ui-text)] hover:border-[#E6482E]"
                        }`}
                      >
                        <Sliders className="h-3.5 w-3.5" />
                        <span>{isDiffOpen ? "Final Visual" : "Live Wireframe Diff"}</span>
                      </button>
                    </div>
                  </div>

                  {/* Right Cinema Frame with Inner Parallax */}
                  <div className="md:col-span-7">
                    <div
                      data-cursor="VIEW"
                      className="group relative overflow-hidden border border-[var(--ui-border)] bg-[var(--ui-tabbar)] p-2 shadow-2xl sm:p-3"
                    >
                      {isDiffOpen ? (
                        <BeforeAfterSlider
                          project={proj}
                          heightClass="h-[260px] sm:h-[360px] md:h-[420px]"
                          fullColor={true}
                          hideHeader={true}
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => onOpenProject(proj)}
                          className="relative block h-[260px] w-full overflow-hidden text-left sm:h-[360px] md:h-[420px]"
                        >
                          <img
                            src={proj.image}
                            alt={proj.title}
                            className="ed-parallax-img h-full w-full object-cover"
                          />
                          <div className="font-mono-code absolute right-3 bottom-3 bg-black/75 px-3 py-1 text-[10px] uppercase tracking-widest text-white backdrop-blur-sm">
                            {proj.platform} · {proj.timeline}
                          </div>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Desktop Pinned Chapter HUD Bar */}
        <div className="pointer-events-none absolute right-8 bottom-5 left-8 z-20 hidden items-center justify-between gap-6 md:flex">
          <span className="font-mono-code text-[11px] font-bold uppercase tracking-widest text-[var(--ui-text)]">
            SPREAD {String(activeSpreadIdx + 1).padStart(2, "0")} /{" "}
            {String(PROJECTS.length).padStart(2, "0")}
          </span>

          <div className="h-[2px] max-w-md flex-1 overflow-hidden bg-[var(--ui-border)]">
            <div
              style={{
                width: `${Math.max(5, galleryProgress * 100)}%`,
                backgroundColor: activeMoodColor
              }}
              className="h-full transition-colors duration-300"
            />
          </div>

          <div className="pointer-events-auto flex items-center gap-1.5">
            {PROJECTS.map((proj, idx) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => jumpToSpread(idx)}
                className={`font-mono-code border px-2 py-0.5 text-[10px] font-bold transition-colors ${
                  activeSpreadIdx === idx
                    ? "border-[#E6482E] bg-[#E6482E] text-white"
                    : "border-[var(--ui-border)] bg-[var(--ui-bg)]/80 text-[var(--ui-muted)] hover:text-[var(--ui-text)]"
                }`}
              >
                {proj.num}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ACT III · Kinetic Split-Roll Archive Index */}
      <section id="index-archive" className="mx-auto max-w-[1440px] px-4 py-20 sm:px-10 sm:py-28">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--ui-border)] pb-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#E6482E]">
              [02] COMPLETE ARCHIVE INDEX
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-5xl">
              Quick Inspect{" "}
              <span className="font-display-bento italic font-normal text-[var(--ui-muted)]">
                Ledger
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setArchiveFilter(cat)}
                className={`font-mono-code border px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest transition-colors ${
                  archiveFilter === cat
                    ? "border-[#E6482E] bg-[#E6482E] text-white"
                    : "border-[var(--ui-border)] text-[var(--ui-muted)] hover:border-[var(--ui-text)] hover:text-[var(--ui-text)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-[var(--ui-border)] border-b border-[var(--ui-border)]">
          {filteredProjects.map((proj) => (
            <button
              key={proj.id}
              type="button"
              data-cursor="OPEN"
              onMouseEnter={() => setHoveredProject(proj)}
              onMouseLeave={() => setHoveredProject(null)}
              onClick={() => onOpenProject(proj)}
              className="group grid w-full grid-cols-12 items-center gap-3 py-6 text-left transition-all duration-200 hover:bg-[var(--ui-tabbar)]/70 hover:px-4"
            >
              <span className="font-mono-code col-span-2 text-xs text-[var(--ui-muted)] sm:col-span-1">
                {proj.num}
              </span>

              {/* Kinetic Dual-Layer Text Roll on Hover */}
              <div className="relative col-span-7 h-9 overflow-hidden sm:col-span-4 sm:h-11">
                <span className="block text-xl font-black leading-9 tracking-tight transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full sm:text-3xl sm:leading-[2.75rem]">
                  {proj.name}
                </span>
                <span className="font-display-bento block text-xl italic leading-9 text-[#E6482E] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full sm:text-3xl sm:leading-[2.75rem]">
                  {proj.name} ↗
                </span>
              </div>

              <span className="font-mono-code hidden text-xs uppercase tracking-wider text-[var(--ui-muted)] sm:col-span-3 sm:inline">
                {proj.category}
              </span>
              <span className="font-mono-code hidden text-xs font-semibold text-[#E6482E] md:col-span-3 md:inline">
                {proj.impact}
              </span>
              <span className="col-span-3 flex items-center justify-end gap-2 font-mono-code text-xs text-[var(--ui-muted)] sm:col-span-1">
                <span>{proj.year}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E6482E]" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* ACT IV · Asymmetric Atelier Portrait, Process, Craft Bars & Experience */}
      <section
        id="atelier"
        className="border-t border-[var(--ui-border)] bg-[var(--ui-tabbar)]/50"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-10 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="ed-portrait-wrap space-y-6 lg:col-span-5">
              <div className="font-mono-code flex items-center justify-between text-[11px] uppercase tracking-widest text-[var(--ui-muted)]">
                <span>[03] THE DESIGNER</span>
                <span>23.02° N · 72.57° E</span>
              </div>

              <AtelierSpotlightPortrait />

              {/* Animated Craft Metric Bars */}
              <div className="border border-[var(--ui-border)] bg-[var(--ui-bg)] p-5">
                <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#E6482E]">
                  Craft Benchmarks
                </span>
                <div className="mt-4 space-y-3.5">
                  {CRAFT_METRICS.map((m) => (
                    <div key={m.name}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold">{m.name}</span>
                        <span className="font-mono-code text-[11px] text-[var(--ui-muted)]">
                          {m.val}%
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden bg-[var(--ui-border)]">
                        <div
                          data-val={m.val}
                          className="ed-craft-bar h-full bg-[#E6482E]"
                          style={{ width: `${m.val}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between space-y-10 lg:col-span-7">
              <div className="ed-stagger-row">
                <h2 className="font-display-bento text-3xl italic leading-tight sm:text-5xl">
                  “{DESIGNER_INFO.moodQuote.replace("\n", " ")}”
                </h2>
                <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[var(--ui-muted)] sm:text-base">
                  {DESIGNER_INFO.bio}
                </p>
              </div>

              {/* Interactive Thinking Spine */}
              <div className="ed-stagger-row border-t border-[var(--ui-border)] pt-6">
                <div className="font-mono-code mb-4 text-[11px] uppercase tracking-[0.2em] text-[#E6482E]">
                  HOW I DESIGN &amp; SHIP
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {THINKING_STEPS.map((st, idx) => (
                    <button
                      key={st.num}
                      type="button"
                      onClick={() => setActiveProcessIdx(idx)}
                      className={`border p-3 text-left transition-colors ${
                        activeProcessIdx === idx
                          ? "border-[#E6482E] bg-[var(--ui-bg)]"
                          : "border-[var(--ui-border)] bg-transparent hover:bg-[var(--ui-bg)]/60"
                      }`}
                    >
                      <span className="font-mono-code block text-[10px] text-[#E6482E]">
                        {st.num}
                      </span>
                      <span className="mt-1 block text-xs font-bold">{st.title}</span>
                    </button>
                  ))}
                </div>
                <div className="mt-3 border border-[var(--ui-border)] bg-[var(--ui-bg)] p-4">
                  <p className="text-xs leading-relaxed sm:text-sm">
                    {THINKING_STEPS[activeProcessIdx].summary}
                  </p>
                  <p className="font-mono-code mt-2 text-[11px] uppercase tracking-wider text-[#E6482E]">
                    Output: {THINKING_STEPS[activeProcessIdx].deliverable}
                  </p>
                </div>
              </div>

              {/* Experience & Recognition Split */}
              <div className="ed-stagger-row grid gap-8 border-t border-[var(--ui-border)] pt-6 sm:grid-cols-2">
                <div>
                  <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[var(--ui-muted)]">
                    Experience
                  </span>
                  <div className="mt-3 space-y-3">
                    {EXPERIENCE_LEDGER.map((exp) => (
                      <div
                        key={exp.company}
                        className="border-b border-[var(--ui-border)] pb-3 last:border-b-0"
                      >
                        <div className="flex items-center justify-between text-xs font-bold">
                          <span>{exp.company}</span>
                          <span className="font-mono-code text-[10px] text-[var(--ui-muted)]">
                            {exp.period}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-[#E6482E]">{exp.role}</p>
                        <p className="mt-1 text-[11px] text-[var(--ui-muted)]">{exp.scope}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="font-mono-code flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[var(--ui-muted)]">
                    <Award className="h-3.5 w-3.5 text-[#E6482E]" />
                    Recognition
                  </span>
                  <div className="mt-3 space-y-3">
                    {RECOGNITION_LIST.map((rec) => (
                      <div
                        key={rec.title}
                        className="border-b border-[var(--ui-border)] pb-3 last:border-b-0"
                      >
                        <div className="flex items-start justify-between gap-2 text-xs font-semibold">
                          <span>{rec.title}</span>
                          <span className="font-mono-code shrink-0 text-[10px] text-[#E6482E]">
                            {rec.year}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[11px] text-[var(--ui-muted)]">{rec.org}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACT V · Monumental Typographic Footer */}
      <footer id="contact" className="border-t border-[var(--ui-border)] bg-[var(--ui-bg)]">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-10 sm:py-24">
          <div className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#E6482E]">
            [04] AVAILABLE FOR SELECT COLLABORATIONS
          </div>

          <button
            type="button"
            data-cursor="COPY"
            onClick={() => handleCopy(DESIGNER_INFO.email, "Email")}
            className="group mt-6 block w-full text-left"
          >
            <div className="text-[12vw] font-black leading-[0.86] tracking-[-0.045em] uppercase transition-colors duration-300 group-hover:text-[#E6482E] sm:text-[9.5vw]">
              LET’S WORK
            </div>
            <div className="font-display-bento text-[12vw] italic leading-[0.9] text-[var(--ui-muted)] transition-colors duration-300 group-hover:text-[var(--ui-text)] sm:text-[9.5vw]">
              Together ↗
            </div>
          </button>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--ui-border)] pt-6">
            <div className="flex flex-wrap items-center gap-3">
              <MagneticWrap>
                <button
                  type="button"
                  onClick={() => handleCopy(DESIGNER_INFO.email, "Email")}
                  className="font-mono-code flex items-center gap-2 border border-[var(--ui-border)] px-4 py-2.5 text-xs transition-colors hover:border-[#E6482E] hover:text-[#E6482E]"
                >
                  {copiedField === "Email" ? (
                    <Check className="h-3.5 w-3.5 text-[#E6482E]" />
                  ) : (
                    <Mail className="h-3.5 w-3.5 text-[#E6482E]" />
                  )}
                  <span>{DESIGNER_INFO.email}</span>
                  <Copy className="h-3 w-3 opacity-50" />
                </button>
              </MagneticWrap>

              <MagneticWrap>
                <button
                  type="button"
                  onClick={() => handleCopy(DESIGNER_INFO.phone, "Phone")}
                  className="font-mono-code flex items-center gap-2 border border-[var(--ui-border)] px-4 py-2.5 text-xs transition-colors hover:border-[#E6482E] hover:text-[#E6482E]"
                >
                  {copiedField === "Phone" ? (
                    <Check className="h-3.5 w-3.5 text-[#E6482E]" />
                  ) : (
                    <Phone className="h-3.5 w-3.5 text-[#E6482E]" />
                  )}
                  <span>{DESIGNER_INFO.phone}</span>
                </button>
              </MagneticWrap>
            </div>

            <MagneticWrap>
              <button
                type="button"
                onClick={() => scrollToId("hero")}
                className="font-mono-code flex items-center gap-2 border border-[var(--ui-border)] px-4 py-2.5 text-xs uppercase tracking-widest transition-colors hover:bg-[var(--ui-text)] hover:text-[var(--ui-bg)]"
              >
                <span>Back to Top</span>
                <ArrowUp className="h-3.5 w-3.5 text-[#E6482E]" />
              </button>
            </MagneticWrap>
          </div>
        </div>
      </footer>
    </div>
  );
}
