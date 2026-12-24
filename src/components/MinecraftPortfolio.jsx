import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, SlidersHorizontal } from "lucide-react";
import BeforeAfterSlider from "./BeforeAfterSlider";
import MinecraftMiniGame from "./MinecraftMiniGame";
import {
  CRAFT_METRICS,
  DESIGNER_INFO,
  MC_BIOMES,
  MC_TRAITS,
  PROJECTS,
  RECOGNITION_LIST
} from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const ORE_BLOCKS = [
  { name: "Grass Block", top: "#5D9B3B", left: "#7B5133", right: "#633F26", speck: null },
  { name: "Gold Ore", top: "#9CA3AF", left: "#71717A", right: "#52525B", speck: "#FACC15" },
  { name: "Redstone Ore", top: "#71717A", left: "#52525B", right: "#3F3F46", speck: "#EF4444" },
  { name: "Diamond Block", top: "#22D3EE", left: "#06B6D4", right: "#0891B2", speck: "#E0F2FE" }
];

/**
 * Interactive Minecraft-Inspired Craft Portfolio:
 * Overworld Daylight <-> Torchlit Bedrock Night modes, chiseled bevel UI panels,
 * interactive click-to-mine isometric Voxel Ore Block (+XP), ScrollTrigger Chest
 * Case Studies with Wireframe Diff, 4 Biome Diorama Frames, an animated Overworld
 * horizon where a blocky traveler & wolf walk across cherry-grove plains, and a
 * working fixed bottom Minecraft Hotbar (keys 1-7).
 */
export default function MinecraftPortfolio({
  mcNight,
  onToggleNight,
  onOpenProject,
  onOpenResume,
  onCopyText,
  onShowToast
}) {
  const [activeNav, setActiveNav] = useState("mcSpawn");
  const [diffProjId, setDiffProjId] = useState(null);
  const [activeBiomeIdx, setActiveBiomeIdx] = useState(1);
  const [oreIdx, setOreIdx] = useState(0);
  const [xpLevel, setXpLevel] = useState(26);
  const [xpBurst, setXpBurst] = useState(false);

  const rootRef = useRef(null);
  const leverRef = useRef(null);
  const blockRef = useRef(null);
  const mapCardRef = useRef(null);

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

  useEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      // Hero Stagger Sequence
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTl
        .from(".mc-hero-stagger", {
          y: 20,
          opacity: 0,
          duration: 0.55,
          stagger: 0.09
        })
        .from(
          ".mc-xp-fill",
          { scaleX: 0, transformOrigin: "left center", duration: 0.6 },
          "-=0.25"
        )
        .from(
          ".mc-trait",
          {
            y: 14,
            opacity: 0,
            scale: 0.9,
            duration: 0.42,
            stagger: 0.08,
            ease: "back.out(1.6)"
          },
          "-=0.25"
        );

      // Drifting Blocky Clouds & Flying Pixel Bee
      gsap.to(".mc-cloud", {
        x: 40,
        duration: 10,
        repeat: -1,
        yoyo: true,
        stagger: 2,
        ease: "sine.inOut"
      });

      gsap.fromTo(
        ".mc-sky-bee",
        { x: -80, y: 10 },
        {
          x: () => window.innerWidth + 100,
          y: -14,
          duration: 22,
          repeat: -1,
          ease: "none"
        }
      );

      gsap.to(".mc-bee-bob", {
        y: -5,
        duration: 0.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      gsap.to(".mc-star", {
        opacity: 0.2,
        duration: 1.1,
        repeat: -1,
        yoyo: true,
        stagger: 0.25,
        ease: "steps(2)"
      });

      // Scroll-Scrubbed Isometric Block Floating
      gsap.to(".mc-ore-float", {
        y: -8,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // ScrollTrigger Section Reveals
      gsap.from(".mc-about-reveal", {
        scrollTrigger: { trigger: "#mcAbout", start: "top 82%", once: true },
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.12,
        ease: "power3.out"
      });

      gsap.from(".mc-work-card", {
        scrollTrigger: { trigger: "#mcWork", start: "top 80%", once: true },
        y: 26,
        opacity: 0,
        duration: 0.58,
        stagger: 0.12,
        ease: "power3.out"
      });

      gsap.from(".mc-xp-bar", {
        scrollTrigger: { trigger: "#mcXp", start: "top 82%", once: true },
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out"
      });

      gsap.from(".mc-adv-row", {
        scrollTrigger: { trigger: "#mcXp", start: "top 75%", once: true },
        x: -20,
        opacity: 0,
        duration: 0.48,
        stagger: 0.08,
        ease: "power2.out"
      });

      gsap.from(".mc-biome-stage", {
        scrollTrigger: { trigger: "#mcBiomes", start: "top 82%", once: true },
        y: 24,
        opacity: 0,
        duration: 0.62,
        ease: "power3.out"
      });

      gsap.from(".mc-arcade-stage", {
        scrollTrigger: { trigger: "#mcGame", start: "top 85%", once: true },
        y: 22,
        opacity: 0,
        duration: 0.55,
        ease: "power3.out"
      });

      // Bottom Overworld Walking Blocky Traveler + Bounding Wolf
      const overworldTween = gsap.fromTo(
        ".mc-walker-mover",
        { x: -220 },
        {
          x: 1560,
          duration: 28,
          repeat: -1,
          ease: "none"
        }
      );
      overworldTween.progress(0.28);

      gsap.to(".mc-walk-bob", {
        y: -3,
        duration: 0.36,
        repeat: -1,
        yoyo: true,
        ease: "steps(2)"
      });

      gsap.fromTo(
        ".mc-stride-a",
        { rotation: -18 },
        {
          rotation: 18,
          transformOrigin: "top center",
          duration: 0.36,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        }
      );
      gsap.fromTo(
        ".mc-stride-b",
        { rotation: 18 },
        {
          rotation: -18,
          transformOrigin: "top center",
          duration: 0.36,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        }
      );

      // Drifting Cherry Blossom Petals in Bottom Horizon
      gsap.to(".mc-petal", {
        y: 22,
        x: 14,
        opacity: 0.1,
        duration: 2.8,
        repeat: -1,
        stagger: 0.35,
        ease: "none"
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  // Keyboard shortcuts 1–8 matching Minecraft Hotbar slots
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.key === "1") scrollToSection("mcSpawn");
      if (e.key === "2") scrollToSection("mcAbout");
      if (e.key === "3") scrollToSection("mcWork");
      if (e.key === "4") scrollToSection("mcXp");
      if (e.key === "5") scrollToSection("mcBiomes");
      if (e.key === "6") scrollToSection("mcGame");
      if (e.key === "7") onToggleNight();
      if (e.key === "8") onOpenResume();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onToggleNight, onOpenResume]);

  // Animate Biome Explorer Pop-out Card on Switch
  useEffect(() => {
    if (!mapCardRef.current) return;
    gsap.fromTo(
      mapCardRef.current,
      { y: -12, opacity: 0.4, scale: 0.94, rotation: -3 },
      { y: 0, opacity: 1, scale: 1, rotation: -1, duration: 0.35, ease: "back.out(1.6)" }
    );
  }, [activeBiomeIdx]);

  // Scroll-Spy Active Nav
  useEffect(() => {
    const ids = ["mcSpawn", "mcAbout", "mcWork", "mcXp", "mcBiomes", "mcGame"];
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

  const handleMineOre = () => {
    const nextOre = (oreIdx + 1) % ORE_BLOCKS.length;
    setOreIdx(nextOre);
    setXpLevel((lvl) => lvl + 1);
    setXpBurst(true);
    setTimeout(() => setXpBurst(false), 650);
    if (blockRef.current) {
      gsap.fromTo(
        blockRef.current,
        { scale: 0.82, rotation: -8 },
        { scale: 1, rotation: 0, duration: 0.42, ease: "elastic.out(1, 0.4)" }
      );
    }
    onShowToast(`Mined ${ORE_BLOCKS[nextOre].name}! +1 XP Lvl`);
  };

  const handleGameLevelUp = (gameScore) => {
    setXpLevel((lvl) => lvl + 1);
    onShowToast(`Arcade Milestone (${gameScore} pts)! +1 XP Lvl`);
  };

  const handlePullLever = () => {
    if (leverRef.current) {
      gsap.fromTo(
        leverRef.current,
        { y: 16 },
        { y: 0, duration: 0.55, ease: "elastic.out(1, 0.4)" }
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
    setActiveNav("mcSpawn");
  };

  const activeBiome = MC_BIOMES[activeBiomeIdx] || MC_BIOMES[0];
  const currentOre = ORE_BLOCKS[oreIdx];

  return (
    <div
      ref={rootRef}
      style={{
        backgroundColor: mcNight ? "#11131a" : "#f1efe9",
        backgroundImage: mcNight
          ? "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)"
          : "linear-gradient(to right, rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.04) 1px, transparent 1px)",
        backgroundSize: "24px 24px"
      }}
      className={`relative min-h-screen w-full overflow-x-hidden transition-colors duration-500 ${mcNight ? "text-[#f4f4f5]" : "text-[#18181b]"
        }`}
    >
      {/* =============================================================
          1. FULL-WIDTH MINECRAFT OVERWORLD SKY + LEVER SWITCH
         ============================================================= */}
      <header
        className="relative h-44 w-full overflow-hidden transition-colors duration-500 sm:h-48"
        style={{
          background: mcNight
            ? "linear-gradient(180deg, rgba(16,20,38,0.98) 0%, rgba(17,19,26,0) 100%)"
            : "linear-gradient(180deg, rgba(135,206,235,0.88) 0%, rgba(186,230,253,0.45) 58%, rgba(241,239,233,0) 100%)"
        }}
      >
        {/* Top Chiseled Grass & Dirt Block Trim */}
        <div className="pointer-events-none flex h-3 w-full">
          {Array.from({ length: 48 }).map((_, i) => (
            <div
              key={`top-blk-${i}`}
              className="h-full flex-1 border-r border-black/15"
              style={{
                background: i % 2 === 0 ? "#5d9b3b" : "#6ab044",
                borderBottom: "3px solid #7b5133"
              }}
            />
          ))}
        </div>

        {/* Square Sun / Moon + Blocky Clouds + Flying Pixel Bee */}
        <svg viewBox="0 0 1200 120" className="pointer-events-none absolute inset-x-0 top-3 h-32 w-full" shapeRendering="crispEdges">
          {mcNight ? (
            <g>
              <rect x="86" y="24" width="32" height="32" fill="#fef08a" />
              <rect x="94" y="30" width="8" height="8" fill="#cbd5e1" opacity="0.5" />
              {[
                [210, 22],
                [360, 44],
                [540, 18],
                [770, 32],
                [990, 24]
              ].map(([sx, sy], si) => (
                <rect key={`st-${si}`} x={sx} y={sy} width="4" height="4" fill="#ffffff" className="mc-star" />
              ))}
            </g>
          ) : (
            <g>
              <rect x="82" y="20" width="38" height="38" fill="#fde047" />
              <rect x="88" y="26" width="26" height="26" fill="#facc15" />
            </g>
          )}

          {/* Blocky Minecraft White Clouds */}
          <g className="mc-cloud" fill={mcNight ? "#242a3d" : "#ffffff"} opacity="0.92">
            <rect x="190" y="34" width="90" height="16" />
            <rect x="210" y="22" width="46" height="12" />
            <rect x="590" y="28" width="110" height="18" />
            <rect x="615" y="16" width="58" height="12" />
            <rect x="920" y="42" width="84" height="14" />
          </g>

          {/* Flying Minecraft Pixel Bee */}
          <g className="mc-sky-bee">
            <g className="mc-bee-bob" transform="translate(0, 38)">
              <rect x="10" y="6" width="18" height="12" fill="#facc15" />
              <rect x="15" y="6" width="4" height="12" fill="#18181b" />
              <rect x="22" y="6" width="4" height="12" fill="#18181b" />
              <rect x="14" y="0" width="8" height="6" fill="#e0f2fe" opacity="0.85" />
              <rect x="28" y="9" width="2" height="3" fill="#18181b" />
            </g>
          </g>
        </svg>

        {/* Top Minecraft GUI Server Bar */}
        <div className="relative z-20 mx-auto flex max-w-5xl items-center justify-between px-5 pt-4 sm:px-10">
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-3 text-left transition hover:opacity-85"
          >
            {/* Pixelated Minecraft Skin Face Avatar */}
            <svg viewBox="0 0 16 16" className="mc-panel h-9 w-9 shrink-0 bg-[#eab38f]" shapeRendering="crispEdges">
              <rect x="0" y="0" width="16" height="4" fill="#271911" />
              <rect x="0" y="4" width="2" height="3" fill="#271911" />
              <rect x="14" y="4" width="2" height="3" fill="#271911" />
              <rect x="3" y="7" width="3" height="2" fill="#ffffff" />
              <rect x="4" y="7" width="2" height="2" fill="#0ea5e9" />
              <rect x="10" y="7" width="3" height="2" fill="#ffffff" />
              <rect x="10" y="7" width="2" height="2" fill="#0ea5e9" />
              <rect x="6" y="10" width="4" height="2" fill="#b06c49" />
              <rect x="5" y="12" width="6" height="2" fill="#5a311e" />
            </svg>
            <div>
              <div className="font-pixel-mc text-[13px] font-bold leading-tight">
                {DESIGNER_INFO.name}
              </div>
              <div className="font-mono-code text-[10px] opacity-75">
                Overworld · {DESIGNER_INFO.city}
              </div>
            </div>
          </button>

          <nav className="font-pixel-mc mr-20 flex items-center gap-2.5 text-[11px] sm:mr-28 sm:gap-3.5">
            <button
              type="button"
              onClick={() => onCopyText(DESIGNER_INFO.email, "Copied email")}
              className={`mc-btn px-2.5 py-1 ${mcNight ? "bg-[#27272a]" : "bg-[#e4e4e7]"}`}
            >
              Email
            </button>
            <button
              type="button"
              onClick={() => onShowToast("Opening LinkedIn profile")}
              className={`mc-btn hidden items-center gap-1 px-2.5 py-1 sm:inline-flex ${mcNight ? "bg-[#27272a]" : "bg-[#e4e4e7]"
                }`}
            >
              LinkedIn <ArrowUpRight size={11} />
            </button>
            <button
              type="button"
              onClick={onOpenResume}
              className="mc-btn bg-[#5d9b3b] px-3 py-1 font-bold text-white"
            >
              Resume
            </button>
          </nav>
        </div>

        {/* Hanging Redstone Lantern / Daylight Switch Top-Right */}
        <button
          ref={leverRef}
          type="button"
          onClick={handlePullLever}
          title="Pull Redstone Lantern for Night / Daylight"
          className="group absolute top-3 right-5 z-30 flex flex-col items-end pr-1 focus:outline-none sm:right-10"
        >
          <div className="mr-[11px] h-14 w-[2px] bg-[#3f3f46]" />
          <div className="flex items-center gap-2">
            <span className="font-pixel-mc text-[10px] opacity-85 group-hover:opacity-100">
              {mcNight ? "Daylight" : "Night"}
            </span>
            {/* Blocky Redstone Lantern */}
            <svg viewBox="0 0 20 24" className="h-7 w-6 transition group-hover:scale-110" shapeRendering="crispEdges">
              <rect x="4" y="2" width="12" height="4" fill="#3f3f46" />
              <rect x="2" y="6" width="16" height="16" fill="#27272a" />
              <rect
                x="5"
                y="9"
                width="10"
                height="10"
                fill={mcNight ? "#ef4444" : "#facc15"}
              />
              <rect x="7" y="11" width="6" height="6" fill={mcNight ? "#fca5a5" : "#fef08a"} />
            </svg>
          </div>
        </button>
      </header>

      {/* =============================================================
          2. STICKY LEFT HUD INDEX + PRIMARY CRAFT CONTENT
         ============================================================= */}
      <main className="relative mx-auto flex max-w-5xl gap-8 px-5 pt-2 pb-16 sm:px-10">
        <aside className="sticky top-12 hidden h-fit w-40 shrink-0 pt-6 md:block">
          <nav className="font-pixel-mc flex flex-col gap-3.5 text-[11px]">
            {[
              { id: "mcSpawn", code: "01", label: "SPAWN" },
              { id: "mcAbout", code: "02", label: "ABOUT ME" },
              { id: "mcWork", code: "03", label: "CRAFTED" },
              { id: "mcXp", code: "04", label: "XP & SKILLS" },
              { id: "mcBiomes", code: "05", label: "BIOMES" },
              { id: "mcGame", code: "06", label: "ARCADE" }
            ].map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`flex items-center gap-2 text-left transition ${active
                    ? "font-bold text-[#16a34a]"
                    : mcNight
                      ? "text-[#71717a] hover:text-[#f4f4f5]"
                      : "text-[#71717a] hover:text-[#18181b]"
                    }`}
                >
                  <span className="text-[#06b6d4]">{active ? "◆" : "·"}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <div className="min-w-0 flex-1 space-y-24">
          {/* ---------------------------------------------------------
              01 · SPAWN HERO + CLICKABLE MINING ORE BLOCK
             --------------------------------------------------------- */}
          <section id="mcSpawn" className="pt-2">
            {/* Golden Apple / Spawn Greeting Pill */}
            <div className="mc-hero-stagger mc-panel mb-5 inline-flex items-center gap-2.5 bg-[var(--ui-bg)] px-3 py-1 font-pixel-mc text-[11px]">
              <svg viewBox="0 0 14 14" className="h-4 w-4 shrink-0" shapeRendering="crispEdges">
                <rect x="6" y="1" width="2" height="2" fill="#78350f" />
                <rect x="4" y="3" width="6" height="2" fill="#facc15" />
                <rect x="2" y="5" width="10" height="6" fill="#eab308" />
                <rect x="4" y="6" width="2" height="2" fill="#fef08a" />
                <rect x="4" y="11" width="6" height="2" fill="#ca8a04" />
              </svg>
              <span className="font-bold text-[#16a34a]">{greeting}</span>
              <span className="font-mono-code text-[11px] opacity-75">
                · Spawn: {DESIGNER_INFO.city}
              </span>
            </div>

            <div className="relative pr-4 sm:pr-36">
              <h1 className="mc-hero-stagger max-w-[660px] text-[30px] leading-[1.18] font-semibold tracking-[-0.025em] sm:text-[42px]">
                I’m {DESIGNER_INFO.name.split(" ")[0]}. Crafting{" "}
                <span className="font-display-bento font-normal italic text-[#16a34a]">
                  clear &amp; trusty products
                </span>{" "}
                block by block, building{" "}
                <span className="font-display-bento font-normal italic text-[#0891b2]">
                  with AI
                </span>
                , and shipping{" "}
                <span className="font-display-bento font-normal italic">in living code</span>.
              </h1>

              {/* Interactive Click-to-Mine Isometric Voxel Ore Block */}
              <button
                ref={blockRef}
                type="button"
                onClick={handleMineOre}
                title="Click block to mine & gain XP!"
                className="mc-ore-float group absolute top-0 right-0 hidden flex-col items-center focus:outline-none sm:flex"
              >
                <div className="relative">
                  {xpBurst && (
                    <span className="font-pixel-mc pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 animate-bounce text-[11px] font-bold text-[#22c55e]">
                      +1 XP
                    </span>
                  )}
                  <svg viewBox="0 0 80 88" className="h-24 w-22 drop-shadow-md">
                    <polygon points="40,6 74,24 40,42 6,24" fill={currentOre.top} stroke="#18181b" strokeWidth="2" />
                    <polygon points="6,24 40,42 40,80 6,62" fill={currentOre.left} stroke="#18181b" strokeWidth="2" />
                    <polygon points="74,24 40,42 40,80 74,62" fill={currentOre.right} stroke="#18181b" strokeWidth="2" />
                    {currentOre.speck ? (
                      <g fill={currentOre.speck}>
                        <rect x="16" y="42" width="6" height="6" />
                        <rect x="26" y="54" width="7" height="6" />
                        <rect x="52" y="44" width="6" height="6" />
                        <rect x="46" y="60" width="7" height="5" />
                      </g>
                    ) : (
                      <g fill="#5d9b3b">
                        <polygon points="6,24 40,42 40,51 6,33" />
                        <polygon points="74,24 40,42 40,51 74,33" fill="#4c822f" />
                      </g>
                    )}
                  </svg>
                </div>
                <span className="font-pixel-mc mt-1 text-[9.5px] opacity-70 group-hover:text-[#16a34a] group-hover:opacity-100">
                  [Click to Mine]
                </span>
              </button>
            </div>

            {/* XP Level Tenure Bar */}
            <div className="mc-hero-stagger mt-8 font-mono-code text-[13px]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-pixel-mc rounded bg-[#16a34a] px-2 py-0.5 text-[10px] font-bold text-white">
                  LVL {xpLevel}
                </span>
                <span>Currently Senior UX Designer at</span>
                <span className="font-bold text-[#16a34a]">{DESIGNER_INFO.currentCompany}</span>
              </div>

              <div className="mt-2.5 flex items-center gap-2.5 text-[10.5px]">
                <span className="font-pixel-mc">2021</span>
                <div className="h-3 w-44 border-2 border-[var(--ui-border)] bg-black/20 p-[1px]">
                  <div className="mc-xp-fill h-full w-full bg-gradient-to-r from-[#22c55e] to-[#4ade80]" />
                </div>
                <span className="font-pixel-mc">2026</span>
              </div>
            </div>

            <p className="mc-hero-stagger mt-5 max-w-xl text-[14px] leading-relaxed opacity-80">
              {DESIGNER_INFO.bio}
            </p>

            {/* 4 Chiseled Enchanted Item Slot Badges */}
            <div className="mt-7 flex flex-wrap gap-3.5">
              {MC_TRAITS.map((trait) => (
                <div
                  key={trait.label}
                  style={{ transform: `rotate(${trait.tilt})` }}
                  className="mc-trait mc-panel bg-[var(--ui-bg)] px-3.5 py-1.5 transition-transform duration-200 hover:-translate-y-0.5 hover:rotate-0"
                >
                  <div className="font-pixel-mc text-[8.5px] font-bold text-[#06b6d4]">
                    {trait.tag}
                  </div>
                  <div className="font-mono-code text-[12px] font-semibold">
                    {trait.label}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ---------------------------------------------------------
              02 · ABOUT ME (PIXEL-TO-REAL PORTRAIT + MINIMAL BIO)
             --------------------------------------------------------- */}
          <section id="mcAbout" className="border-t-2 border-dashed border-[var(--ui-border)]/35 pt-12">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
              {/* One Side: Single Framed Photo (Minecraft Pixel -> Hover Real Image) */}
              <div className="mc-about-reveal md:col-span-5">
                <PixelRevealPortrait src="/about-portrait.jpg" alt={DESIGNER_INFO.name} />
              </div>

              {/* Other Side: Clean About Me + Minimal Personal Details */}
              <div className="mc-about-reveal md:col-span-7">
                <div className="font-pixel-mc text-[11px] font-bold text-[#16a34a]">
                  02 / ABOUT ME
                </div>
                <h2 className="mt-1.5 text-[24px] leading-snug font-semibold tracking-tight sm:text-[28px]">
                  A calm mind behind{" "}
                  <span className="font-display-bento font-normal italic text-[#0891b2]">
                    playful systems.
                  </span>
                </h2>

                <p className="mt-4 text-[14px] leading-relaxed opacity-85">
                  I’m <span className="font-semibold">{DESIGNER_INFO.name}</span>, a Product &amp; UX
                  Designer based in <span className="font-medium">{DESIGNER_INFO.city}</span> and an
                  NID Ahmedabad graduate. Currently crafting Design Systems &amp; AI interfaces at{" "}
                  <span className="font-semibold text-[#16a34a]">{DESIGNER_INFO.currentCompany}</span>.
                </p>

                <p className="mt-3 text-[13.5px] leading-relaxed opacity-75">
                  I enjoy turning messy workflows into simple, tactile digital products — moving
                  smoothly from first sketches in Figma to interactive frontend code. Off the clock,
                  you’ll find me shooting 35mm street frames and brewing slow morning coffee.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-dashed border-[var(--ui-border)]/30 pt-4 font-mono-code text-[11.5px]">
                  <span className="mc-panel bg-[var(--ui-bg)] px-2.5 py-1 text-[11px]">
                    Base: {DESIGNER_INFO.city}, IN
                  </span>
                  <button
                    type="button"
                    onClick={() => onCopyText(DESIGNER_INFO.email, "Copied email")}
                    className="mc-btn bg-[var(--ui-bg)] px-2.5 py-1 text-[11px] hover:text-[#16a34a]"
                  >
                    {DESIGNER_INFO.email}
                  </button>
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="font-pixel-mc ml-auto text-[10.5px] font-bold text-[#16a34a] hover:underline"
                  >
                    Resume →
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* ---------------------------------------------------------
              03 · CRAFTED WORK (CHEST INVENTORY CASE STUDIES)
             --------------------------------------------------------- */}
          <section id="mcWork" className="border-t-2 border-dashed border-[var(--ui-border)]/35 pt-12">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
              <div>
                <div className="font-pixel-mc text-[11px] font-bold text-[#16a34a]">
                  03 / CRAFTED CHEST
                </div>
                <h2 className="mt-1 text-[23px] font-semibold tracking-tight">
                  Shipped builds &amp; real-world impact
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
                    className="mc-work-card mc-panel group flex flex-col justify-between bg-[var(--ui-bg)] p-4 transition-transform duration-200 hover:-translate-y-1"
                  >
                    <div>
                      <div className="mb-3 flex items-center justify-between text-[11px]">
                        <span className="font-pixel-mc font-bold text-[#16a34a]">
                          {proj.num} · {proj.name}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span className="font-pixel-mc border border-[#16a34a] bg-[#16a34a]/15 px-2 py-0.5 text-[9.5px] font-bold text-[#16a34a]">
                            {proj.impact}
                          </span>
                          <button
                            type="button"
                            onClick={() => setDiffProjId(isDiff ? null : proj.id)}
                            className="mc-btn inline-flex items-center gap-1 bg-[var(--ui-hover)] px-2 py-0.5 font-pixel-mc text-[9.5px]"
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
                          className="block h-48 w-full overflow-hidden border-2 border-[var(--ui-border)] bg-black"
                        >
                          <img
                            src={proj.image}
                            alt={proj.title}
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                          />
                        </button>
                      )}

                      <h3 className="mt-3.5 text-[16px] font-semibold">{proj.title}</h3>
                      <p className="mt-1 text-[12.5px] leading-relaxed opacity-75">
                        {proj.subtitle}
                      </p>
                    </div>

                    <div className="mt-3.5 flex items-center justify-between border-t border-dashed border-[var(--ui-border)]/40 pt-2.5 font-mono-code text-[11px]">
                      <span className="opacity-70">{proj.role}</span>
                      <button
                        type="button"
                        onClick={() => onOpenProject(proj)}
                        className="font-pixel-mc inline-flex items-center gap-1 text-[10.5px] font-bold text-[#0891b2] hover:underline"
                      >
                        Inspect <ArrowUpRight size={12} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* ---------------------------------------------------------
              04 · XP BARS & ADVANCEMENTS
             --------------------------------------------------------- */}
          <section id="mcXp" className="border-t-2 border-dashed border-[var(--ui-border)]/35 pt-12">
            <div className="font-pixel-mc mb-5 text-[11px] font-bold text-[#16a34a]">
              04 / ENCHANTMENTS &amp; ADVANCEMENTS
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="mc-panel space-y-4 bg-[var(--ui-bg)] p-4 lg:col-span-5">
                {CRAFT_METRICS.map((cm) => (
                  <div key={cm.name}>
                    <div className="mb-1 flex items-center justify-between text-[12px]">
                      <span className="font-medium">{cm.name}</span>
                      <span className="font-pixel-mc text-[9.5px] text-[#16a34a]">
                        {cm.tag}
                      </span>
                    </div>
                    <div className="h-3 w-full border-2 border-[var(--ui-border)] bg-black/15 p-[1px]">
                      <div
                        style={{ width: `${cm.val}%` }}
                        className="mc-xp-bar h-full bg-[#22c55e]"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mc-panel divide-y-2 divide-[var(--ui-border)]/25 bg-[var(--ui-bg)] lg:col-span-7">
                {RECOGNITION_LIST.map((item) => (
                  <div
                    key={item.title}
                    className="mc-adv-row flex flex-col justify-between gap-1 px-4 py-3 transition hover:bg-[#22c55e]/8 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="text-[13px] font-semibold">
                        <span className="mr-2 font-pixel-mc text-[10px] text-[#eab308]">★</span>
                        {item.title}
                      </div>
                      <div className="font-mono-code pl-5 text-[11px] opacity-70">{item.org}</div>
                    </div>
                    <span className="font-pixel-mc text-[10.5px] font-bold text-[#0891b2]">
                      {item.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ---------------------------------------------------------
              05 · BIOMES GALLERY & EXPLORER MAP CARD
             --------------------------------------------------------- */}
          <section id="mcBiomes" className="border-t-2 border-dashed border-[var(--ui-border)]/35 pt-12">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="font-pixel-mc text-[11px] font-bold text-[#16a34a]">
                05 / BIOMES OFF THE CLOCK
              </div>
              <span className="font-mono-code text-[10.5px] opacity-70">
                Hover or click any biome slot
              </span>
            </div>

            <div className="mc-biome-stage space-y-6">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {MC_BIOMES.map((b, idx) => {
                  const active = idx === activeBiomeIdx;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onMouseEnter={() => setActiveBiomeIdx(idx)}
                      onClick={() => setActiveBiomeIdx(idx)}
                      className={`mc-panel flex flex-col items-center bg-[var(--ui-bg)] p-3 transition ${active ? "scale-[1.03] ring-2 ring-[#22c55e]" : "opacity-85 hover:opacity-100"
                        }`}
                    >
                      <div className="h-28 w-full overflow-hidden border-2 border-[var(--ui-border)]">
                        <VoxelBiomeThumb scene={b.scene} skyTop={b.skyTop} />
                      </div>
                      <div className="font-pixel-mc mt-2.5 text-[9px] font-bold text-[#0891b2]">
                        {b.biome}
                      </div>
                      <div className="text-[11.5px] font-semibold">{b.title}</div>
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-center">
                <div
                  ref={mapCardRef}
                  className="mc-panel flex w-full max-w-[460px] flex-col gap-3 bg-[#fdf6e3] p-3.5 text-[#18181b] sm:flex-row sm:items-center"
                >
                  <div className="h-32 w-full shrink-0 overflow-hidden border-2 border-[#3f3f46] sm:h-28 sm:w-36">
                    {activeBiome.previewImage ? (
                      <img
                        src={activeBiome.previewImage}
                        alt={activeBiome.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <VoxelBiomeThumb scene={activeBiome.scene} skyTop={activeBiome.skyTop} />
                    )}
                  </div>
                  <div className="flex-1">
                    <span
                      style={{ backgroundColor: activeBiome.accent }}
                      className="font-pixel-mc inline-block px-2 py-0.5 text-[9px] font-bold text-white"
                    >
                      {activeBiome.biome}
                    </span>
                    <h4 className="mt-1.5 text-[14px] font-bold">{activeBiome.title}</h4>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-[#3f3f46]">
                      {activeBiome.caption}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ---------------------------------------------------------
              06 · PLAYABLE MINECRAFT MINI-GAME (OVERWORLD RUNNER)
             --------------------------------------------------------- */}
          <section id="mcGame" className="mc-arcade-stage border-t-2 border-dashed border-[var(--ui-border)]/35 pt-12">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <div className="font-pixel-mc text-[11px] font-bold text-[#16a34a]">
                06 / PLAY OVERWORLD RUNNER
              </div>
              <span className="font-mono-code text-[10.5px] opacity-70">
                Dodge Creepers · Collect Gems for +XP
              </span>
            </div>
            <MinecraftMiniGame mcNight={mcNight} onScoreLevelUp={handleGameLevelUp} />

            {/* Server Colophon */}
            <div className="mt-14 grid grid-cols-1 gap-6 border-t-2 border-dashed border-[var(--ui-border)]/35 pt-7 font-mono-code text-[11.5px] sm:grid-cols-3">
              <div>
                <div className="font-pixel-mc text-[9.5px] opacity-65">CRAFTED WITH</div>
                <div className="mt-1 font-medium">React, GSAP, Redstone &amp; Coffee</div>
              </div>
              <div>
                <div className="font-pixel-mc text-[9.5px] opacity-65">SERVER SEED</div>
                <div className="mt-1">{DESIGNER_INFO.city} · Overworld</div>
              </div>
              <div className="flex flex-wrap items-start gap-4 sm:justify-end">
                <button
                  type="button"
                  onClick={() => onCopyText(DESIGNER_INFO.email, "Copied email")}
                  className="hover:text-[#16a34a]"
                >
                  Email
                </button>
                <button type="button" onClick={onOpenResume} className="hover:text-[#16a34a]">
                  Resume
                </button>
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="font-pixel-mc font-bold text-[#16a34a] hover:underline"
                >
                  Spawn ↑
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* =============================================================
          3. ANIMATED MINECRAFT OVERWORLD HORIZON (WALKING TRAVELER + WOLF)
         ============================================================= */}
      <footer className="pointer-events-none relative mt-2 w-full overflow-hidden pb-20">
        <svg viewBox="0 0 1440 220" className="block h-52 w-full sm:h-60" preserveAspectRatio="xMidYMax slice" shapeRendering="crispEdges">
          {/* Overworld Sunset Horizon Sky */}
          <rect
            width="1440"
            height="220"
            fill={mcNight ? "#141829" : "#cde8f7"}
            opacity="0.7"
          />

          {/* Distant Blocky Mesa / Mountain Steps */}
          <polygon
            points="0,150 120,150 120,118 280,118 280,136 480,136 480,96 720,96 720,126 980,126 980,86 1220,86 1220,118 1440,118 1440,220 0,220"
            fill={mcNight ? "#1f2438" : "#9ec4d9"}
          />

          {/* Blocky Voxel Oak & Cherry Blossom Trees Rooted on Grass Line */}
          {/* Oak Tree Left */}
          <rect x="170" y="108" width="16" height="44" fill="#6b4423" />
          <rect x="148" y="72" width="60" height="40" fill="#4e8a30" />
          <rect x="158" y="58" width="40" height="16" fill="#5d9b3b" />

          {/* Pink Cherry Blossom Tree Right */}
          <rect x="1080" y="96" width="18" height="56" fill="#522c32" />
          <rect x="1044" y="56" width="88" height="42" fill="#f472b6" />
          <rect x="1058" y="42" width="60" height="16" fill="#f9a8d4" />
          {/* Falling Pink Blossom Petals */}
          {[1055, 1072, 1105, 1122].map((px, pi) => (
            <rect
              key={`pet-${pi}`}
              x={px}
              y={96 + (pi % 2) * 8}
              width="5"
              height="5"
              fill="#fbcfe8"
              className="mc-petal"
            />
          ))}

          {/* Animated Walking Blocky Explorer + Wolf Along Grassy Plains (y=108..152) */}
          <g className="mc-walker-mover">
            <g transform="translate(0, 96)">
              <g className="mc-walk-bob">
                {/* Blocky Traveler Player Walking Right */}
                <g transform="translate(76, 0)">
                  {/* Legs */}
                  <g transform="translate(4, 34)">
                    <g className="mc-stride-b">
                      <rect x="0" y="0" width="7" height="22" fill="#312e81" />
                    </g>
                  </g>
                  <g transform="translate(8, 34)">
                    <g className="mc-stride-a">
                      <rect x="0" y="0" width="7" height="22" fill="#4338ca" />
                    </g>
                  </g>
                  {/* Cyan Tunic Torso */}
                  <rect x="3" y="14" width="13" height="20" fill="#06b6d4" />
                  {/* Walking Torch Arm */}
                  <g transform="translate(10, 16)">
                    <g className="mc-stride-b">
                      <rect x="0" y="0" width="6" height="17" fill="#d99a74" />
                      {/* Glowing Torch Held Out */}
                      <rect x="4" y="12" width="3" height="14" fill="#78350f" transform="rotate(-35 4 12)" />
                      <rect x="10" y="5" width="5" height="5" fill="#fde047" />
                    </g>
                  </g>
                  {/* Pixel Player Head */}
                  <rect x="2" y="0" width="15" height="14" fill="#eab38f" />
                  <rect x="2" y="0" width="15" height="4" fill="#271911" />
                  <rect x="12" y="6" width="3" height="2" fill="#0ea5e9" />
                </g>

                {/* Cute Bounding Blocky Wolf Companion Behind Player */}
                <g transform="translate(18, 22)">
                  <g transform="translate(6, 20)">
                    <g className="mc-stride-a">
                      <rect x="0" y="0" width="5" height="14" fill="#d4d4d8" />
                    </g>
                  </g>
                  <g transform="translate(26, 20)">
                    <g className="mc-stride-b">
                      <rect x="0" y="0" width="5" height="14" fill="#e4e4e7" />
                    </g>
                  </g>
                  <rect x="0" y="12" width="7" height="5" fill="#d4d4d8" />
                  <rect x="5" y="10" width="28" height="12" fill="#e4e4e7" />
                  {/* Red Collar */}
                  <rect x="28" y="10" width="4" height="12" fill="#ef4444" />
                  {/* Head & Snout */}
                  <rect x="30" y="4" width="14" height="12" fill="#f4f4f5" />
                  <rect x="32" y="0" width="4" height="4" fill="#d4d4d8" />
                  <rect x="44" y="9" width="5" height="5" fill="#e4e4e7" />
                  <rect x="47" y="9" width="2" height="2" fill="#18181b" />
                  <rect x="39" y="7" width="2" height="2" fill="#18181b" />
                </g>
              </g>
            </g>
          </g>

          {/* Layered Chiseled Grass Top + Soil Blocks */}
          <rect x="0" y="152" width="1440" height="14" fill="#5d9b3b" />
          <rect x="0" y="166" width="1440" height="54" fill="#7b5133" />
          {[80, 260, 490, 740, 990, 1240].map((bx, bi) => (
            <rect key={`d-${bi}`} x={bx} y={176 + (bi % 2) * 14} width="16" height="12" fill="#5c3b24" />
          ))}
        </svg>
      </footer>

      {/* =============================================================
          4. INTERACTIVE FIXED BOTTOM MINECRAFT HOTBAR HUD (Keys 1-6)
         ============================================================= */}
      <div className="fixed bottom-3 left-1/2 z-40 flex -translate-x-1/2 flex-col items-center gap-1">
        {/* Hearts & Live XP Level Readout */}
        <div className="flex w-full items-center justify-between px-1 text-[10px]">
          <div className="flex gap-0.5 text-[#ef4444]">
            {Array.from({ length: 8 }).map((_, hi) => (
              <span key={`h-${hi}`}>♥</span>
            ))}
          </div>
          <span className="font-pixel-mc rounded bg-black/70 px-1.5 py-0.5 text-[9.5px] font-bold text-[#4ade80]">
            LVL {xpLevel}
          </span>
        </div>

        {/* 8 Clickable Inventory Hotbar Slots */}
        <div className="flex overflow-x-auto border-2 border-[#18181b] bg-[#52525b]/90 p-1 shadow-2xl backdrop-blur-xs">
          {[
            { num: "1", id: "mcSpawn", label: "Spawn", run: () => scrollToSection("mcSpawn") },
            { num: "2", id: "mcAbout", label: "About", run: () => scrollToSection("mcAbout") },
            { num: "3", id: "mcWork", label: "Work", run: () => scrollToSection("mcWork") },
            { num: "4", id: "mcXp", label: "XP", run: () => scrollToSection("mcXp") },
            { num: "5", id: "mcBiomes", label: "Biomes", run: () => scrollToSection("mcBiomes") },
            { num: "6", id: "mcGame", label: "Arcade", run: () => scrollToSection("mcGame") },
            { num: "7", id: "night", label: mcNight ? "Sun" : "Torch", run: onToggleNight },
            { num: "8", id: "cv", label: "CV", run: onOpenResume }
          ].map((slot) => {
            const active = activeNav === slot.id;
            return (
              <button
                key={slot.num}
                type="button"
                onClick={slot.run}
                className={`relative flex h-10 w-12 flex-col items-center justify-center border text-white transition sm:w-14 ${active
                  ? "border-2 border-white bg-[#71717a]"
                  : "border-[#27272a] bg-[#3f3f46]/90 hover:bg-[#52525b]"
                  }`}
              >
                <span className="font-pixel-mc absolute top-0.5 left-1 text-[7.5px] opacity-65">
                  {slot.num}
                </span>
                <span className="font-pixel-mc mt-1 text-[8.5px] font-bold">
                  {slot.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * Clean Crisp Blocky Biome Art Inside Explorer Cards
 */
function VoxelBiomeThumb({ scene, skyTop }) {
  if (scene === "plains") {
    return (
      <svg viewBox="0 0 120 100" className="h-full w-full" shapeRendering="crispEdges">
        <rect width="120" height="100" fill={skyTop} />
        <rect x="82" y="14" width="18" height="18" fill="#fde047" />
        <rect x="0" y="66" width="120" height="12" fill="#5d9b3b" />
        <rect x="0" y="78" width="120" height="22" fill="#7b5133" />
        <rect x="26" y="42" width="10" height="24" fill="#6b4423" />
        <rect x="14" y="22" width="34" height="24" fill="#4e8a30" />
      </svg>
    );
  }
  if (scene === "cherry") {
    return (
      <svg viewBox="0 0 120 100" className="h-full w-full" shapeRendering="crispEdges">
        <rect width="120" height="100" fill={skyTop} />
        <rect x="0" y="70" width="120" height="10" fill="#f472b6" />
        <rect x="0" y="80" width="120" height="20" fill="#7b5133" />
        <rect x="54" y="44" width="12" height="26" fill="#522c32" />
        <rect x="34" y="20" width="52" height="28" fill="#f9a8d4" />
      </svg>
    );
  }
  if (scene === "taiga") {
    return (
      <svg viewBox="0 0 120 100" className="h-full w-full" shapeRendering="crispEdges">
        <rect width="120" height="100" fill={skyTop} />
        <rect x="0" y="70" width="120" height="10" fill="#f8fafc" />
        <rect x="0" y="80" width="120" height="20" fill="#57534e" />
        <rect x="54" y="48" width="10" height="22" fill="#451a03" />
        <polygon points="59,12 36,52 82,52" fill="#1e463a" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 100" className="h-full w-full" shapeRendering="crispEdges">
      <rect width="120" height="100" fill={skyTop} />
      <rect x="22" y="16" width="18" height="18" fill="#f97316" />
      <rect x="0" y="66" width="120" height="34" fill="#eab368" />
      <rect x="76" y="34" width="10" height="32" fill="#4d7c0f" />
      <rect x="66" y="44" width="10" height="6" fill="#4d7c0f" />
    </svg>
  );
}

/**
 * Single Framed Portrait Card:
 * Displays a 22x22 Minecraft pixel mosaic of the photo; wherever the cursor
 * hovers (or drags), only those hovered blocks smoothly dissolve open to
 * reveal the sharp real photograph underneath, leaving the rest pixelated.
 */
function PixelRevealPortrait({ src, alt }) {
  const GRID = 22;
  const SIZE = 396;
  const [active, setActive] = useState(false);
  const canvasRef = useRef(null);
  const colorsRef = useRef(null);
  const revealRef = useRef(new Float32Array(GRID * GRID));
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false });
  const rafRef = useRef(null);

  const renderFrame = () => {
    const canvas = canvasRef.current;
    const colors = colorsRef.current;
    if (!canvas || !colors) return;

    const ctx = canvas.getContext("2d");
    const cell = SIZE / GRID;
    const reveals = revealRef.current;
    const ptr = pointerRef.current;

    ctx.clearRect(0, 0, SIZE, SIZE);

    let maxReveal = 0;
    const radius = 0.21;

    for (let r = 0; r < GRID; r++) {
      for (let c = 0; c < GRID; c++) {
        const idx = r * GRID + c;
        let target = 0;

        if (ptr.active) {
          const cx = (c + 0.5) / GRID;
          const cy = (r + 0.5) / GRID;
          const dist = Math.hypot(cx - ptr.x, cy - ptr.y);
          if (dist < radius) {
            target = dist < radius * 0.52 ? 1 : 1 - (dist - radius * 0.52) / (radius * 0.48);
          }
        }

        const cur = reveals[idx];
        const speed = target > cur ? 0.3 : 0.095;
        const next = cur + (target - cur) * speed;
        reveals[idx] = next < 0.004 && target === 0 ? 0 : next;

        if (reveals[idx] > maxReveal) maxReveal = reveals[idx];

        const alpha = 1 - reveals[idx];
        if (alpha > 0.015) {
          const p = idx * 4;
          ctx.fillStyle = `rgba(${colors[p]}, ${colors[p + 1]}, ${colors[p + 2]}, ${alpha.toFixed(3)})`;
          ctx.fillRect(c * cell, r * cell, cell + 0.6, cell + 0.6);
        }
      }
    }

    // Subtle Minecraft block cursor reticle at hovered square
    if (ptr.active) {
      const hc = Math.min(GRID - 1, Math.max(0, Math.floor(ptr.x * GRID)));
      const hr = Math.min(GRID - 1, Math.max(0, Math.floor(ptr.y * GRID)));
      ctx.strokeStyle = "rgba(74, 222, 128, 0.7)";
      ctx.lineWidth = 2;
      ctx.strokeRect(hc * cell + 1, hr * cell + 1, cell - 2, cell - 2);
    }

    if (ptr.active || maxReveal > 0.004) {
      rafRef.current = requestAnimationFrame(renderFrame);
    } else {
      rafRef.current = null;
    }
  };

  const kickLoop = () => {
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(renderFrame);
    }
  };

  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      const off = document.createElement("canvas");
      off.width = GRID;
      off.height = GRID;
      const offCtx = off.getContext("2d");
      const side = Math.min(img.naturalWidth, img.naturalHeight);
      const sx = (img.naturalWidth - side) / 2;
      const sy = (img.naturalHeight - side) / 2;
      offCtx.drawImage(img, sx, sy, side, side, 0, 0, GRID, GRID);
      colorsRef.current = offCtx.getImageData(0, 0, GRID, GRID).data;
      renderFrame();
    };
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [src]);

  const updatePointer = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    pointerRef.current = { x, y, active: true };
    if (!active) setActive(true);
    kickLoop();
  };

  const clearPointer = () => {
    pointerRef.current.active = false;
    setActive(false);
    kickLoop();
  };

  return (
    <div className="mc-panel relative mx-auto w-full max-w-[320px] select-none bg-[var(--ui-bg)] p-2.5">
      <div
        onPointerEnter={updatePointer}
        onPointerMove={updatePointer}
        onPointerDown={updatePointer}
        onPointerLeave={clearPointer}
        onPointerCancel={clearPointer}
        className="mc-sunken relative aspect-square w-full overflow-hidden bg-[#18181b] touch-none"
      >
        {/* Crisp Real Portrait Layer Underneath */}
        <img
          src={src}
          alt={alt}
          draggable={false}
          className="h-full w-full object-cover"
        />

        {/* Animated Minecraft Pixel Overlay Revealed Only Where Hovered */}
        <canvas
          ref={canvasRef}
          width={SIZE}
          height={SIZE}
          style={{ imageRendering: "pixelated" }}
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        {/* Minimal Lens Indicator Chip */}
        <span className="font-pixel-mc pointer-events-none absolute bottom-2 left-2 border border-white/25 bg-black/75 px-2 py-0.5 text-[8.5px] font-bold text-[#4ade80]">
          {active ? "REVEAL LENS" : "HOVER TO REVEAL"}
        </span>
      </div>
    </div>
  );
}
