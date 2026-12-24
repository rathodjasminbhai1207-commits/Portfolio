import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, SlidersHorizontal } from "lucide-react";
import BeforeAfterSlider from "./BeforeAfterSlider";
import {
  CRAFT_METRICS,
  DESIGNER_INFO,
  PROJECTS,
  RAJASTHANI_POSTCARDS,
  RAJASTHANI_STAMPS,
  RECOGNITION_LIST
} from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

/**
 * Full-Screen Minimal Editorial Vector Rajasthani Portfolio:
 * Refined clean architectural linework & tonal flat-vector illustrations
 * (zero heavy cartoon borders). Features scalloped geometric Torana header,
 * fine-line Diya pull-cord Night mode, scroll-scrubbed Surya Mandala,
 * clean travel-poster Jharokha prints, and a sleek editorial vector silhouette
 * of a Rajasthani guide leading an articulated walking camel across Thar dunes.
 */
export default function RajasthaniPortfolio({
  haveliNight,
  onToggleNight,
  onOpenProject,
  onOpenResume,
  onCopyText,
  onShowToast
}) {
  const [activeNav, setActiveNav] = useState("rjPranaam");
  const [diffProjId, setDiffProjId] = useState(null);
  const [activeCardIdx, setActiveCardIdx] = useState(2);

  const rootRef = useRef(null);
  const lanternRef = useRef(null);
  const postcardRef = useRef(null);

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

  useEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      // Hero Stagger Sequence
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTl
        .from(".rj-hero-stagger", {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1
        })
        .from(
          ".rj-tenure-line",
          { scaleX: 0, transformOrigin: "left center", duration: 0.55 },
          "-=0.25"
        )
        .from(
          ".rj-stamp",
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

      // Ambient Line Steam & Diya Glow
      gsap.to(".rj-steam", {
        y: -4,
        opacity: 0.18,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        stagger: 0.35,
        ease: "sine.inOut"
      });

      gsap.to(".rj-diya-flame", {
        scaleY: 1.2,
        scaleX: 0.9,
        transformOrigin: "bottom center",
        duration: 0.42,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      gsap.to(".rj-cloud", {
        x: 38,
        duration: 11,
        repeat: -1,
        yoyo: true,
        stagger: 2,
        ease: "sine.inOut"
      });

      gsap.to(".rj-star", {
        opacity: 0.2,
        scale: 0.7,
        transformOrigin: "center",
        duration: 1.4,
        repeat: -1,
        yoyo: true,
        stagger: 0.25,
        ease: "sine.inOut"
      });

      gsap.fromTo(
        ".rj-sky-birds",
        { x: -100, y: 8 },
        {
          x: () => window.innerWidth + 120,
          y: -12,
          duration: 24,
          repeat: -1,
          ease: "none"
        }
      );

      // Scroll-Scrubbed Geometric Mandala
      gsap.to(".rj-mandala-scrub", {
        rotation: 270,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.9
        }
      });

      // ScrollTrigger Section Reveals
      gsap.from(".rj-work-card", {
        scrollTrigger: { trigger: "#rjKarya", start: "top 80%", once: true },
        y: 28,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out"
      });

      gsap.from(".rj-craft-bar", {
        scrollTrigger: { trigger: "#rjSamman", start: "top 82%", once: true },
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out"
      });

      gsap.from(".rj-honor-row", {
        scrollTrigger: { trigger: "#rjSamman", start: "top 75%", once: true },
        x: -20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out"
      });

      gsap.from(".rj-yatra-stage", {
        scrollTrigger: { trigger: "#rjYatra", start: "top 82%", once: true },
        y: 24,
        opacity: 0,
        duration: 0.65,
        ease: "power3.out"
      });

      // Fluttering Minimalist Flag
      gsap.to(".rj-flag", {
        scaleX: 0.78,
        skewY: -5,
        transformOrigin: "left center",
        duration: 0.85,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // Editorial Vector Camel + Guide Caravan Walking Smoothly Across Rann
      const caravanTween = gsap.fromTo(
        ".rj-caravan-mover",
        { x: -240 },
        {
          x: 1580,
          duration: 30,
          repeat: -1,
          ease: "none"
        }
      );
      caravanTween.progress(0.28);

      gsap.to(".rj-walk-bob", {
        y: -2,
        duration: 0.45,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      gsap.to(".camel-leg-a", {
        rotation: 15,
        transformOrigin: "top center",
        duration: 0.45,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
      gsap.fromTo(
        ".camel-leg-b",
        { rotation: 14 },
        {
          rotation: -14,
          transformOrigin: "top center",
          duration: 0.45,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        }
      );
      gsap.to(".camel-head-bob", {
        rotation: 3.5,
        transformOrigin: "left bottom",
        duration: 0.9,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
      gsap.fromTo(
        ".guide-leg-f",
        { rotation: -16 },
        {
          rotation: 16,
          transformOrigin: "top center",
          duration: 0.45,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        }
      );
      gsap.fromTo(
        ".guide-leg-b",
        { rotation: 16 },
        {
          rotation: -16,
          transformOrigin: "top center",
          duration: 0.45,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!postcardRef.current) return;
    gsap.fromTo(
      postcardRef.current,
      { y: -12, opacity: 0.35, scale: 0.94, rotation: -3 },
      { y: 0, opacity: 1, scale: 1, rotation: -1, duration: 0.36, ease: "back.out(1.6)" }
    );
  }, [activeCardIdx]);

  useEffect(() => {
    const ids = ["rjPranaam", "rjKarya", "rjSamman", "rjYatra"];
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

  const handlePullLantern = () => {
    if (lanternRef.current) {
      gsap.fromTo(
        lanternRef.current,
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
    setActiveNav("rjPranaam");
  };

  const activeCard = RAJASTHANI_POSTCARDS[activeCardIdx] || RAJASTHANI_POSTCARDS[0];

  return (
    <div
      ref={rootRef}
      style={{
        backgroundColor: haveliNight ? "#0f131d" : "#faf5ed",
        backgroundImage: haveliNight
          ? "radial-gradient(rgba(217, 130, 24, 0.1) 1px, transparent 1px)"
          : "radial-gradient(rgba(180, 95, 75, 0.12) 1px, transparent 1px)",
        backgroundSize: "24px 24px"
      }}
      className={`relative min-h-screen w-full overflow-x-hidden transition-colors duration-500 ${
        haveliNight ? "text-[#f4ece0]" : "text-[#291719]"
      }`}
    >
      {/* =============================================================
          1. MINIMAL VECTOR SCALLOPED TORANA ARCH HEADER + DIYA PULL-CORD
         ============================================================= */}
      <header
        className="relative h-44 w-full overflow-hidden transition-colors duration-500 sm:h-48"
        style={{
          background: haveliNight
            ? "linear-gradient(180deg, rgba(20,27,46,0.96) 0%, rgba(15,19,29,0) 100%)"
            : "linear-gradient(180deg, rgba(242,201,164,0.52) 0%, rgba(250,245,237,0) 100%)"
        }}
      >
        {/* Clean Repeating Minimal Cusped Torana Hairline Border */}
        <svg viewBox="0 0 1200 22" className="pointer-events-none block h-5 w-full" preserveAspectRatio="none">
          <path
            d={Array.from({ length: 24 })
              .map((_, i) => `M ${i * 50} 0 Q ${i * 50 + 25} 22 ${(i + 1) * 50} 0`)
              .join(" ")}
            fill="none"
            stroke="#c95b4b"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          {Array.from({ length: 24 }).map((_, i) => (
            <circle
              key={`dot-${i}`}
              cx={i * 50 + 25}
              cy="14"
              r="2"
              fill={i % 2 === 0 ? "#c95b4b" : "#d98218"}
              opacity="0.7"
            />
          ))}
        </svg>

        {/* Clean Vector Horizon Sun/Moon, Soft Mist Clouds & Thin-Line Birds */}
        <svg viewBox="0 0 1200 120" className="pointer-events-none absolute inset-x-0 top-3 h-32 w-full">
          <defs>
            <radialGradient id="cleanSurya" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={haveliNight ? "#fef08a" : "#f59e0b"} stopOpacity="0.85" />
              <stop offset="65%" stopColor={haveliNight ? "#93c5fd" : "#f59e0b"} stopOpacity="0.18" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
          </defs>

          {haveliNight ? (
            <g>
              <circle cx="96" cy="46" r="18" fill="#fef08a" />
              <circle cx="104" cy="41" r="15" fill="#121828" />
              {[
                [210, 26],
                [340, 48],
                [530, 22],
                [760, 32],
                [980, 24]
              ].map(([sx, sy], si) => (
                <circle key={`st-${si}`} cx={sx} cy={sy} r="2" fill="#fde68a" className="rj-star" />
              ))}
            </g>
          ) : (
            <g>
              <circle cx="96" cy="46" r="36" fill="url(#cleanSurya)" />
              <circle cx="96" cy="46" r="16" fill="#d98218" opacity="0.88" />
            </g>
          )}

          <g className="rj-cloud" fill={haveliNight ? "#1c2640" : "#ffffff"} opacity="0.58">
            <path d="M180,52 C192,38 228,36 248,52 Z" />
            <path d="M620,42 C636,24 686,24 708,42 Z" />
            <path d="M920,56 C934,42 968,42 986,56 Z" />
          </g>

          <g className="rj-sky-birds" fill="none" stroke={haveliNight ? "#cbd5e1" : "#8c695e"} strokeWidth="1.4" strokeLinecap="round">
            <path d="M 10 34 Q 18 27 24 34 Q 30 27 38 34" />
            <path d="M 48 44 Q 54 39 59 44 Q 64 39 70 44" />
          </g>
        </svg>

        {/* Minimalist Top Bar */}
        <div className="relative z-20 mx-auto flex max-w-5xl items-center justify-between px-5 pt-4 sm:px-10">
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-3 text-left transition hover:opacity-80"
          >
            {/* Geometric Clean Arch Monogram */}
            <svg viewBox="0 0 36 36" className="h-9 w-9 shrink-0">
              <path
                d="M 4 34 L 4 17 Q 4 5 18 2 Q 32 5 32 17 L 32 34 Z"
                fill="none"
                stroke="#c95b4b"
                strokeWidth="1.8"
              />
              <text
                x="18"
                y="24"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#c95b4b"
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
                  haveliNight ? "text-[#b09e8d]" : "text-[#7a5c53]"
                }`}
              >
                {DESIGNER_INFO.city} · Atelier
              </div>
            </div>
          </button>

          <nav className="font-mono-code mr-20 flex items-center gap-4 text-[12px] sm:mr-28 sm:gap-7">
            <button
              type="button"
              onClick={() => onCopyText(DESIGNER_INFO.email, "Sandesh Email copied")}
              className="transition hover:text-[#c95b4b]"
            >
              Sandesh
            </button>
            <button
              type="button"
              onClick={() => onShowToast("Opening LinkedIn profile")}
              className="inline-flex items-center gap-0.5 transition hover:text-[#c95b4b]"
            >
              LinkedIn <ArrowUpRight size={12} />
            </button>
            <button
              type="button"
              onClick={onOpenResume}
              className="rounded-full border border-[#c95b4b]/50 px-3 py-0.5 font-medium text-[#c95b4b] transition hover:bg-[#c95b4b] hover:text-white"
            >
              Patra · CV
            </button>
          </nav>
        </div>

        {/* Fine-Line Hanging Brass Diya Lantern Cord */}
        <button
          ref={lanternRef}
          type="button"
          onClick={handlePullLantern}
          title="Pull tassel to toggle Surya Day / Haveli Night"
          className="group absolute top-4 right-5 z-30 flex flex-col items-end pr-1 focus:outline-none sm:right-10"
        >
          <div className="mr-[11px] h-14 w-[1.5px] bg-[#d98218]/80" />
          <div className="flex items-center gap-2">
            <span
              className={`font-mono-code text-[10.5px] transition ${
                haveliNight
                  ? "text-[#fcd34d] group-hover:text-white"
                  : "text-[#7a5c53] group-hover:text-[#291719]"
              }`}
            >
              {haveliNight ? "Surya Day" : "Light Diya"}
            </span>
            <svg viewBox="0 0 24 32" className="h-8 w-6 transition group-hover:scale-110">
              <path
                d="M12 2 L18 8 L16 21 L8 21 L6 8 Z"
                fill={haveliNight ? "rgba(253,224,71,0.16)" : "rgba(217,130,24,0.12)"}
                stroke="#d98218"
                strokeWidth="1.4"
              />
              <path
                d="M12 11 Q14.5 14.5 12 18 Q9.5 14.5 12 11 Z"
                fill={haveliNight ? "#fef08a" : "#c95b4b"}
                className="rj-diya-flame"
              />
              <line x1="12" y1="21" x2="12" y2="29" stroke="#c95b4b" strokeWidth="1.5" />
            </svg>
          </div>
        </button>
      </header>

      {/* =============================================================
          2. STICKY LEFT INDEX + MAIN PORTFOLIO COLUMN
         ============================================================= */}
      <main className="relative mx-auto flex max-w-5xl gap-8 px-5 pt-2 pb-12 sm:px-10">
        <aside className="sticky top-12 hidden h-fit w-40 shrink-0 pt-6 md:block">
          <nav className="font-mono-code flex flex-col gap-3.5 text-[10.5px] tracking-wider">
            {[
              { id: "rjPranaam", code: "01", label: "PRANAAM" },
              { id: "rjKarya", code: "02", label: "KARYA · WORK" },
              { id: "rjSamman", code: "03", label: "SAMMAN" },
              { id: "rjYatra", code: "04", label: "YATRA" }
            ].map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`flex items-center gap-2 text-left transition ${
                    active
                      ? "font-bold text-[#c95b4b]"
                      : haveliNight
                        ? "text-[#7c7166] hover:text-[#f4ece0]"
                        : "text-[#9c8276] hover:text-[#291719]"
                  }`}
                >
                  <span className="text-[11px]">{active ? "✦" : "·"}</span>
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
              01 · PRANAAM HERO + FINE-LINE VECTOR MANDALA
             --------------------------------------------------------- */}
          <section id="rjPranaam" className="pt-2">
            <div className="rj-hero-stagger mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#c95b4b]/30 px-3.5 py-1 font-mono-code text-[12px]">
              {/* Clean Fine-Line Vector Kulhad */}
              <svg viewBox="0 0 22 22" className="h-4.5 w-4.5 shrink-0" fill="none">
                <path d="M8 5 Q10 2.5 8 0.5 M13 5 Q15 2.5 13 0.5" stroke="#d98218" strokeWidth="1.2" strokeLinecap="round" className="rj-steam" />
                <path d="M5 7 L17 7 L14.5 18 Q11 20 7.5 18 Z" stroke="#c95b4b" strokeWidth="1.4" strokeLinejoin="round" />
                <line x1="6.5" y1="12" x2="15.5" y2="12" stroke="#d98218" strokeWidth="1.1" />
              </svg>
              <span className="font-semibold text-[#c95b4b]">Khamma Ghani · {greeting}</span>
              <span className={haveliNight ? "text-[#b09e8d]" : "text-[#7a5c53]"}>
                from {DESIGNER_INFO.city}
              </span>
            </div>

            <div className="relative pr-4">
              <h1 className="rj-hero-stagger max-w-[660px] text-[30px] leading-[1.18] font-semibold tracking-[-0.025em] sm:text-[42px]">
                Pranaam, I’m {DESIGNER_INFO.name.split(" ")[0]}. Blending{" "}
                <span className="font-display-bento font-normal italic text-[#c95b4b]">
                  Rajasthani craft
                </span>{" "}
                with modern systems that bring{" "}
                <span className="font-display-bento font-normal italic">
                  clarity &amp; trust
                </span>{" "}
                and ship{" "}
                <span className="font-display-bento font-normal italic">in living code</span>.
              </h1>

              {/* Pure Geometric Fine-Line Mandala Chakra (Scroll-Scrubbed) */}
              <div
                title="Geometric Mandala rotates on scroll"
                className="rj-mandala-scrub absolute top-0 right-0 hidden h-32 w-32 items-center justify-center opacity-85 sm:flex"
              >
                <svg viewBox="0 0 140 140" className="h-full w-full" fill="none">
                  <circle cx="70" cy="70" r="62" stroke="#d98218" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="2 4" />
                  <circle cx="70" cy="70" r="48" stroke="#c95b4b" strokeOpacity="0.5" strokeWidth="1" />
                  {Array.from({ length: 16 }).map((_, pi) => (
                    <g key={`mp-${pi}`} transform={`rotate(${pi * 22.5} 70 70)`}>
                      <path
                        d="M70 14 Q76 28 70 42 Q64 28 70 14 Z"
                        fill={pi % 2 === 0 ? "#c95b4b" : "#d98218"}
                        fillOpacity="0.22"
                        stroke={pi % 2 === 0 ? "#c95b4b" : "#d98218"}
                        strokeWidth="0.9"
                      />
                    </g>
                  ))}
                  <circle cx="70" cy="70" r="16" stroke="#c95b4b" strokeWidth="1.4" />
                  <circle cx="70" cy="70" r="5" fill="#d98218" />
                </svg>
              </div>
            </div>

            <div className="rj-hero-stagger mt-8 font-mono-code text-[13px]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[#d98218]">❖</span>
                <span>Currently Senior UX Designer at</span>
                <span className="font-bold text-[#c95b4b]">{DESIGNER_INFO.currentCompany}</span>
                <span className="opacity-75">· Intern to Senior</span>
              </div>
              <div className="mt-2 flex items-center gap-2.5 text-[10.5px] opacity-80">
                <span>2021</span>
                <span className="rj-tenure-line inline-block h-[1.5px] w-36 bg-gradient-to-r from-[#c95b4b] to-[#d98218]" />
                <span>2026 · Design Systems &amp; AI</span>
              </div>
            </div>

            <p
              className={`rj-hero-stagger mt-5 max-w-xl text-[14px] leading-relaxed ${
                haveliNight ? "text-[#b09e8d]" : "text-[#7a5c53]"
              }`}
            >
              {DESIGNER_INFO.bio}
            </p>

            <div className="mt-7 flex flex-wrap gap-3.5">
              {RAJASTHANI_STAMPS.map((st) => (
                <div
                  key={st.label}
                  style={{
                    transform: `rotate(${st.tilt})`,
                    boxShadow: "2px 2px 0 #c95b4b"
                  }}
                  className={`rj-stamp font-mono-code cursor-default border px-3.5 py-1.5 transition-transform duration-200 hover:-translate-y-0.5 hover:rotate-0 ${
                    haveliNight
                      ? "border-[#d98218]/50 bg-[#171b28] text-[#f4ece0]"
                      : "border-[#291719]/75 bg-[#fffdf8] text-[#291719]"
                  }`}
                >
                  <div className="text-[8.5px] font-bold tracking-widest text-[#d98218]">
                    {st.sub}
                  </div>
                  <div className="text-[11.5px] font-semibold">{st.label}</div>
                </div>
              ))}
            </div>
          </section>

          {/* ---------------------------------------------------------
              02 · KARYA CASE STUDIES
             --------------------------------------------------------- */}
          <section
            id="rjKarya"
            className="border-t border-dashed border-[#c95b4b]/30 pt-12"
          >
            <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
              <div>
                <div className="font-mono-code text-[10.5px] uppercase tracking-widest text-[#c95b4b]">
                  ❖ 02 / Karya · Selected Works
                </div>
                <h2 className="mt-1 text-[23px] font-semibold tracking-tight">
                  Crafted systems &amp; shipped outcomes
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
                    className={`rj-work-card group relative flex flex-col justify-between overflow-hidden border transition-transform duration-200 hover:-translate-y-1 ${
                      haveliNight
                        ? "border-[#2e3547] bg-[#161a26]"
                        : "border-[#e0cbb0] bg-[#fffdf8] shadow-[4px_4px_0_rgba(201,91,75,0.12)]"
                    }`}
                  >
                    <div className="h-1.5 w-full bg-gradient-to-r from-[#c95b4b] via-[#d98218] to-[#1e3a5f]" />

                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <div className="mb-3 flex items-center justify-between text-[11px]">
                          <span className="font-mono-code font-semibold text-[#c95b4b]">
                            {proj.num} · {proj.category}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono-code border border-[#d98218]/40 bg-[#d98218]/12 px-2 py-0.5 text-[10px] font-bold text-[#d98218]">
                              {proj.impact}
                            </span>
                            <button
                              type="button"
                              onClick={() => setDiffProjId(isDiff ? null : proj.id)}
                              className="font-mono-code inline-flex items-center gap-1 border border-current/20 px-2 py-0.5 text-[10px] transition hover:border-[#c95b4b] hover:text-[#c95b4b]"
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
                            haveliNight ? "text-[#b09e8d]" : "text-[#7a5c53]"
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
                          className="inline-flex items-center gap-0.5 font-semibold text-[#c95b4b] hover:underline"
                        >
                          Open Granth <ArrowUpRight size={12} />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* ---------------------------------------------------------
              03 · KAUSHAL & SAMMAN
             --------------------------------------------------------- */}
          <section
            id="rjSamman"
            className="border-t border-dashed border-[#c95b4b]/30 pt-12"
          >
            <div className="font-mono-code mb-5 text-[10.5px] uppercase tracking-widest text-[#c95b4b]">
              ❖ 03 / Kaushal &amp; Samman · Craft &amp; Honors
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div
                className={`space-y-4 border p-4 lg:col-span-5 ${
                  haveliNight
                    ? "border-[#2e3547] bg-[#161a26]"
                    : "border-[#e0cbb0] bg-[#fffdf8]"
                }`}
              >
                {CRAFT_METRICS.map((cm) => (
                  <div key={cm.name}>
                    <div className="mb-1 flex items-center justify-between text-[12px]">
                      <span className="font-medium">{cm.name}</span>
                      <span className="font-mono-code text-[10.5px] text-[#d98218]">
                        {cm.tag}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-current/10">
                      <div
                        style={{ width: `${cm.val}%` }}
                        className="rj-craft-bar h-full rounded-full bg-gradient-to-r from-[#c95b4b] to-[#d98218]"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div
                className={`divide-y border lg:col-span-7 ${
                  haveliNight
                    ? "divide-[#2e3547] border-[#2e3547] bg-[#161a26]"
                    : "divide-[#ede0cc] border-[#e0cbb0] bg-[#fffdf8]"
                }`}
              >
                {RECOGNITION_LIST.map((item) => (
                  <div
                    key={item.title}
                    className="rj-honor-row flex flex-col justify-between gap-1 px-4 py-3 transition hover:bg-[#c95b4b]/5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="text-[13px] font-semibold">
                        <span className="mr-1.5 text-[#d98218]">✦</span>
                        {item.title}
                      </div>
                      <div className="font-mono-code pl-4 text-[11px] opacity-70">{item.org}</div>
                    </div>
                    <span className="font-mono-code text-[11px] font-bold text-[#c95b4b]">
                      {item.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ---------------------------------------------------------
              04 · YATRA — MINIMAL VECTOR TRAVEL PRINTS IN JHAROKHA ARCHES
             --------------------------------------------------------- */}
          <section
            id="rjYatra"
            className="border-t border-dashed border-[#c95b4b]/30 pt-12"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono-code text-[10.5px] uppercase tracking-widest text-[#c95b4b]">
                ❖ 04 / Yatra · Travel Prints Off the Clock
              </div>
              <span className="font-mono-code text-[10.5px] opacity-70">
                Hover or click any vector arch print
              </span>
            </div>

            <div className="rj-yatra-stage space-y-6">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {RAJASTHANI_POSTCARDS.map((card, idx) => {
                  const active = idx === activeCardIdx;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onMouseEnter={() => setActiveCardIdx(idx)}
                      onClick={() => setActiveCardIdx(idx)}
                      className={`group relative flex flex-col items-center border p-3 transition duration-200 ${
                        active
                          ? "scale-[1.03] border-[#c95b4b] bg-[#c95b4b]/8 shadow-md"
                          : haveliNight
                            ? "border-[#2e3547] bg-[#161a26] hover:border-[#d98218]"
                            : "border-[#e0cbb0] bg-[#fffdf8] hover:border-[#c95b4b]"
                      }`}
                    >
                      <div className="relative h-32 w-full overflow-hidden rounded-t-[44px] border border-[#c95b4b]/50">
                        <MinimalVectorScene scene={card.scene} skyTop={card.skyTop} />
                      </div>
                      <div className="font-mono-code mt-2.5 text-[10px] font-bold tracking-wider text-[#d98218]">
                        {card.city}
                      </div>
                      <div className="text-[11.5px] font-semibold">{card.title}</div>
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-center">
                <div
                  ref={postcardRef}
                  className="relative flex w-full max-w-[460px] flex-col gap-3 border border-[#c95b4b]/60 bg-[#fffdf8] p-3.5 text-[#291719] shadow-xl sm:flex-row sm:items-center"
                >
                  <div className="h-32 w-full shrink-0 overflow-hidden border border-[#e0cbb0] sm:h-28 sm:w-36">
                    {activeCard.previewImage ? (
                      <img
                        src={activeCard.previewImage}
                        alt={activeCard.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <MinimalVectorScene scene={activeCard.scene} skyTop={activeCard.skyTop} />
                    )}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span
                        style={{ backgroundColor: activeCard.accent }}
                        className="font-mono-code px-2 py-0.5 text-[9.5px] font-bold tracking-wider text-white"
                      >
                        {activeCard.city}
                      </span>
                      <span className="font-mono-code text-[9.5px] text-[#7a5c53]">
                        ✦ FIELD NOTE
                      </span>
                    </div>
                    <h4 className="mt-1.5 text-[14px] font-bold">{activeCard.title}</h4>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-[#5c4038]">
                      {activeCard.caption}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Colophon */}
            <div className="mt-14 grid grid-cols-1 gap-6 border-t border-dashed border-[#c95b4b]/30 pt-7 font-mono-code text-[11.5px] sm:grid-cols-3">
              <div>
                <div className="text-[9.5px] uppercase tracking-widest opacity-60">
                  SHILP · BUILT WITH
                </div>
                <div className="mt-1 font-medium">
                  React, GSAP, Figma &amp; Chai <span className="text-[#c95b4b]">♥</span>
                </div>
              </div>

              <div>
                <div className="text-[9.5px] uppercase tracking-widest opacity-60">
                  ATELIER ROUTE
                </div>
                <div className="mt-1">
                  {DESIGNER_INFO.city} ↔ Rann &amp; Jaipur
                </div>
              </div>

              <div className="flex flex-wrap items-start gap-5 sm:justify-end">
                <button
                  type="button"
                  onClick={() => onCopyText(DESIGNER_INFO.email, "Sandesh Email copied")}
                  className="hover:text-[#c95b4b]"
                >
                  Sandesh
                </button>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="hover:text-[#c95b4b]"
                >
                  Patra · CV
                </button>
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="font-bold text-[#c95b4b] hover:underline"
                >
                  Top ↑
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* =============================================================
          3. PURE CLEAN EDITORIAL VECTOR RANN HORIZON + GUIDE & CAMEL SILHOUETTE
         ============================================================= */}
      <footer className="pointer-events-none relative mt-4 w-full overflow-hidden">
        <svg viewBox="0 0 1440 250" className="block h-56 w-full sm:h-68" preserveAspectRatio="xMidYMax slice">
          <defs>
            <linearGradient id="vecSky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={haveliNight ? "#0f131d" : "#faf5ed"} stopOpacity="0" />
              <stop offset="55%" stopColor={haveliNight ? "#1a223a" : "#f3cfa4"} stopOpacity="0.82" />
              <stop offset="100%" stopColor={haveliNight ? "#222b48" : "#e3a168"} stopOpacity="1" />
            </linearGradient>
            <radialGradient id="vecSunHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={haveliNight ? "#fef08a" : "#f59e0b"} stopOpacity="0.92" />
              <stop offset="60%" stopColor={haveliNight ? "#93c5fd" : "#f59e0b"} stopOpacity="0.22" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="vecDune1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={haveliNight ? "#20273e" : "#eac08b"} />
              <stop offset="100%" stopColor={haveliNight ? "#161c2e" : "#d3995b"} />
            </linearGradient>
            <linearGradient id="vecDune2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={haveliNight ? "#191f32" : "#deab71"} />
              <stop offset="100%" stopColor={haveliNight ? "#111524" : "#c08045"} />
            </linearGradient>
            <linearGradient id="vecDune3" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={haveliNight ? "#131826" : "#cc894c"} />
              <stop offset="100%" stopColor={haveliNight ? "#0b0e17" : "#ae6a32"} />
            </linearGradient>
          </defs>

          <rect width="1440" height="250" fill="url(#vecSky)" />

          {/* Clean Sun / Moon Disc with Atmospheric Haze */}
          <circle cx="1110" cy="126" r="88" fill="url(#vecSunHalo)" />
          <circle
            cx="1110"
            cy="126"
            r="32"
            fill={haveliNight ? "#fef08a" : "#fbbf24"}
            opacity="0.9"
          />

          {/* Distant Minimalist Silhouette Palace & Chhatri Skyline Embedded Deeply into Dune */}
          <path
            d="M890,190 L890,136 L915,136 L915,120 Q930,104 945,120 L945,136 L985,136 L985,112 Q1002,94 1020,112 L1020,136 L1055,136 L1055,122 Q1068,108 1082,122 L1082,190 Z"
            fill={haveliNight ? "#252f4b" : "#cf835a"}
            opacity="0.6"
          />
          {/* Crisp Single Subtle Saffron Pennant Flag */}
          <line x1="1002" y1="98" x2="1002" y2="82" stroke="#d98218" strokeWidth="1.2" opacity="0.85" />
          <polygon
            points="1002,82 1018,86 1002,90"
            fill="#d98218"
            opacity="0.85"
            className="rj-flag"
            style={{ transformBox: "fill-box" }}
          />

          {/* Layer 1: Smooth Far Dune */}
          <path d="M0,152 Q280,108 610,148 T1180,132 T1440,152 L1440,250 L0,250 Z" fill="url(#vecDune1)" />

          {/* Clean Silhouette Desert Palms Anchored into Back Dune (Zero Outlines) */}
          <g fill={haveliNight ? "#1a2238" : "#9c5e36"} opacity="0.55">
            <path d="M180,175 Q186,142 178,112 L183,112 Q191,142 186,175 Z" />
            <path d="M180,114 C162,106 150,114 144,122 C156,116 168,116 180,117 Z" />
            <path d="M180,112 C168,94 156,96 150,102 C162,102 172,106 180,113 Z" />
            <path d="M181,113 C198,102 212,110 218,118 C206,113 194,114 181,116 Z" />
            <path d="M181,112 C196,94 208,95 214,100 C202,102 192,106 181,113 Z" />
          </g>

          {/* Layer 2: Smooth Mid Dune Curve */}
          <path d="M0,176 Q340,140 720,174 T1360,156 T1440,178 L1440,250 L0,250 Z" fill="url(#vecDune2)" />

          {/* =======================================================
              CLEAN EDITORIAL SILHOUETTE VECTOR CARAVAN
              Minimal Rajasthani Guide leading sleek Camel (zero boxy borders)
             ======================================================= */}
          <g className="rj-caravan-mover">
            <g transform="translate(0, 96) scale(1.18)">
              <g className="rj-walk-bob">
                {/* Soft Contact Shadows */}
                <ellipse cx="78" cy="83" rx="42" ry="4.5" fill="#3a1c14" opacity="0.16" />
                <ellipse cx="152" cy="84" rx="14" ry="3.5" fill="#3a1c14" opacity="0.18" />

                {/* ---- CLEAN VECTOR CAMEL (No Heavy Cartoon Outlines) ---- */}
                <g>
                  {/* Far Back Legs (Muted Rear Shade) */}
                  <g transform="translate(56, 44)">
                    <g className="camel-leg-b">
                      <path
                        d="M1,0 L-3,20 L-1,39 L4,39 L4,20 L6,0 Z"
                        fill={haveliNight ? "#593e2e" : "#8a522a"}
                      />
                    </g>
                  </g>
                  <g transform="translate(94, 44)">
                    <g className="camel-leg-a">
                      <path
                        d="M1,0 L3,20 L1,39 L6,39 L7,20 L6,0 Z"
                        fill={haveliNight ? "#593e2e" : "#8a522a"}
                      />
                    </g>
                  </g>

                  {/* Fluid Tail */}
                  <path
                    d="M41,28 Q34,37 35,47"
                    fill="none"
                    stroke={haveliNight ? "#8c6147" : "#4a251b"}
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />

                  {/* Smooth Minimal Camel Body & Single Sloping Hump */}
                  <path
                    d="M41,34 C43,18 59,16 66,11 C74,4 83,4 89,14 C97,17 104,22 105,36 C104,48 92,50 86,50 L54,50 C43,49 41,42 41,34 Z"
                    fill={haveliNight ? "#a87452" : "#5e2f22"}
                  />

                  {/* Crisp Terracotta-Gold Rajasthani Vector Saddle Accent */}
                  <path
                    d="M55,19 C69,7 84,8 92,19 L90,37 C76,40 62,39 56,37 Z"
                    fill="#c95b4b"
                  />
                  <line x1="59" y1="27" x2="88" y2="27" stroke="#fbbf24" strokeWidth="1.6" strokeDasharray="4 3" />

                  {/* Near Foreground Legs */}
                  <g transform="translate(50, 44)">
                    <g className="camel-leg-a">
                      <path
                        d="M1,0 L-3,20 L-1,40 L5,40 L5,20 L7,0 Z"
                        fill={haveliNight ? "#a87452" : "#5e2f22"}
                      />
                    </g>
                  </g>
                  <g transform="translate(89, 44)">
                    <g className="camel-leg-b">
                      <path
                        d="M1,0 L4,20 L2,40 L8,40 L8,20 L7,0 Z"
                        fill={haveliNight ? "#a87452" : "#5e2f22"}
                      />
                    </g>
                  </g>

                  {/* Sleek S-Curve Neck & Camel Profile Head */}
                  <g transform="translate(99, 32)">
                    <g className="camel-head-bob">
                      <path
                        d="M0,6 C11,8 17,-4 21,-13 C24,-20 33,-20 39,-16 C42,-13 38,-8 31,-8 C24,-8 21,16 4,17 Z"
                        fill={haveliNight ? "#a87452" : "#5e2f22"}
                      />
                      <circle cx="15" cy="4" r="2.2" fill="#fbbf24" />
                    </g>
                  </g>
                </g>

                {/* Delicate Vector Lead Rope Rein */}
                <path
                  d="M 129 22 Q 137 33 145 45"
                  fill="none"
                  stroke={haveliNight ? "#f5e6c8" : "#4a251b"}
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  opacity="0.85"
                />

                {/* ---- CLEAN EDITORIAL VECTOR RAJASTHANI GUIDE ---- */}
                <g transform="translate(142, 18)">
                  {/* Rear Walking Leg */}
                  <g transform="translate(9, 41)">
                    <g className="guide-leg-b">
                      <path
                        d="M0,0 L-3,24 L3,25 L5,0 Z"
                        fill={haveliNight ? "#9ca3af" : "#78493b"}
                      />
                    </g>
                  </g>

                  {/* Clean Tunic Silhouette */}
                  <path
                    d="M4,18 Q10,16 16,18 L18,43 Q10,45 2,43 Z"
                    fill={haveliNight ? "#f3f4f6" : "#fffdf8"}
                  />
                  {/* Terracotta Sash */}
                  <rect x="3" y="34" width="14" height="3.5" fill="#c95b4b" />

                  {/* Front Walking Leg */}
                  <g transform="translate(11, 41)">
                    <g className="guide-leg-f">
                      <path
                        d="M0,0 L4,24 L10,24 L6,0 Z"
                        fill={haveliNight ? "#f3f4f6" : "#4a251b"}
                      />
                    </g>
                  </g>

                  {/* Minimal Staff Line & Rein Arm */}
                  <line x1="16" y1="22" x2="21" y2="66" stroke={haveliNight ? "#d98218" : "#4a251b"} strokeWidth="1.8" strokeLinecap="round" />

                  {/* Minimalist Profile Head + Saffron/Terracotta Pagri Turban */}
                  <circle cx="11" cy="11" r="4.8" fill={haveliNight ? "#b88a68" : "#4a251b"} />
                  <path
                    d="M4,10 C5,2 14,1 18,8 C13,10 7,10 4,10 Z"
                    fill="#d98218"
                  />
                  <path d="M5,9 Q1,14 2,19" fill="none" stroke="#c95b4b" strokeWidth="2.2" strokeLinecap="round" />
                </g>
              </g>
            </g>
          </g>

          {/* Layer 3: Smooth Foreground Dune Crest */}
          <path d="M0,206 Q380,178 760,206 T1440,192 L1440,250 L0,250 Z" fill="url(#vecDune3)" />
          <path d="M0,244 L1440,244 L1440,250 L0,250 Z" fill="#c95b4b" opacity="0.85" />
        </svg>
      </footer>
    </div>
  );
}

/**
 * Clean Editorial Minimal Travel-Poster Vector Art (Zero Chunky Borders)
 */
function MinimalVectorScene({ scene, skyTop }) {
  if (scene === "jaipur") {
    return (
      <svg viewBox="0 0 120 110" className="h-full w-full">
        <rect width="120" height="110" fill={skyTop} />
        <circle cx="92" cy="26" r="10" fill="#fde047" opacity="0.9" />
        <path d="M18,110 L18,40 L30,26 L42,40 L54,26 L66,40 L78,26 L90,40 L102,40 L102,110 Z" fill="#c95b4b" />
        {[0, 1, 2].map((row) =>
          [26, 45, 64, 83].map((wx) => (
            <path
              key={`${row}-${wx}`}
              d={`M ${wx} ${52 + row * 17} Q ${wx + 4.5} ${45 + row * 17} ${wx + 9} ${52 + row * 17} L ${wx + 9} ${58 + row * 17} L ${wx} ${58 + row * 17} Z`}
              fill="#faf5ed"
              opacity="0.92"
            />
          ))
        )}
      </svg>
    );
  }
  if (scene === "jodhpur") {
    return (
      <svg viewBox="0 0 120 110" className="h-full w-full">
        <rect width="120" height="110" fill={skyTop} />
        <polygon points="0,48 75,32 120,46 120,110 0,110" fill="#c7834c" />
        <rect x="24" y="18" width="66" height="22" fill="#d9925a" />
        <rect x="8" y="64" width="30" height="46" fill="#3b82f6" />
        <rect x="38" y="54" width="34" height="56" fill="#1d4ed8" />
        <rect x="72" y="66" width="40" height="44" fill="#60a5fa" />
        <rect x="49" y="72" width="10" height="14" rx="5" fill="#eff6ff" />
      </svg>
    );
  }
  if (scene === "jaisalmer") {
    return (
      <svg viewBox="0 0 120 110" className="h-full w-full">
        <rect width="120" height="110" fill={skyTop} />
        <circle cx="32" cy="30" r="14" fill="#ea580c" opacity="0.88" />
        <path d="M0,78 Q42,58 84,78 T120,68 L120,110 L0,110 Z" fill="#d97706" />
        <path d="M52,78 L52,44 Q65,28 78,44 Q91,28 104,44 L104,78 Z" fill="#f59e0b" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 110" className="h-full w-full">
      <rect width="120" height="110" fill={skyTop} />
      <rect x="0" y="64" width="120" height="46" fill="#0d9488" />
      <path d="M26,64 L26,44 L44,44 Q60,24 76,44 L94,44 L94,64 Z" fill="#fffdf8" />
      <line x1="20" y1="82" x2="100" y2="82" stroke="#99f6e4" strokeWidth="1.8" opacity="0.8" />
      <line x1="34" y1="94" x2="86" y2="94" stroke="#99f6e4" strokeWidth="1.4" opacity="0.65" />
    </svg>
  );
}
