import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Check,
  Copy,
  FileText,
  LampDesk,
  Layers,
  Mail,
  MapPin,
  Monitor,
  Orbit,
  Phone,
  Send,
  Sparkles,
  Sun,
  User,
  X
} from "lucide-react";
import StudioRoom3DCanvas from "./StudioRoom3DCanvas";
import BeforeAfterSlider from "./BeforeAfterSlider";
import {
  CRAFT_METRICS,
  DESIGNER_INFO,
  EXPERIENCE_LEDGER,
  PROJECTS,
  RECOGNITION_LIST,
  THINKING_STEPS
} from "../data/portfolioData";

const ZONE_ITEMS = [
  { id: "work", label: "Work", hint: "Monitor", icon: Monitor, color: "#38BDF8" },
  { id: "about", label: "About", hint: "Frame", icon: User, color: "#A78BFA" },
  { id: "skills", label: "Skills", hint: "Notes", icon: Layers, color: "#34D399" },
  { id: "contact", label: "Contact", hint: "Phone", icon: Phone, color: "#FB923C" }
];

export default function StudioRoomPortfolio({
  isDark,
  onToggleTheme,
  onOpenProject,
  onOpenResume,
  onCopyText,
  onShowToast
}) {
  const [activeZone, setActiveZone] = useState(null); // null (overview) | "work" | "about" | "skills" | "contact"
  const [autoOrbit, setAutoOrbit] = useState(true);
  const [hotspots, setHotspots] = useState([]);
  const [selectedProjId, setSelectedProjId] = useState(PROJECTS[0].id);
  const [workMode, setWorkMode] = useState("diff"); // "diff" | "final"
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [istTime, setIstTime] = useState("");
  const [copiedKey, setCopiedKey] = useState("");
  const [briefName, setBriefName] = useState("");
  const [briefText, setBriefText] = useState("");
  const [briefSent, setBriefSent] = useState(false);

  const selectedProject = useMemo(
    () => PROJECTS.find((p) => p.id === selectedProjId) || PROJECTS[0],
    [selectedProjId]
  );

  // Live Ahmedabad IST Clock
  useEffect(() => {
    const updateClock = () => {
      try {
        const str = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false
        }).format(new Date());
        setIstTime(`${str} IST`);
      } catch {
        setIstTime("IST");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 15000);
    return () => window.clearInterval(timer);
  }, []);

  // Escape returns to Room Overview
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && activeZone) {
        setActiveZone(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeZone]);

  const handleSelectZone = (zone) => {
    setActiveZone(zone);
    const meta = ZONE_ITEMS.find((z) => z.id === zone);
    if (meta) onShowToast(`Focused: ${meta.label} (${meta.hint})`);
  };

  const handleCopy = (val, label) => {
    onCopyText(val, label);
    setCopiedKey(label);
    window.setTimeout(() => setCopiedKey(""), 1800);
  };

  const submitBrief = (e) => {
    e.preventDefault();
    if (!briefText.trim()) return;
    setBriefSent(true);
    onShowToast("Postcard sent to Aarav's desk!");
    setBriefName("");
    setBriefText("");
    window.setTimeout(() => setBriefSent(false), 3200);
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[var(--ui-bg)] text-[var(--ui-text)] transition-colors duration-500">
      {/* Atmospheric Radial Studio Sky Behind 3D Room */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: isDark
            ? "radial-gradient(circle at 50% 42%, rgba(255,155,75,0.16), rgba(10,13,22,0.95) 70%)"
            : "radial-gradient(circle at 50% 42%, rgba(255,214,165,0.45), rgba(244,239,230,0.95) 75%)"
        }}
      />

      {/* Real-Time Interactive Three.js 3D Isometric Studio Room */}
      <div className="absolute inset-0 z-0">
        <StudioRoom3DCanvas
          isDark={isDark}
          activeZone={activeZone}
          autoOrbit={autoOrbit}
          onSelectZone={handleSelectZone}
          onToggleLamp={onToggleTheme}
          onBrewCoffee={() => onShowToast("Brewing fresh UX ideas... ☕")}
          onHotspotsUpdate={setHotspots}
        />
      </div>

      {/* Projected 3D Interactive Hotspots (shown clearly in Overview mode on desktop/tablet) */}
      {!activeZone && (
        <div className="pointer-events-none fixed inset-0 z-10 hidden sm:block">
          {hotspots.map((hs) => {
            if (!hs.visible) return null;
            const isLamp = hs.id === "lamp";
            return (
              <button
                key={hs.id}
                type="button"
                onClick={() => (isLamp ? onToggleTheme() : handleSelectZone(hs.id))}
                style={{
                  transform: `translate3d(${hs.x}px, ${hs.y}px, 0) translate(-50%, -100%)`
                }}
                className="pointer-events-auto absolute top-0 left-0 flex items-center gap-1.5 rounded-full border border-[var(--ui-border)] bg-[var(--ui-bg)]/85 px-2.5 py-1 text-[10px] font-bold shadow-lg backdrop-blur-md transition-transform hover:scale-105 hover:border-[#FF5A26]"
              >
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF5A26]" />
                <span className="font-mono-code tracking-tight">{hs.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* TOP FLOATING STUDIO NAVIGATION BAR */}
      <header className="fixed top-4 right-4 left-4 z-30">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-bg)]/80 px-4 py-2.5 shadow-xl backdrop-blur-xl">
          <button
            type="button"
            onClick={() => setActiveZone(null)}
            className="flex items-center gap-2.5 text-left"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FF5A26] text-xs font-extrabold text-white shadow-sm">
              AM
            </span>
            <div>
              <span className="block text-xs font-extrabold tracking-tight sm:text-sm">
                Aarav’s 3D Studio
              </span>
              <span className="font-mono-code hidden text-[10px] text-[var(--ui-muted)] lg:block">
                {DESIGNER_INFO.city} · {istTime}
              </span>
            </div>
          </button>

          {/* Direct Section Quick-Jump Bar */}
          <nav aria-label="Studio Zones" className="hidden items-center gap-1 md:flex">
            <button
              type="button"
              onClick={() => setActiveZone(null)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                !activeZone
                  ? "bg-[#FF5A26] text-white shadow-sm"
                  : "text-[var(--ui-muted)] hover:bg-[var(--ui-hover)] hover:text-[var(--ui-text)]"
              }`}
            >
              Room Overview
            </button>
            {ZONE_ITEMS.map((z) => {
              const Icon = z.icon;
              return (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => handleSelectZone(z.id)}
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                    activeZone === z.id
                      ? "bg-[#FF5A26] text-white shadow-sm"
                      : "text-[var(--ui-muted)] hover:bg-[var(--ui-hover)] hover:text-[var(--ui-text)]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{z.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Studio Lighting & Orbit Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoOrbit((prev) => !prev)}
              aria-label="Toggle room sway"
              title="Toggle subtle room sway"
              className={`hidden h-8 items-center gap-1.5 rounded-full border px-3 text-[11px] font-semibold transition-colors sm:flex ${
                autoOrbit
                  ? "border-[#FF5A26]/60 bg-[#FF5A26]/15 text-[#FF5A26]"
                  : "border-[var(--ui-border)] bg-[var(--ui-tabbar)] text-[var(--ui-muted)]"
              }`}
            >
              <Orbit className="h-3.5 w-3.5" />
              <span className="hidden lg:inline">Sway</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle studio desk lamp lighting"
              className="flex h-8 items-center gap-1.5 rounded-full border border-[var(--ui-border)] bg-[var(--ui-tabbar)] px-3 text-[11px] font-semibold transition-colors hover:border-[#FF5A26]"
            >
              {isDark ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-300" />
                  <span className="hidden sm:inline">Daylight</span>
                </>
              ) : (
                <>
                  <LampDesk className="h-3.5 w-3.5 text-[#FF5A26]" />
                  <span className="hidden sm:inline">Lamp Night</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="flex h-8 items-center gap-1.5 rounded-full bg-[var(--ui-text)] px-3.5 text-xs font-bold text-[var(--ui-bg)] transition-transform hover:scale-[1.03]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Resume</span>
            </button>
          </div>
        </div>
      </header>

      {/* BOTTOM-LEFT STUDIO INTRO CARD (Overview Mode) */}
      {!activeZone && (
        <div className="pointer-events-none fixed right-4 bottom-5 left-4 z-20 sm:right-auto sm:left-6 sm:max-w-md">
          <div className="pointer-events-auto rounded-3xl border border-[var(--ui-border)] bg-[var(--ui-bg)]/85 p-5 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-code inline-flex items-center gap-1.5 rounded-full bg-[#FF5A26]/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FF5A26]">
                <Sparkles className="h-3 w-3" />
                3D Interactive Studio
              </span>
              <span className="font-mono-code text-[10px] text-[var(--ui-muted)]">
                Drag room · Scroll zoom
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              {DESIGNER_INFO.name}{" "}
              <span className="font-display-bento italic font-normal text-[#FF5A26]">
                Atelier
              </span>
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ui-muted)]">
              {DESIGNER_INFO.currentRole} @{" "}
              <strong className="text-[var(--ui-text)]">{DESIGNER_INFO.currentCompany}</strong>.
              Click the <strong className="text-[var(--ui-text)]">Monitor</strong>,{" "}
              <strong className="text-[var(--ui-text)]">Portrait Frame</strong>,{" "}
              <strong className="text-[var(--ui-text)]">Notes</strong>, or{" "}
              <strong className="text-[var(--ui-text)]">Lamp</strong> in 3D space!
            </p>

            {/* Quick Zone Launch Strip (great on mobile + fast navigation) */}
            <div className="mt-4 grid grid-cols-4 gap-1.5">
              {ZONE_ITEMS.map((z) => {
                const Icon = z.icon;
                return (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => handleSelectZone(z.id)}
                    className="flex flex-col items-center rounded-xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/80 py-2 text-[11px] font-semibold transition-all hover:-translate-y-0.5 hover:border-[#FF5A26]"
                  >
                    <Icon className="h-4 w-4" style={{ color: z.color }} />
                    <span className="mt-1">{z.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* RIGHT SLIDE-OVER STUDIO INSPECTOR DRAWER (Active Zone) */}
      {activeZone && (
        <aside className="fixed inset-x-3 top-20 bottom-4 z-30 flex flex-col overflow-hidden rounded-3xl border border-[var(--ui-border)] bg-[var(--ui-bg)]/92 shadow-2xl backdrop-blur-2xl sm:left-auto sm:right-5 sm:w-[460px] md:w-[500px]">
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-[var(--ui-border)] bg-[var(--ui-tabbar)]/80 px-5 py-3.5">
            <button
              type="button"
              onClick={() => setActiveZone(null)}
              className="flex items-center gap-1.5 rounded-full border border-[var(--ui-border)] bg-[var(--ui-bg)] px-3 py-1 text-xs font-semibold transition-colors hover:border-[#FF5A26]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#FF5A26]" />
              <span>Room Overview</span>
            </button>

            <div className="flex items-center gap-1">
              {ZONE_ITEMS.map((z) => (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => setActiveZone(z.id)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ${
                    activeZone === z.id
                      ? "bg-[#FF5A26] text-white"
                      : "text-[var(--ui-muted)] hover:text-[var(--ui-text)]"
                  }`}
                >
                  {z.label}
                </button>
              ))}
              <button
                type="button"
                aria-label="Close panel"
                onClick={() => setActiveZone(null)}
                className="ml-1 rounded-full p-1 text-[var(--ui-muted)] hover:bg-[var(--ui-hover)] hover:text-[var(--ui-text)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto p-5">
            {/* ZONE 1: WORK MONITOR */}
            {activeZone === "work" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-mono-code text-[10px] uppercase tracking-widest text-[#38BDF8]">
                      Desk Monitor · Selected Work
                    </p>
                    <h2 className="text-xl font-extrabold tracking-tight">Case Studies (04)</h2>
                  </div>

                  <div className="flex items-center gap-1 rounded-full border border-[var(--ui-border)] bg-[var(--ui-tabbar)] p-0.5">
                    <button
                      type="button"
                      onClick={() => setWorkMode("diff")}
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                        workMode === "diff" ? "bg-[#FF5A26] text-white" : "text-[var(--ui-muted)]"
                      }`}
                    >
                      Wireframe ↔ UI
                    </button>
                    <button
                      type="button"
                      onClick={() => setWorkMode("final")}
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                        workMode === "final" ? "bg-[#FF5A26] text-white" : "text-[var(--ui-muted)]"
                      }`}
                    >
                      Final Shot
                    </button>
                  </div>
                </div>

                {/* Project Selector Chips */}
                <div className="grid grid-cols-4 gap-1.5">
                  {PROJECTS.map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => setSelectedProjId(proj.id)}
                      className={`rounded-xl border px-2 py-2 text-left transition-all ${
                        selectedProject.id === proj.id
                          ? "border-[#FF5A26] bg-[#FF5A26]/10"
                          : "border-[var(--ui-border)] bg-[var(--ui-tabbar)]/50 hover:border-[var(--ui-muted)]"
                      }`}
                    >
                      <span className="font-mono-code block text-[9px] text-[#FF5A26]">
                        {proj.num}
                      </span>
                      <span className="block truncate text-xs font-bold">{proj.name}</span>
                    </button>
                  ))}
                </div>

                {workMode === "diff" ? (
                  <BeforeAfterSlider
                    project={selectedProject}
                    heightClass="h-[220px]"
                    fullColor={true}
                    hideHeader={true}
                  />
                ) : (
                  <div className="overflow-hidden rounded-2xl border border-[var(--ui-border)]">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className="h-[220px] w-full object-cover"
                    />
                  </div>
                )}

                <div className="rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/55 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-mono-code text-[10px] text-[#FF5A26]">
                        {selectedProject.category} · {selectedProject.timeline}
                      </span>
                      <h3 className="mt-0.5 text-base font-extrabold">{selectedProject.title}</h3>
                    </div>
                    <span className="font-mono-code shrink-0 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400">
                      {selectedProject.impact}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ui-muted)]">
                    <strong className="text-[var(--ui-text)]">Challenge:</strong>{" "}
                    {selectedProject.problem}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ui-muted)]">
                    <strong className="text-[var(--ui-text)]">Outcome:</strong>{" "}
                    {selectedProject.solution}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenProject(selectedProject)}
                    className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--ui-text)] py-2.5 text-xs font-bold text-[var(--ui-bg)] transition-transform hover:scale-[1.01]"
                  >
                    <span>Open Full Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* ZONE 2: WALL PORTRAIT FRAME (ABOUT ME) */}
            {activeZone === "about" && (
              <div className="space-y-4">
                <p className="font-mono-code text-[10px] uppercase tracking-widest text-[#A78BFA]">
                  Framed Portrait · About Me
                </p>

                <div className="flex items-center gap-4 rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/55 p-4">
                  <img
                    src="/about-portrait.jpg"
                    alt={DESIGNER_INFO.name}
                    className="h-20 w-20 shrink-0 rounded-2xl object-cover object-top"
                  />
                  <div>
                    <h2 className="text-xl font-extrabold">{DESIGNER_INFO.name}</h2>
                    <p className="text-xs font-semibold text-[#A78BFA]">
                      {DESIGNER_INFO.currentRole} @ {DESIGNER_INFO.currentCompany}
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-[11px] text-[var(--ui-muted)]">
                      <MapPin className="h-3 w-3" />
                      <span>{DESIGNER_INFO.city}, India</span>
                    </p>
                  </div>
                </div>

                <blockquote className="font-display-bento rounded-2xl border-l-2 border-[#FF5A26] bg-[var(--ui-tabbar)]/40 px-4 py-3 text-base italic">
                  “{DESIGNER_INFO.moodQuote.replace("\n", " ")}”
                </blockquote>

                <p className="text-xs leading-relaxed text-[var(--ui-muted)]">{DESIGNER_INFO.bio}</p>

                <div className="space-y-2.5">
                  <p className="font-mono-code text-[10px] uppercase tracking-widest text-[var(--ui-muted)]">
                    Experience Timeline
                  </p>
                  {EXPERIENCE_LEDGER.map((exp) => (
                    <div
                      key={exp.company}
                      className="rounded-xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/45 p-3"
                    >
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span>{exp.role}</span>
                        <span className="font-mono-code text-[10px] text-[#A78BFA]">{exp.period}</span>
                      </div>
                      <p className="mt-0.5 text-xs font-medium text-[#FF5A26]">{exp.company}</p>
                      <p className="mt-1 text-[11px] text-[var(--ui-muted)]">{exp.scope}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/45 p-3.5">
                  <p className="font-mono-code mb-2 flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-[var(--ui-muted)]">
                    <Award className="h-3.5 w-3.5 text-[#FF5A26]" />
                    Recognition
                  </p>
                  <div className="space-y-2">
                    {RECOGNITION_LIST.map((r) => (
                      <div key={r.title} className="flex justify-between gap-2 text-[11px]">
                        <span className="font-semibold">{r.title}</span>
                        <span className="font-mono-code shrink-0 text-[#FF5A26]">{r.year}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ZONE 3: DESK SKETCHPAD & STICKY NOTES (SKILLS & PROCESS) */}
            {activeZone === "skills" && (
              <div className="space-y-4">
                <div>
                  <p className="font-mono-code text-[10px] uppercase tracking-widest text-[#34D399]">
                    Sketchpad & Sticky Notes · Skills
                  </p>
                  <h2 className="text-xl font-extrabold">Craft & Thinking Process</h2>
                </div>

                <div className="space-y-3 rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/50 p-4">
                  {CRAFT_METRICS.map((m) => (
                    <div key={m.name}>
                      <div className="flex justify-between text-xs">
                        <span className="font-semibold">{m.name}</span>
                        <span className="font-mono-code text-[10px] text-[#34D399]">
                          {m.tag} · {m.val}%
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--ui-border)]">
                        <div
                          style={{ width: `${m.val}%` }}
                          className="h-full rounded-full bg-gradient-to-r from-[#FF5A26] to-[#34D399]"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <p className="font-mono-code mb-2 text-[10px] uppercase tracking-widest text-[var(--ui-muted)]">
                    4-Step Thinking Spine
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {THINKING_STEPS.map((st, idx) => (
                      <button
                        key={st.num}
                        type="button"
                        onClick={() => setActiveStepIdx(idx)}
                        className={`rounded-xl border p-3 text-left transition-colors ${
                          activeStepIdx === idx
                            ? "border-[#34D399] bg-[#34D399]/10"
                            : "border-[var(--ui-border)] bg-[var(--ui-tabbar)]/45 hover:border-[var(--ui-muted)]"
                        }`}
                      >
                        <span className="font-mono-code text-[10px] text-[#34D399]">
                          NOTE {st.num}
                        </span>
                        <p className="mt-0.5 text-xs font-bold">{st.title}</p>
                      </button>
                    ))}
                  </div>
                  <div className="mt-2.5 rounded-xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/55 p-3.5">
                    <p className="text-xs leading-relaxed">{THINKING_STEPS[activeStepIdx].summary}</p>
                    <p className="font-mono-code mt-2 text-[10px] text-[#FF5A26]">
                      Deliverable: {THINKING_STEPS[activeStepIdx].deliverable}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* ZONE 4: DESK PHONE & POSTCARD (CONTACT) */}
            {activeZone === "contact" && (
              <div className="space-y-4">
                <div>
                  <p className="font-mono-code text-[10px] uppercase tracking-widest text-[#FB923C]">
                    Desk Phone & Postcard · Contact
                  </p>
                  <h2 className="text-xl font-extrabold">Send a Studio Postcard</h2>
                </div>

                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(DESIGNER_INFO.email, "Email")}
                    className="flex w-full items-center justify-between rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/60 px-4 py-3 text-xs font-semibold transition-colors hover:border-[#FF5A26]"
                  >
                    <span className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-[#FF5A26]" />
                      <span>{DESIGNER_INFO.email}</span>
                    </span>
                    {copiedKey === "Email" ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4 text-[var(--ui-muted)]" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy(DESIGNER_INFO.phone, "Phone")}
                    className="flex w-full items-center justify-between rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/60 px-4 py-3 text-xs font-semibold transition-colors hover:border-[#FF5A26]"
                  >
                    <span className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-[#FB923C]" />
                      <span>{DESIGNER_INFO.phone}</span>
                    </span>
                    {copiedKey === "Phone" ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4 text-[var(--ui-muted)]" />
                    )}
                  </button>
                </div>

                <form
                  onSubmit={submitBrief}
                  className="space-y-3 rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/50 p-4"
                >
                  <p className="font-mono-code text-[10px] uppercase tracking-widest text-[var(--ui-muted)]">
                    Quick Project Brief
                  </p>
                  <input
                    type="text"
                    value={briefName}
                    onChange={(e) => setBriefName(e.target.value)}
                    placeholder="Your name or studio"
                    className="w-full rounded-xl border border-[var(--ui-border)] bg-[var(--ui-bg)] px-3 py-2 text-xs focus:border-[#FF5A26] focus:outline-none"
                  />
                  <textarea
                    rows={3}
                    value={briefText}
                    onChange={(e) => setBriefText(e.target.value)}
                    placeholder="Tell Aarav about your product, role, or timeline..."
                    className="w-full rounded-xl border border-[var(--ui-border)] bg-[var(--ui-bg)] px-3 py-2 text-xs focus:border-[#FF5A26] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5A26] py-2.5 text-xs font-bold text-white transition-transform hover:scale-[1.01]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>{briefSent ? "Postcard Delivered!" : "Send to Desk"}</span>
                  </button>
                </form>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/70 py-2.5 text-xs font-semibold transition-colors hover:border-[#FF5A26]"
                >
                  <FileText className="h-3.5 w-3.5 text-[#FF5A26]" />
                  <span>Open Full Resume</span>
                </button>
              </div>
            )}
          </div>
        </aside>
      )}
    </div>
  );
}
