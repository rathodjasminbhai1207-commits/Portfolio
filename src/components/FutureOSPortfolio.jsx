import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  BatteryCharging,
  Check,
  Copy,
  Cpu,
  FileText,
  Folder,
  FolderOpen,
  Home,
  Layers,
  Mail,
  MapPin,
  Maximize2,
  MessageSquare,
  Minimize2,
  Minus,
  Moon,
  Palette,
  Phone,
  Search,
  Send,
  SlidersHorizontal,
  Sparkles,
  Sun,
  User,
  Wifi,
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

const INITIAL_WINDOWS = {
  work: {
    id: "work",
    title: "My Work — Project Folders",
    open: false,
    minimized: false,
    maximized: false,
    x: 110,
    y: 74,
    w: 780,
    h: 520,
    z: 20
  },
  about: {
    id: "about",
    title: "About Me — Profile",
    open: false,
    minimized: false,
    maximized: false,
    x: 170,
    y: 88,
    w: 700,
    h: 510,
    z: 21
  },
  skills: {
    id: "skills",
    title: "Skills — System Settings",
    open: false,
    minimized: false,
    maximized: false,
    x: 220,
    y: 102,
    w: 690,
    h: 490,
    z: 22
  },
  contact: {
    id: "contact",
    title: "Contact — Messages",
    open: false,
    minimized: false,
    maximized: false,
    x: 260,
    y: 84,
    w: 660,
    h: 490,
    z: 23
  }
};

const SKILL_PILLS = [
  "Figma & Variables",
  "Design Systems",
  "React 19",
  "GSAP 3 Motion",
  "Three.js Spatial",
  "Tailwind CSS v4",
  "Agentic AI UX",
  "Interactive Prototyping",
  "0 → 1 Product Strategy",
  "WCAG AA Accessibility"
];

const QUICK_REPLIES = [
  "Let's collaborate on a product",
  "Are you open for full-time / freelance?",
  "Share email & resume link"
];

/**
 * Reusable Draggable / Minimizable / Maximizable Future OS Window
 */
function OSWindow({
  win,
  isFocused,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
  icon: Icon,
  accentColor,
  children
}) {
  const boxRef = useRef(null);
  const dragState = useRef({ active: false, startX: 0, startY: 0, origX: 0, origY: 0 });

  useEffect(() => {
    const el = boxRef.current;
    if (!el || !win.open || win.minimized) return;
    gsap.fromTo(
      el,
      { scale: 0.94, opacity: 0, y: 16 },
      { scale: 1, opacity: 1, y: 0, duration: 0.34, ease: "back.out(1.35)", clearProps: "transform" }
    );
  }, [win.open, win.minimized]);

  if (!win.open || win.minimized) return null;

  const startDrag = (e) => {
    if (win.maximized || window.innerWidth < 768) return;
    if (e.target.closest("button")) return;
    e.preventDefault();
    onFocus(win.id);
    dragState.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: win.x,
      origY: win.y
    };

    const handleMove = (ev) => {
      if (!dragState.current.active) return;
      const dx = ev.clientX - dragState.current.startX;
      const dy = ev.clientY - dragState.current.startY;
      const maxX = Math.max(16, window.innerWidth - 260);
      const maxY = Math.max(48, window.innerHeight - 160);
      const nx = Math.max(8, Math.min(maxX, dragState.current.origX + dx));
      const ny = Math.max(44, Math.min(maxY, dragState.current.origY + dy));
      onMove(win.id, nx, ny);
    };

    const stopDrag = () => {
      dragState.current.active = false;
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", stopDrag);
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", stopDrag);
  };

  const desktopStyle = win.maximized
    ? {
        left: "12px",
        top: "48px",
        width: "calc(100vw - 24px)",
        height: "calc(100vh - 134px)",
        zIndex: win.z
      }
    : {
        left: `${Math.max(12, Math.min(win.x, typeof window !== "undefined" ? Math.max(12, window.innerWidth - win.w - 16) : win.x))}px`,
        top: `${win.y}px`,
        width: `${win.w}px`,
        height: `${win.h}px`,
        zIndex: win.z
      };

  return (
    <section
      ref={boxRef}
      role="dialog"
      aria-label={win.title}
      onPointerDown={() => onFocus(win.id)}
      style={desktopStyle}
      className={`os-window-shell fixed max-md:!inset-x-3 max-md:!top-12 max-md:!bottom-24 max-md:!h-auto max-md:!w-auto flex flex-col overflow-hidden rounded-2xl border backdrop-blur-2xl transition-shadow duration-200 ${
        isFocused
          ? "border-[#38BDF8]/50 shadow-[0_28px_80px_-15px_rgba(0,0,0,0.55)] ring-1 ring-white/10"
          : "border-[var(--ui-border)] shadow-2xl opacity-95"
      } bg-[var(--ui-bg)]/90`}
    >
      {/* Interactive Window Titlebar */}
      <div
        onPointerDown={startDrag}
        onDoubleClick={() => onToggleMaximize(win.id)}
        className="flex h-11 shrink-0 cursor-grab items-center justify-between border-b border-[var(--ui-border)] bg-[var(--ui-tabbar)]/85 px-4 select-none active:cursor-grabbing"
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={`Close ${win.title}`}
            onClick={() => onClose(win.id)}
            className="group flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#FF5F56] text-black/80 transition-transform hover:scale-110"
          >
            <X className="h-2.5 w-2.5 opacity-0 transition-opacity group-hover:opacity-100" />
          </button>
          <button
            type="button"
            aria-label={`Minimize ${win.title}`}
            onClick={() => onMinimize(win.id)}
            className="group flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#FFBD2E] text-black/80 transition-transform hover:scale-110"
          >
            <Minus className="h-2.5 w-2.5 opacity-0 transition-opacity group-hover:opacity-100" />
          </button>
          <button
            type="button"
            aria-label={`Maximize ${win.title}`}
            onClick={() => onToggleMaximize(win.id)}
            className="group hidden h-3.5 w-3.5 items-center justify-center rounded-full bg-[#27C93F] text-black/80 transition-transform hover:scale-110 md:flex"
          >
            {win.maximized ? (
              <Minimize2 className="h-2 w-2 opacity-0 transition-opacity group-hover:opacity-100" />
            ) : (
              <Maximize2 className="h-2 w-2 opacity-0 transition-opacity group-hover:opacity-100" />
            )}
          </button>
        </div>

        <div className="flex items-center gap-2">
          {Icon && <Icon className="h-3.5 w-3.5" style={{ color: accentColor }} />}
          <span className="font-mono-code text-[11px] font-semibold tracking-wide text-[var(--ui-text)]">
            {win.title}
          </span>
        </div>

        <span className="font-mono-code hidden text-[10px] text-[var(--ui-muted)] sm:inline">
          {win.maximized ? "FULL" : "DRAG"}
        </span>
      </div>

      {/* Scrollable Window Body */}
      <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
    </section>
  );
}

export default function FutureOSPortfolio({
  isDark,
  onToggleTheme,
  onOpenProject,
  onOpenResume,
  onCopyText,
  onShowToast
}) {
  const desktopRef = useRef(null);
  const topZRef = useRef(30);

  const [booted, setBooted] = useState(false);
  const [bootPct, setBootPct] = useState(0);
  const [osMenuOpen, setOsMenuOpen] = useState(false);
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [spotlightQuery, setSpotlightQuery] = useState("");
  const [wallpaper, setWallpaper] = useState("nebula"); // "nebula" | "grid" | "horizon"
  const [dockMagnify, setDockMagnify] = useState(true);
  const [hoveredDockIdx, setHoveredDockIdx] = useState(null);
  const [pointerShift, setPointerShift] = useState({ x: 0, y: 0 });
  const [clockText, setClockText] = useState("");

  // Draggable Desktop Sticky Note position
  const [notePos, setNotePos] = useState({ x: 0, y: 0 });
  const noteDragRef = useRef({ active: false, sx: 0, sy: 0, ox: 0, oy: 0 });

  // Window States
  const [windows, setWindows] = useState(INITIAL_WINDOWS);
  const [focusedId, setFocusedId] = useState(null);

  // App-internal states
  const [workFilter, setWorkFilter] = useState("ALL");
  const [openedFolderProjId, setOpenedFolderProjId] = useState(null);
  const [workViewMode, setWorkViewMode] = useState("final"); // "final" | "diff"
  const [aboutTab, setAboutTab] = useState("overview"); // "overview" | "experience" | "process" | "awards"
  const [settingsTab, setSettingsTab] = useState("skills"); // "skills" | "appearance" | "aboutOS"

  // Contact Messenger App states
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [copiedField, setCopiedField] = useState("");
  const chatEndRef = useRef(null);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "aarav",
      time: "16:02",
      text: `Hey! Welcome to AaravOS. I'm ${DESIGNER_INFO.name} (${DESIGNER_INFO.currentRole} @ ${DESIGNER_INFO.currentCompany}). Ask anything or send a quick brief below!`
    }
  ]);

  // Fast futuristic boot sequence
  useEffect(() => {
    const prog = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => setBooted(true)
    });
    tl.to(prog, {
      val: 100,
      duration: 0.7,
      ease: "power2.out",
      onUpdate: () => setBootPct(Math.round(prog.val))
    }).to(".os-boot-curtain", {
      opacity: 0,
      scale: 1.03,
      duration: 0.45,
      ease: "power2.inOut"
    });
    return () => tl.kill();
  }, []);

  // Home desktop icons stagger entrance
  useEffect(() => {
    if (!booted) return undefined;
    const ctx = gsap.context(() => {
      gsap.from(".os-home-enter", {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform,opacity"
      });
    }, desktopRef);
    return () => ctx.revert();
  }, [booted]);

  // Live Ahmedabad IST status bar clock
  useEffect(() => {
    const updateClock = () => {
      try {
        const str = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          weekday: "short",
          day: "2-digit",
          month: "short",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false
        }).format(new Date());
        setClockText(`${str} IST`);
      } catch {
        setClockText("AHMEDABAD IST");
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 15000);
    return () => window.clearInterval(id);
  }, []);

  // Cmd/Ctrl + K Spotlight Shortcut
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSpotlightOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSpotlightOpen(false);
        setOsMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Auto-scroll messages inside Contact App
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const bringToFront = (id) => {
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setFocusedId(id);
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], z: nextZ }
    }));
  };

  const openWindow = (id, options = {}) => {
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setFocusedId(id);
    setOsMenuOpen(false);
    setSpotlightOpen(false);

    if (id === "work" && options.projectId) {
      setOpenedFolderProjId(options.projectId);
    }

    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        open: true,
        minimized: false,
        z: nextZ
      }
    }));
  };

  const closeWindow = (id) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], open: false, minimized: false, maximized: false }
    }));
    if (focusedId === id) setFocusedId(null);
  };

  const minimizeWindow = (id) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], minimized: true }
    }));
    if (focusedId === id) setFocusedId(null);
  };

  const toggleMaximize = (id) => {
    bringToFront(id);
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], maximized: !prev[id].maximized }
    }));
  };

  const moveWindow = (id, x, y) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], x, y }
    }));
  };

  const showHomeDesktop = () => {
    setWindows((prev) => {
      const next = {};
      Object.keys(prev).forEach((k) => {
        next[k] = { ...prev[k], minimized: prev[k].open ? true : false };
      });
      return next;
    });
    setFocusedId(null);
    onShowToast("Home Screen — Introduction");
  };

  const handleDockClick = (id) => {
    if (id === "home") {
      showHomeDesktop();
      return;
    }
    if (id === "resume") {
      onOpenResume();
      return;
    }
    const target = windows[id];
    if (!target.open || target.minimized) {
      openWindow(id);
    } else if (focusedId === id) {
      minimizeWindow(id);
    } else {
      bringToFront(id);
    }
  };

  // Sticky Note Drag Handler
  const startNoteDrag = (e) => {
    if (e.target.closest("button")) return;
    e.preventDefault();
    noteDragRef.current = {
      active: true,
      sx: e.clientX,
      sy: e.clientY,
      ox: notePos.x,
      oy: notePos.y
    };
    const onMove = (ev) => {
      if (!noteDragRef.current.active) return;
      setNotePos({
        x: noteDragRef.current.ox + (ev.clientX - noteDragRef.current.sx),
        y: noteDragRef.current.oy + (ev.clientY - noteDragRef.current.sy)
      });
    };
    const onUp = () => {
      noteDragRef.current.active = false;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  // Contact Messenger send logic
  const sendMessage = (textToSend) => {
    const clean = (textToSend ?? chatInput).trim();
    if (!clean) return;
    const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });

    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: "user", time: nowStr, text: clean }
    ]);
    setChatInput("");
    setIsTyping(true);

    window.setTimeout(() => {
      const lower = clean.toLowerCase();
      let reply = `Thanks for reaching out! You can email me directly at ${DESIGNER_INFO.email} or call ${DESIGNER_INFO.phone} — I usually reply within a few hours from ${DESIGNER_INFO.city}.`;
      if (lower.includes("resume") || lower.includes("link")) {
        reply = `Sure! Click "Open Resume" below or inspect my project folders in My Work. Direct email: ${DESIGNER_INFO.email}.`;
      } else if (lower.includes("available") || lower.includes("role") || lower.includes("freelance")) {
        reply = `I'm currently ${DESIGNER_INFO.currentRole} at ${DESIGNER_INFO.currentCompany}, and open to select product design & motion engineering collaborations!`;
      }
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "aarav",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false }),
          text: reply,
          withActions: true
        }
      ]);
    }, 650);
  };

  const handleCopy = (val, label) => {
    onCopyText(val, label);
    setCopiedField(label);
    window.setTimeout(() => setCopiedField(""), 1800);
  };

  const workCategories = useMemo(
    () => ["ALL", ...Array.from(new Set(PROJECTS.map((p) => p.category)))],
    []
  );

  const filteredProjects = useMemo(
    () => (workFilter === "ALL" ? PROJECTS : PROJECTS.filter((p) => p.category === workFilter)),
    [workFilter]
  );

  const openedFolderProject = useMemo(
    () => PROJECTS.find((p) => p.id === openedFolderProjId) || null,
    [openedFolderProjId]
  );

  const spotlightItems = useMemo(() => {
    const base = [
      { id: "app-work", label: "My Work — Project Folders", sub: "Application · 4 Folders", action: () => openWindow("work") },
      { id: "app-about", label: "About Me — Profile", sub: "Application · Bio & Timeline", action: () => openWindow("about") },
      { id: "app-skills", label: "Skills — System Settings", sub: "Application · Stack & Theme", action: () => openWindow("skills") },
      { id: "app-contact", label: "Contact — Messages", sub: "Application · Live Chat", action: () => openWindow("contact") },
      { id: "app-resume", label: "Resume.pdf", sub: "Document · Quick Preview", action: () => { setSpotlightOpen(false); onOpenResume(); } },
      { id: "app-theme", label: isDark ? "Switch to Prism Daylight" : "Switch to Neural Obsidian", sub: "System Command", action: () => { setSpotlightOpen(false); onToggleTheme(); } },
      ...PROJECTS.map((p) => ({
        id: `proj-${p.id}`,
        label: `${p.name}.dir — ${p.category}`,
        sub: `Folder · ${p.impact}`,
        action: () => openWindow("work", { projectId: p.id })
      }))
    ];
    const q = spotlightQuery.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (item) => item.label.toLowerCase().includes(q) || item.sub.toLowerCase().includes(q)
    );
  }, [spotlightQuery, isDark]);

  const dockItems = [
    { id: "home", label: "Home (Intro)", icon: Home, color: "#94A3B8" },
    { id: "work", label: "My Work", icon: FolderOpen, color: "#38BDF8" },
    { id: "about", label: "About Me", icon: User, color: "#A78BFA" },
    { id: "skills", label: "Skills & Settings", icon: SlidersHorizontal, color: "#34D399" },
    { id: "contact", label: "Messages", icon: MessageSquare, color: "#FB923C" },
    { id: "resume", label: "Resume.pdf", icon: FileText, color: "#F472B6" }
  ];

  const activeWindowTitle = focusedId ? windows[focusedId]?.title : "Home Screen — Introduction";

  return (
    <div
      ref={desktopRef}
      onPointerMove={(e) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 18;
        const ny = (e.clientY / window.innerHeight - 0.5) * 18;
        setPointerShift({ x: nx, y: ny });
      }}
      className="relative h-screen w-screen overflow-hidden bg-[var(--ui-bg)] text-[var(--ui-text)] select-none transition-colors duration-300"
    >
      {/* Boot Curtain Sequence */}
      {!booted && (
        <div
          aria-hidden="true"
          className="os-boot-curtain fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#06070B] text-white"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-sky-400/40 bg-sky-500/10 shadow-[0_0_50px_rgba(56,189,248,0.28)]">
            <Cpu className="h-7 w-7 animate-pulse text-sky-400" />
          </div>
          <p className="font-mono-code mt-5 text-xs uppercase tracking-[0.35em] text-white/80">
            AARAV OS // v26
          </p>
          <div className="mt-4 h-1 w-48 overflow-hidden rounded-full bg-white/15">
            <div
              style={{ width: `${bootPct}%` }}
              className="h-full rounded-full bg-gradient-to-r from-sky-400 via-violet-400 to-emerald-400"
            />
          </div>
        </div>
      )}

      {/* Dynamic Spatial Wallpaper Layers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {wallpaper === "nebula" && (
          <>
            <div
              style={{
                transform: `translate3d(${pointerShift.x * -1}px, ${pointerShift.y * -1}px, 0)`
              }}
              className={`absolute -top-32 -left-24 h-[520px] w-[520px] rounded-full blur-[110px] transition-transform duration-300 ${
                isDark ? "bg-sky-500/20" : "bg-sky-400/25"
              }`}
            />
            <div
              style={{
                transform: `translate3d(${pointerShift.x * 1.1}px, ${pointerShift.y * 1.1}px, 0)`
              }}
              className={`absolute right-[-120px] bottom-[-120px] h-[540px] w-[540px] rounded-full blur-[120px] transition-transform duration-300 ${
                isDark ? "bg-violet-500/20" : "bg-amber-400/25"
              }`}
            />
            <div
              className={`absolute top-1/3 left-1/2 h-[360px] w-[360px] -translate-x-1/2 rounded-full blur-[110px] ${
                isDark ? "bg-emerald-500/12" : "bg-teal-300/20"
              }`}
            />
          </>
        )}

        {wallpaper === "grid" && (
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
              backgroundSize: "48px 48px"
            }}
          />
        )}

        {wallpaper === "horizon" && (
          <div
            className="absolute inset-0"
            style={{
              background: isDark
                ? "radial-gradient(ellipse at 50% 100%, rgba(56,189,248,0.22), rgba(10,11,18,0) 65%)"
                : "radial-gradient(ellipse at 50% 100%, rgba(251,146,60,0.26), rgba(248,250,252,0) 65%)"
            }}
          />
        )}

        {/* Subtle OS Dot Matrix Texture */}
        <div
          className="absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage: "radial-gradient(currentColor 0.8px, transparent 0.8px)",
            backgroundSize: "24px 24px"
          }}
        />
      </div>

      {/* Top OS Menu & Status Bar */}
      <header className="relative z-40 flex h-9 items-center justify-between border-b border-[var(--ui-border)] bg-[var(--ui-tabbar)]/75 px-3 backdrop-blur-xl sm:px-5">
        <div className="relative flex items-center gap-3">
          <button
            type="button"
            onClick={() => setOsMenuOpen((prev) => !prev)}
            className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-extrabold tracking-tight transition-colors hover:bg-[var(--ui-hover)]"
          >
            <Cpu className="h-3.5 w-3.5 text-sky-400" />
            <span>AaravOS</span>
          </button>

          <span className="hidden h-3.5 w-px bg-[var(--ui-border)] sm:inline-block" />

          <span className="font-mono-code hidden text-[11px] font-medium text-[var(--ui-muted)] sm:inline">
            {activeWindowTitle}
          </span>

          {/* OS Apple-style System Dropdown */}
          {osMenuOpen && (
            <div className="absolute top-8 left-0 z-50 w-56 rounded-xl border border-[var(--ui-border)] bg-[var(--ui-bg)]/95 p-1.5 shadow-2xl backdrop-blur-2xl">
              {[
                { label: "Home (Show Introduction)", action: () => { setOsMenuOpen(false); showHomeDesktop(); } },
                { label: "Open My Work Folders", action: () => openWindow("work") },
                { label: "Open About Me Profile", action: () => openWindow("about") },
                { label: "Open Skills & Settings", action: () => openWindow("skills") },
                { label: "Open Contact Messages", action: () => openWindow("contact") }
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.action}
                  className="block w-full rounded-lg px-3 py-1.5 text-left text-xs transition-colors hover:bg-[#38BDF8] hover:text-slate-950"
                >
                  {item.label}
                </button>
              ))}
              <div className="my-1 border-t border-[var(--ui-border)]" />
              <button
                type="button"
                onClick={() => {
                  setOsMenuOpen(false);
                  setWindows(INITIAL_WINDOWS);
                  setFocusedId(null);
                  onShowToast("Windows reset");
                }}
                className="block w-full rounded-lg px-3 py-1.5 text-left text-xs text-[var(--ui-muted)] transition-colors hover:bg-[var(--ui-hover)] hover:text-[var(--ui-text)]"
              >
                Reset Window Layout
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setSpotlightOpen(true)}
            className="font-mono-code flex items-center gap-1.5 rounded-md border border-[var(--ui-border)] bg-[var(--ui-bg)]/60 px-2 py-0.5 text-[10px] text-[var(--ui-muted)] transition-colors hover:text-[var(--ui-text)]"
          >
            <Search className="h-3 w-3 text-sky-400" />
            <span className="hidden sm:inline">Spotlight</span>
            <kbd className="rounded bg-[var(--ui-hover)] px-1 text-[9px]">⌘K</kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle OS Dark / Light theme"
            className="rounded-md p-1 transition-colors hover:bg-[var(--ui-hover)]"
          >
            {isDark ? <Sun className="h-3.5 w-3.5 text-amber-300" /> : <Moon className="h-3.5 w-3.5 text-indigo-500" />}
          </button>

          <Wifi className="hidden h-3.5 w-3.5 text-emerald-400 sm:block" />
          <div className="hidden items-center gap-1 text-[10px] text-[var(--ui-muted)] md:flex">
            <BatteryCharging className="h-3.5 w-3.5 text-emerald-400" />
            <span className="font-mono-code">98%</span>
          </div>
          <span className="font-mono-code text-[10px] font-semibold tracking-tight text-[var(--ui-text)] sm:text-[11px]">
            {clockText}
          </span>
        </div>
      </header>

      {/* HOME SCREEN = INTRODUCTION DESKTOP WORKSPACE */}
      <main className="relative z-10 h-[calc(100vh-36px)] overflow-y-auto px-4 pt-6 pb-28 sm:px-8 sm:pt-8">
        <div className="mx-auto grid max-w-6xl items-start gap-6 lg:grid-cols-12">
          {/* Left Desktop Icons Column: Project Folders + System Apps */}
          <div className="os-home-enter space-y-5 lg:col-span-4">
            <div>
              <p className="font-mono-code mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--ui-muted)]">
                My Work · Project Folders
              </p>
              <div className="grid grid-cols-2 gap-3">
                {PROJECTS.map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => openWindow("work", { projectId: proj.id })}
                    className="group flex flex-col items-start rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/55 p-3 text-left backdrop-blur-xl transition-all duration-200 hover:-translate-y-1 hover:border-sky-400/60 hover:bg-[var(--ui-tabbar)]/85 hover:shadow-xl"
                  >
                    <div className="flex w-full items-center justify-between">
                      <div className="relative flex h-10 w-12 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400 transition-transform group-hover:scale-105">
                        <Folder className="h-6 w-6 fill-sky-400/20" />
                      </div>
                      <span className="font-mono-code rounded-full bg-[var(--ui-bg)]/70 px-2 py-0.5 text-[9px] text-emerald-400">
                        {proj.num}
                      </span>
                    </div>
                    <span className="mt-2.5 text-xs font-bold tracking-tight">
                      {proj.name}.dir
                    </span>
                    <span className="text-[10px] text-[var(--ui-muted)]">{proj.category}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick System App Shortcuts */}
            <div>
              <p className="font-mono-code mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--ui-muted)]">
                System Applications
              </p>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: "about", label: "About Me", icon: User, color: "text-violet-400 bg-violet-500/15" },
                  { id: "skills", label: "Settings", icon: SlidersHorizontal, color: "text-emerald-400 bg-emerald-500/15" },
                  { id: "contact", label: "Messages", icon: MessageSquare, color: "text-orange-400 bg-orange-500/15" }
                ].map((app) => {
                  const Icon = app.icon;
                  return (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => openWindow(app.id)}
                      className="group flex flex-col items-center rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/50 px-2 py-3 backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-white/30"
                    >
                      <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${app.color}`}>
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="mt-2 text-[11px] font-semibold">{app.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Center-Right Home Screen Introduction Card + Draggable Sticky Note */}
          <div className="os-home-enter space-y-5 lg:col-span-8">
            <div className="relative overflow-hidden rounded-3xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/60 p-6 shadow-2xl backdrop-blur-2xl sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono-code inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-sky-400">
                  <Sparkles className="h-3 w-3" />
                  Home Screen · Personal OS
                </span>
                <span className="font-mono-code flex items-center gap-1.5 text-[11px] text-[var(--ui-muted)]">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  {DESIGNER_INFO.city}, India · Open to Select Work
                </span>
              </div>

              <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center">
                <img
                  src="/about-portrait.jpg"
                  alt={DESIGNER_INFO.name}
                  onClick={() => openWindow("about")}
                  className="h-20 w-20 cursor-pointer rounded-2xl border border-white/20 object-cover object-top shadow-lg transition-transform hover:scale-105 sm:h-24 sm:w-24"
                />
                <div>
                  <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
                    {DESIGNER_INFO.name}
                  </h1>
                  <p className="mt-1.5 font-display-bento text-lg italic text-sky-400 sm:text-xl">
                    {DESIGNER_INFO.currentRole} @ {DESIGNER_INFO.currentCompany} ·{" "}
                    {DESIGNER_INFO.currentTeam}
                  </p>
                </div>
              </div>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[var(--ui-muted)] sm:text-base">
                {DESIGNER_INFO.bio}
              </p>

              {/* Quick Launch App Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => openWindow("work")}
                  className="flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-sky-500/25 transition-transform hover:-translate-y-0.5"
                >
                  <FolderOpen className="h-4 w-4" />
                  <span>Open Project Folders</span>
                </button>
                <button
                  type="button"
                  onClick={() => openWindow("about")}
                  className="flex items-center gap-2 rounded-xl border border-[var(--ui-border)] bg-[var(--ui-bg)]/70 px-4 py-2.5 text-xs font-semibold transition-colors hover:border-violet-400"
                >
                  <User className="h-4 w-4 text-violet-400" />
                  <span>Profile Window</span>
                </button>
                <button
                  type="button"
                  onClick={() => openWindow("skills")}
                  className="flex items-center gap-2 rounded-xl border border-[var(--ui-border)] bg-[var(--ui-bg)]/70 px-4 py-2.5 text-xs font-semibold transition-colors hover:border-emerald-400"
                >
                  <SlidersHorizontal className="h-4 w-4 text-emerald-400" />
                  <span>System Settings</span>
                </button>
                <button
                  type="button"
                  onClick={() => openWindow("contact")}
                  className="flex items-center gap-2 rounded-xl border border-[var(--ui-border)] bg-[var(--ui-bg)]/70 px-4 py-2.5 text-xs font-semibold transition-colors hover:border-orange-400"
                >
                  <MessageSquare className="h-4 w-4 text-orange-400" />
                  <span>Messages App</span>
                </button>
              </div>
            </div>

            {/* Draggable Desktop Note + Quick Telemetry Strip */}
            <div className="grid gap-4 sm:grid-cols-12">
              <div
                onPointerDown={startNoteDrag}
                style={{ transform: `translate3d(${notePos.x}px, ${notePos.y}px, 0)` }}
                className="cursor-grab rounded-2xl border border-amber-400/35 bg-amber-400/15 p-4 backdrop-blur-xl active:cursor-grabbing sm:col-span-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-[10px] font-bold uppercase tracking-widest text-amber-400">
                    PINNED NOTE · DRAG ME
                  </span>
                  <span className="text-[10px] text-[var(--ui-muted)]">AaravOS Guide</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ui-text)]">
                  Click any folder or dock app to launch interactive windows. Drag titlebars,
                  minimize to dock, maximize fullscreen, or press <strong>⌘K</strong> anytime!
                </p>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/55 p-4 backdrop-blur-xl sm:col-span-5">
                <span className="font-mono-code text-[10px] uppercase tracking-widest text-[var(--ui-muted)]">
                  OS Telemetry
                </span>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-2xl font-black text-sky-400">04</span>
                  <span className="text-xs text-[var(--ui-muted)]">Shipped Folders</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(DESIGNER_INFO.email, "Email")}
                  className="font-mono-code mt-2 flex items-center justify-between rounded-lg border border-[var(--ui-border)] bg-[var(--ui-bg)]/60 px-2.5 py-1.5 text-[10px] transition-colors hover:border-sky-400"
                >
                  <span className="truncate">{DESIGNER_INFO.email}</span>
                  <Copy className="ml-2 h-3 w-3 shrink-0 text-sky-400" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* WINDOW 1 · MY WORK — PROJECT FOLDERS */}
      <OSWindow
        win={windows.work}
        isFocused={focusedId === "work"}
        onFocus={bringToFront}
        onClose={closeWindow}
        onMinimize={minimizeWindow}
        onToggleMaximize={toggleMaximize}
        onMove={moveWindow}
        icon={FolderOpen}
        accentColor="#38BDF8"
      >
        <div className="flex h-full flex-col sm:flex-row">
          {/* Finder Left Sidebar */}
          <aside className="shrink-0 border-b border-[var(--ui-border)] bg-[var(--ui-tabbar)]/50 p-3 sm:w-44 sm:border-r sm:border-b-0">
            <p className="font-mono-code mb-2 px-2 text-[10px] font-bold uppercase tracking-widest text-[var(--ui-muted)]">
              Locations
            </p>
            <div className="flex gap-1 overflow-x-auto sm:flex-col">
              {workCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setWorkFilter(cat);
                    setOpenedFolderProjId(null);
                  }}
                  className={`rounded-lg px-2.5 py-1.5 text-left text-xs font-medium whitespace-nowrap transition-colors ${
                    workFilter === cat && !openedFolderProject
                      ? "bg-sky-500 text-slate-950 font-bold"
                      : "text-[var(--ui-muted)] hover:bg-[var(--ui-hover)] hover:text-[var(--ui-text)]"
                  }`}
                >
                  {cat === "ALL" ? "All Folders (4)" : cat}
                </button>
              ))}
            </div>
          </aside>

          {/* Finder Main Pane: Folder Grid OR Opened Project Folder */}
          <div className="flex-1 p-4 sm:p-5">
            {!openedFolderProject ? (
              <div>
                <div className="mb-4 flex items-center justify-between border-b border-[var(--ui-border)] pb-3">
                  <span className="font-mono-code text-xs text-[var(--ui-muted)]">
                    /Users/aarav/My_Work/{workFilter === "ALL" ? "" : workFilter}
                  </span>
                  <span className="font-mono-code text-[11px] text-sky-400">
                    Click any folder to inspect
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {filteredProjects.map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => {
                        setOpenedFolderProjId(proj.id);
                        setWorkViewMode("final");
                      }}
                      className="group overflow-hidden rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/50 p-3 text-left transition-all hover:-translate-y-0.5 hover:border-sky-400/60 hover:shadow-xl"
                    >
                      <div className="relative h-32 overflow-hidden rounded-xl border border-[var(--ui-border)]">
                        <img
                          src={proj.image}
                          alt={proj.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="font-mono-code absolute top-2 left-2 flex items-center gap-1 rounded-md bg-black/75 px-2 py-0.5 text-[10px] text-sky-300 backdrop-blur-sm">
                          <Folder className="h-3 w-3" />
                          <span>{proj.name}.dir</span>
                        </div>
                        <span className="font-mono-code absolute right-2 bottom-2 rounded-md bg-emerald-500 px-2 py-0.5 text-[10px] font-bold text-slate-950">
                          {proj.impact}
                        </span>
                      </div>
                      <h3 className="mt-3 text-sm font-bold">{proj.title}</h3>
                      <p className="mt-1 line-clamp-2 text-xs text-[var(--ui-muted)]">
                        {proj.subtitle}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Folder Breadcrumb + Controls */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--ui-border)] pb-3">
                  <button
                    type="button"
                    onClick={() => setOpenedFolderProjId(null)}
                    className="flex items-center gap-1.5 rounded-lg border border-[var(--ui-border)] bg-[var(--ui-tabbar)] px-3 py-1.5 text-xs font-semibold transition-colors hover:border-sky-400"
                  >
                    <ArrowLeft className="h-3.5 w-3.5 text-sky-400" />
                    <span>All Folders</span>
                  </button>

                  <div className="flex items-center gap-1 rounded-lg border border-[var(--ui-border)] bg-[var(--ui-tabbar)] p-0.5">
                    <button
                      type="button"
                      onClick={() => setWorkViewMode("final")}
                      className={`rounded-md px-2.5 py-1 text-[11px] font-medium ${
                        workViewMode === "final" ? "bg-sky-500 text-slate-950 font-bold" : "text-[var(--ui-muted)]"
                      }`}
                    >
                      Final Preview
                    </button>
                    <button
                      type="button"
                      onClick={() => setWorkViewMode("diff")}
                      className={`rounded-md px-2.5 py-1 text-[11px] font-medium ${
                        workViewMode === "diff" ? "bg-sky-500 text-slate-950 font-bold" : "text-[var(--ui-muted)]"
                      }`}
                    >
                      Wireframe ↔ UI
                    </button>
                  </div>
                </div>

                {workViewMode === "diff" ? (
                  <BeforeAfterSlider
                    project={openedFolderProject}
                    heightClass="h-[230px] sm:h-[260px]"
                    fullColor={true}
                    hideHeader={true}
                  />
                ) : (
                  <div className="overflow-hidden rounded-xl border border-[var(--ui-border)]">
                    <img
                      src={openedFolderProject.image}
                      alt={openedFolderProject.title}
                      className="h-[230px] w-full object-cover sm:h-[260px]"
                    />
                  </div>
                )}

                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="font-mono-code flex items-center gap-2 text-[11px] text-sky-400">
                      <span>{openedFolderProject.category}</span>
                      <span>·</span>
                      <span>{openedFolderProject.timeline}</span>
                      <span>·</span>
                      <span>{openedFolderProject.platform}</span>
                    </div>
                    <h3 className="mt-1 text-lg font-extrabold">{openedFolderProject.title}</h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenProject(openedFolderProject)}
                    className="flex items-center gap-1.5 rounded-xl bg-sky-500 px-3.5 py-2 text-xs font-bold text-slate-950 transition-transform hover:scale-[1.03]"
                  >
                    <span>Full Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/50 p-3">
                    <p className="font-mono-code text-[10px] uppercase text-[var(--ui-muted)]">Problem</p>
                    <p className="mt-1 text-xs leading-relaxed">{openedFolderProject.problem}</p>
                  </div>
                  <div className="rounded-xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/50 p-3">
                    <p className="font-mono-code text-[10px] uppercase text-emerald-400">
                      Solution · {openedFolderProject.impact}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed">{openedFolderProject.solution}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </OSWindow>

      {/* WINDOW 2 · ABOUT ME — PROFILE WINDOW */}
      <OSWindow
        win={windows.about}
        isFocused={focusedId === "about"}
        onFocus={bringToFront}
        onClose={closeWindow}
        onMinimize={minimizeWindow}
        onToggleMaximize={toggleMaximize}
        onMove={moveWindow}
        icon={User}
        accentColor="#A78BFA"
      >
        <div className="p-5 sm:p-6">
          {/* Profile Identity Banner */}
          <div className="flex flex-col gap-5 rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/55 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="group relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-violet-400/40">
                <img
                  src="/about-portrait.jpg"
                  alt={DESIGNER_INFO.name}
                  className="h-full w-full object-cover object-top grayscale transition-all duration-300 group-hover:scale-105 group-hover:grayscale-0"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-extrabold tracking-tight">{DESIGNER_INFO.name}</h2>
                  <span className="font-mono-code rounded-full bg-violet-500/20 px-2 py-0.5 text-[10px] font-bold text-violet-400">
                    PRO
                  </span>
                </div>
                <p className="text-xs font-medium text-violet-400">
                  {DESIGNER_INFO.currentRole} · {DESIGNER_INFO.currentCompany}
                </p>
                <p className="mt-1 flex items-center gap-1 text-[11px] text-[var(--ui-muted)]">
                  <MapPin className="h-3 w-3" />
                  <span>{DESIGNER_INFO.city}, India</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenResume}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-violet-500 px-4 py-2 text-xs font-bold text-white transition-transform hover:scale-[1.03]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>View Resume</span>
            </button>
          </div>

          {/* Profile Sub-Tabs */}
          <div className="mt-4 flex flex-wrap gap-1.5 border-b border-[var(--ui-border)] pb-3">
            {[
              { id: "overview", label: "Overview" },
              { id: "experience", label: "Experience" },
              { id: "process", label: "Thinking Spine" },
              { id: "awards", label: "Recognition" }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setAboutTab(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  aboutTab === tab.id
                    ? "bg-violet-500 text-white"
                    : "bg-[var(--ui-tabbar)]/60 text-[var(--ui-muted)] hover:text-[var(--ui-text)]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-4">
            {aboutTab === "overview" && (
              <div className="space-y-4">
                <blockquote className="font-display-bento rounded-xl border-l-2 border-violet-400 bg-[var(--ui-tabbar)]/40 px-4 py-3 text-lg italic">
                  “{DESIGNER_INFO.moodQuote.replace("\n", " ")}”
                </blockquote>
                <p className="text-sm leading-relaxed text-[var(--ui-muted)]">{DESIGNER_INFO.bio}</p>
              </div>
            )}

            {aboutTab === "experience" && (
              <div className="space-y-3">
                {EXPERIENCE_LEDGER.map((exp) => (
                  <div
                    key={exp.company}
                    className="rounded-xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/40 p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold">{exp.role}</span>
                      <span className="font-mono-code text-[11px] text-violet-400">{exp.period}</span>
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-[var(--ui-text)]">{exp.company}</p>
                    <p className="mt-1 text-xs text-[var(--ui-muted)]">{exp.scope}</p>
                  </div>
                ))}
              </div>
            )}

            {aboutTab === "process" && (
              <div className="grid gap-3 sm:grid-cols-2">
                {THINKING_STEPS.map((step) => (
                  <div
                    key={step.num}
                    className="rounded-xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/40 p-3.5"
                  >
                    <span className="font-mono-code text-[10px] font-bold text-violet-400">
                      STEP {step.num}
                    </span>
                    <h4 className="mt-0.5 text-sm font-bold">{step.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ui-muted)]">{step.summary}</p>
                    <p className="font-mono-code mt-2 text-[10px] text-emerald-400">{step.deliverable}</p>
                  </div>
                ))}
              </div>
            )}

            {aboutTab === "awards" && (
              <div className="divide-y divide-[var(--ui-border)] rounded-xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/40 px-4">
                {RECOGNITION_LIST.map((rec) => (
                  <div key={rec.title} className="flex items-center justify-between gap-3 py-3">
                    <div>
                      <p className="text-xs font-bold">{rec.title}</p>
                      <p className="text-[11px] text-[var(--ui-muted)]">{rec.org}</p>
                    </div>
                    <span className="font-mono-code flex items-center gap-1 text-xs font-bold text-violet-400">
                      <Award className="h-3.5 w-3.5" />
                      {rec.year}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </OSWindow>

      {/* WINDOW 3 · SKILLS — SYSTEM SETTINGS */}
      <OSWindow
        win={windows.skills}
        isFocused={focusedId === "skills"}
        onFocus={bringToFront}
        onClose={closeWindow}
        onMinimize={minimizeWindow}
        onToggleMaximize={toggleMaximize}
        onMove={moveWindow}
        icon={SlidersHorizontal}
        accentColor="#34D399"
      >
        <div className="flex h-full flex-col sm:flex-row">
          <aside className="shrink-0 border-b border-[var(--ui-border)] bg-[var(--ui-tabbar)]/50 p-3 sm:w-48 sm:border-r sm:border-b-0">
            <p className="font-mono-code mb-2 px-2 text-[10px] font-bold uppercase tracking-widest text-[var(--ui-muted)]">
              System Preferences
            </p>
            <div className="flex gap-1 overflow-x-auto sm:flex-col">
              {[
                { id: "skills", label: "Skills & Craft", icon: Layers },
                { id: "appearance", label: "Wallpaper & Theme", icon: Palette },
                { id: "aboutOS", label: "System Specs", icon: Cpu }
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSettingsTab(item.id)}
                    className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium whitespace-nowrap transition-colors ${
                      settingsTab === item.id
                        ? "bg-emerald-500 text-slate-950 font-bold"
                        : "text-[var(--ui-muted)] hover:bg-[var(--ui-hover)] hover:text-[var(--ui-text)]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="flex-1 p-5">
            {settingsTab === "skills" && (
              <div className="space-y-5">
                <div>
                  <h3 className="text-sm font-extrabold">Core Craft Capabilities</h3>
                  <p className="text-xs text-[var(--ui-muted)]">
                    Measured across production launches & design-to-code systems.
                  </p>
                </div>

                <div className="space-y-3.5 rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/45 p-4">
                  {CRAFT_METRICS.map((m) => (
                    <div key={m.name}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold">{m.name}</span>
                        <span className="font-mono-code text-[11px] text-emerald-400">
                          {m.tag} · {m.val}%
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[var(--ui-border)]">
                        <div
                          style={{ width: `${m.val}%` }}
                          className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-sky-400"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <p className="font-mono-code mb-2.5 text-[10px] font-bold uppercase tracking-widest text-[var(--ui-muted)]">
                    Installed Modules & Tooling
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SKILL_PILLS.map((pill) => (
                      <span
                        key={pill}
                        className="rounded-xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/65 px-3 py-1.5 text-xs font-medium"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {settingsTab === "appearance" && (
              <div className="space-y-5">
                <div className="flex items-center justify-between rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/45 p-4">
                  <div>
                    <h4 className="text-sm font-bold">OS Theme Mode</h4>
                    <p className="text-xs text-[var(--ui-muted)]">
                      Switch between Neural Obsidian and Prism Daylight
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onToggleTheme}
                    className="flex items-center gap-2 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-bold text-slate-950"
                  >
                    {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                    <span>{isDark ? "Daylight" : "Obsidian"}</span>
                  </button>
                </div>

                <div className="rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/45 p-4">
                  <h4 className="text-sm font-bold">Desktop Wallpaper Engine</h4>
                  <div className="mt-3 grid grid-cols-3 gap-2.5">
                    {[
                      { id: "nebula", label: "Nebula Aura" },
                      { id: "grid", label: "Matrix Grid" },
                      { id: "horizon", label: "Horizon Glow" }
                    ].map((wp) => (
                      <button
                        key={wp.id}
                        type="button"
                        onClick={() => {
                          setWallpaper(wp.id);
                          onShowToast(`Wallpaper: ${wp.label}`);
                        }}
                        className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                          wallpaper === wp.id
                            ? "border-emerald-400 bg-emerald-500/20 text-emerald-300"
                            : "border-[var(--ui-border)] bg-[var(--ui-bg)]/50 text-[var(--ui-muted)]"
                        }`}
                      >
                        {wp.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/45 p-4">
                  <div>
                    <h4 className="text-sm font-bold">Spring Dock Magnification</h4>
                    <p className="text-xs text-[var(--ui-muted)]">
                      Wave scale animation when hovering dock icons
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDockMagnify((prev) => !prev)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                      dockMagnify ? "bg-emerald-500 text-slate-950" : "bg-[var(--ui-hover)] text-[var(--ui-muted)]"
                    }`}
                  >
                    {dockMagnify ? "ON" : "OFF"}
                  </button>
                </div>
              </div>
            )}

            {settingsTab === "aboutOS" && (
              <div className="space-y-3 rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/45 p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/20 text-sky-400">
                    <Cpu className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-extrabold">AaravOS Personal Edition</h4>
                    <p className="font-mono-code text-xs text-[var(--ui-muted)]">Version 26.4 · React 19 + GSAP 3</p>
                  </div>
                </div>
                <div className="font-mono-code space-y-2 border-t border-[var(--ui-border)] pt-3 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[var(--ui-muted)]">Designer</span>
                    <span>{DESIGNER_INFO.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--ui-muted)]">Location</span>
                    <span>{DESIGNER_INFO.city}, India</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--ui-muted)]">Shortcut</span>
                    <span>⌘K / Ctrl+K Spotlight</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </OSWindow>

      {/* WINDOW 4 · CONTACT — MESSAGES APPLICATION */}
      <OSWindow
        win={windows.contact}
        isFocused={focusedId === "contact"}
        onFocus={bringToFront}
        onClose={closeWindow}
        onMinimize={minimizeWindow}
        onToggleMaximize={toggleMaximize}
        onMove={moveWindow}
        icon={MessageSquare}
        accentColor="#FB923C"
      >
        <div className="flex h-full flex-col sm:flex-row">
          {/* Left Threads List */}
          <aside className="shrink-0 border-b border-[var(--ui-border)] bg-[var(--ui-tabbar)]/50 p-3 sm:w-48 sm:border-r sm:border-b-0">
            <div className="flex items-center gap-2.5 rounded-xl bg-orange-500/15 p-2.5 ring-1 ring-orange-400/35">
              <img
                src="/about-portrait.jpg"
                alt={DESIGNER_INFO.name}
                className="h-9 w-9 rounded-full object-cover object-top"
              />
              <div className="min-w-0">
                <p className="truncate text-xs font-bold">{DESIGNER_INFO.name}</p>
                <p className="flex items-center gap-1 text-[10px] text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Online now
                </p>
              </div>
            </div>

            <div className="mt-3 space-y-2">
              <button
                type="button"
                onClick={() => handleCopy(DESIGNER_INFO.email, "Email")}
                className="flex w-full items-center justify-between rounded-lg border border-[var(--ui-border)] bg-[var(--ui-bg)]/60 px-2.5 py-2 text-[11px] transition-colors hover:border-orange-400"
              >
                <span className="flex items-center gap-1.5 truncate">
                  <Mail className="h-3 w-3 text-orange-400" />
                  <span className="truncate">{DESIGNER_INFO.email}</span>
                </span>
                {copiedField === "Email" ? (
                  <Check className="h-3 w-3 shrink-0 text-emerald-400" />
                ) : (
                  <Copy className="h-3 w-3 shrink-0 opacity-60" />
                )}
              </button>
              <button
                type="button"
                onClick={() => handleCopy(DESIGNER_INFO.phone, "Phone")}
                className="flex w-full items-center justify-between rounded-lg border border-[var(--ui-border)] bg-[var(--ui-bg)]/60 px-2.5 py-2 text-[11px] transition-colors hover:border-orange-400"
              >
                <span className="flex items-center gap-1.5 truncate">
                  <Phone className="h-3 w-3 text-orange-400" />
                  <span className="truncate">{DESIGNER_INFO.phone}</span>
                </span>
                {copiedField === "Phone" ? (
                  <Check className="h-3 w-3 shrink-0 text-emerald-400" />
                ) : (
                  <Copy className="h-3 w-3 shrink-0 opacity-60" />
                )}
              </button>
            </div>
          </aside>

          {/* Right Live Message Thread */}
          <div className="flex min-h-0 flex-1 flex-col justify-between p-4">
            <div className="flex-1 space-y-3 overflow-y-auto pr-1">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      msg.sender === "user"
                        ? "rounded-br-sm bg-sky-500 font-medium text-slate-950"
                        : "rounded-bl-sm border border-[var(--ui-border)] bg-[var(--ui-tabbar)]"
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.withActions && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleCopy(DESIGNER_INFO.email, "Email")}
                          className="rounded-lg bg-orange-500 px-2.5 py-1 text-[10px] font-bold text-white"
                        >
                          Copy Email
                        </button>
                        <button
                          type="button"
                          onClick={onOpenResume}
                          className="rounded-lg border border-[var(--ui-border)] bg-[var(--ui-bg)] px-2.5 py-1 text-[10px] font-semibold"
                        >
                          Open Resume
                        </button>
                      </div>
                    )}
                  </div>
                  <span className="font-mono-code mt-1 text-[9px] text-[var(--ui-muted)]">
                    {msg.time}
                  </span>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-1.5 rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)] px-3 py-2 w-fit text-xs text-[var(--ui-muted)]">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-orange-400" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-orange-400 [animation-delay:120ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-orange-400 [animation-delay:240ms]" />
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <div className="mt-3 space-y-2 border-t border-[var(--ui-border)] pt-3">
              <div className="flex flex-wrap gap-1.5">
                {QUICK_REPLIES.map((qr) => (
                  <button
                    key={qr}
                    type="button"
                    onClick={() => sendMessage(qr)}
                    className="rounded-full border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/70 px-2.5 py-1 text-[10px] font-medium transition-colors hover:border-orange-400"
                  >
                    {qr}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder={`Message ${DESIGNER_INFO.name}...`}
                  className="flex-1 rounded-xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/70 px-3.5 py-2 text-xs text-[var(--ui-text)] placeholder:text-[var(--ui-muted)] focus:border-orange-400 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-500 text-white transition-transform hover:scale-105 active:scale-95"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </OSWindow>

      {/* ⌘K SPOTLIGHT QUICK LAUNCHER */}
      {spotlightOpen && (
        <div
          onClick={() => setSpotlightOpen(false)}
          className="fixed inset-0 z-[80] flex items-start justify-center bg-black/50 px-4 pt-24 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-bg)]/95 shadow-2xl backdrop-blur-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--ui-border)] px-4 py-3">
              <Search className="h-4 w-4 text-sky-400" />
              <input
                autoFocus
                type="text"
                value={spotlightQuery}
                onChange={(e) => setSpotlightQuery(e.target.value)}
                placeholder="Search apps, project folders, or commands..."
                className="flex-1 bg-transparent text-sm text-[var(--ui-text)] placeholder:text-[var(--ui-muted)] focus:outline-none"
              />
              <kbd className="font-mono-code rounded border border-[var(--ui-border)] px-1.5 py-0.5 text-[10px] text-[var(--ui-muted)]">
                ESC
              </kbd>
            </div>
            <div className="max-h-72 overflow-y-auto p-2">
              {spotlightItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.action}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-sky-500/15"
                >
                  <span className="text-xs font-bold">{item.label}</span>
                  <span className="font-mono-code text-[10px] text-[var(--ui-muted)]">{item.sub}</span>
                </button>
              ))}
              {spotlightItems.length === 0 && (
                <p className="py-6 text-center text-xs text-[var(--ui-muted)]">
                  No matching OS module found.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SPRING-MAGNIFYING BOTTOM OS DOCK */}
      <nav
        aria-label="Future OS Dock"
        className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 px-2"
      >
        <div
          onMouseLeave={() => setHoveredDockIdx(null)}
          className="flex items-end gap-1.5 rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/80 px-2.5 py-2 shadow-[0_20px_50px_rgba(0,0,0,0.4)] backdrop-blur-2xl sm:gap-2.5 sm:px-3"
        >
          {dockItems.map((item, idx) => {
            const Icon = item.icon;
            const winState = windows[item.id];
            const isOpen = winState?.open;
            const isActive = item.id === "home" ? !focusedId : focusedId === item.id;

            let scale = 1;
            if (dockMagnify && hoveredDockIdx !== null) {
              const dist = Math.abs(hoveredDockIdx - idx);
              scale = dist === 0 ? 1.32 : dist === 1 ? 1.15 : 1;
            }

            return (
              <div key={item.id} className="relative flex flex-col items-center">
                {hoveredDockIdx === idx && (
                  <span className="font-mono-code pointer-events-none absolute -top-9 rounded-lg border border-[var(--ui-border)] bg-[var(--ui-bg)] px-2.5 py-1 text-[10px] font-semibold whitespace-nowrap shadow-lg">
                    {item.label}
                  </span>
                )}
                <button
                  type="button"
                  onMouseEnter={() => setHoveredDockIdx(idx)}
                  onClick={() => handleDockClick(item.id)}
                  aria-label={item.label}
                  style={{
                    transform: `scale(${scale}) translateY(${scale > 1 ? -4 : 0}px)`
                  }}
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-150 sm:h-11 sm:w-11 ${
                    isActive
                      ? "border-white/40 bg-[var(--ui-bg)] shadow-lg"
                      : "border-[var(--ui-border)] bg-[var(--ui-bg)]/70 hover:bg-[var(--ui-bg)]"
                  }`}
                >
                  <Icon className="h-5 w-5" style={{ color: item.color }} />
                </button>
                <span
                  className={`mt-1 h-1 w-1 rounded-full transition-opacity ${
                    isOpen || (item.id === "home" && !focusedId)
                      ? "bg-sky-400 opacity-100"
                      : "opacity-0"
                  }`}
                />
              </div>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
