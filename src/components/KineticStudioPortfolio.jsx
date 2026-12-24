import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Award,
  Check,
  Compass,
  Copy,
  Cpu,
  Eye,
  FileText,
  Layers,
  Mail,
  Moon,
  MousePointer,
  Phone,
  Send,
  Sliders,
  Sparkles,
  Sun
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

const NAV_ITEMS = [
  { id: "hero", label: "Intro" },
  { id: "work", label: "Work" },
  { id: "sandbox", label: "Playground" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" }
];

const MARQUEE_ITEMS = [
  "DESIGN SYSTEMS",
  "AGENTIC AI INTERFACES",
  "60FPS MOTION CRAFT",
  "0 → 1 FINTECH",
  "PROTOTYPING IN CODE",
  "SPATIAL INTERACTION"
];

/**
 * Interactive Gravity Constellation Canvas for Hero backdrop.
 * Reacts smoothly to mouse movement & click shockwaves at 60fps.
 */
function ConstellationCanvas({ isDark }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    let animId = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { x: -9999, y: -9999, active: false };
    const ripples = [];
    const particles = [];
    const COUNT = 56;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (particles.length === 0 && width > 0 && height > 0) {
        for (let i = 0; i < COUNT; i += 1) {
          particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.45,
            vy: (Math.random() - 0.5) * 0.45,
            r: 1.4 + Math.random() * 2.2,
            accent: i % 5 === 0 ? "orange" : i % 7 === 0 ? "mint" : "neutral"
          });
        }
      }
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const onLeave = () => {
      mouse.active = false;
    };

    const onClick = (e) => {
      const rect = canvas.getBoundingClientRect();
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        r: 8,
        alpha: 0.7
      });
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    canvas.addEventListener("pointerleave", onLeave);
    window.addEventListener("click", onClick);

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      // Soft ambient radial glow at cursor
      if (mouse.active) {
        const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 260);
        grad.addColorStop(0, isDark ? "rgba(255, 90, 38, 0.12)" : "rgba(255, 90, 38, 0.11)");
        grad.addColorStop(0.5, isDark ? "rgba(44, 234, 163, 0.05)" : "rgba(15, 118, 110, 0.04)");
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // Click ripples
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const rp = ripples[i];
        rp.r += 5.5;
        rp.alpha *= 0.94;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 90, 38, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Push nearby particles gently outward
        for (let j = 0; j < particles.length; j += 1) {
          const p = particles[j];
          const dx = p.x - rp.x;
          const dy = p.y - rp.y;
          const dist = Math.hypot(dx, dy);
          if (Math.abs(dist - rp.r) < 28 && dist > 1) {
            p.vx += (dx / dist) * 0.35;
            p.vy += (dy / dist) * 0.35;
          }
        }

        if (rp.alpha < 0.03) ripples.splice(i, 1);
      }

      // Update + draw particles
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 190 && dist > 12) {
            const pull = (1 - dist / 190) * 0.04;
            p.vx += (dx / dist) * pull;
            p.vy += (dy / dist) * pull;
          }
        }

        p.vx *= 0.985;
        p.vy *= 0.985;
        p.vx += (Math.random() - 0.5) * 0.025;
        p.vy += (Math.random() - 0.5) * 0.025;

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        // Connections
        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = q.x - p.x;
          const dy = q.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            const alpha = (1 - dist / 135) * (isDark ? 0.22 : 0.16);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle =
              p.accent === "orange" || q.accent === "orange"
                ? `rgba(255, 90, 38, ${(alpha * 1.4).toFixed(3)})`
                : isDark
                  ? `rgba(244, 244, 246, ${alpha.toFixed(3)})`
                  : `rgba(24, 24, 27, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Mouse tether
        if (mouse.active) {
          const mdx = mouse.x - p.x;
          const mdy = mouse.y - p.y;
          const mdist = Math.hypot(mdx, mdy);
          if (mdist < 165) {
            const mAlpha = (1 - mdist / 165) * 0.45;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(255, 90, 38, ${mAlpha.toFixed(3)})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        if (p.accent === "orange") {
          ctx.fillStyle = "#FF5A26";
        } else if (p.accent === "mint") {
          ctx.fillStyle = isDark ? "#2CEAA3" : "#0F766E";
        } else {
          ctx.fillStyle = isDark ? "rgba(244,244,246,0.52)" : "rgba(24,24,27,0.45)";
        }
        ctx.fill();
      }

      animId = window.requestAnimationFrame(tick);
    };

    animId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("click", onClick);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

/**
 * Sandbox Tab 1: Magnetic Ferrofluid Vector Field Canvas.
 * Mode switches between Attract, Repel, and Vortex.
 */
function FerrofluidField({ isDark }) {
  const canvasRef = useRef(null);
  const [mode, setMode] = useState("attract");
  const modeRef = useRef("attract");

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let animId = 0;

    const pointer = { x: -999, y: -999, active: false };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    resize();
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    let phase = 0;
    const draw = () => {
      phase += 0.028;
      ctx.clearRect(0, 0, width, height);

      const cols = Math.max(10, Math.floor(width / 32));
      const rows = Math.max(6, Math.floor(height / 32));
      const stepX = width / (cols + 1);
      const stepY = height / (rows + 1);

      for (let ix = 1; ix <= cols; ix += 1) {
        for (let iy = 1; iy <= rows; iy += 1) {
          const bx = ix * stepX;
          const by = iy * stepY;

          let angle = Math.sin(ix * 0.35 + phase) * 0.5 + Math.cos(iy * 0.35 - phase) * 0.5;
          let energy = 0;

          if (pointer.active) {
            const dx = pointer.x - bx;
            const dy = pointer.y - by;
            const dist = Math.hypot(dx, dy);
            if (dist < 180) {
              energy = 1 - dist / 180;
              const baseAngle = Math.atan2(dy, dx);
              if (modeRef.current === "attract") {
                angle = baseAngle;
              } else if (modeRef.current === "repel") {
                angle = baseAngle + Math.PI;
              } else {
                angle = baseAngle + Math.PI / 2;
              }
            }
          }

          const len = 7 + energy * 14;
          const x2 = bx + Math.cos(angle) * len;
          const y2 = by + Math.sin(angle) * len;

          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.lineTo(x2, y2);
          ctx.lineWidth = 1.6 + energy * 1.8;
          ctx.lineCap = "round";

          if (energy > 0.35) {
            ctx.strokeStyle = modeRef.current === "vortex" ? "#2CEAA3" : "#FF5A26";
          } else if (energy > 0.08) {
            ctx.strokeStyle = isDark ? "rgba(255,140,90,0.75)" : "rgba(255,90,38,0.75)";
          } else {
            ctx.strokeStyle = isDark ? "rgba(255,255,255,0.22)" : "rgba(20,20,24,0.22)";
          }
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(x2, y2, 1.4 + energy * 1.6, 0, Math.PI * 2);
          ctx.fillStyle = energy > 0.25 ? "#FF5A26" : isDark ? "rgba(255,255,255,0.4)" : "rgba(20,20,24,0.35)";
          ctx.fill();
        }
      }

      animId = window.requestAnimationFrame(draw);
    };

    animId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [isDark]);

  return (
    <div className="relative flex h-[320px] flex-col justify-between overflow-hidden rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)] p-4 sm:h-[360px]">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full cursor-crosshair" />
      <div className="pointer-events-none relative z-10 flex items-center justify-between gap-2">
        <span className="font-mono-code rounded-full border border-[var(--ui-border)] bg-[var(--ui-bg)]/85 px-3 py-1 text-[11px] uppercase tracking-wider text-[var(--ui-text)] backdrop-blur-md">
          Move cursor across vector grid
        </span>
        <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-[var(--ui-border)] bg-[var(--ui-bg)]/90 p-1 backdrop-blur-md">
          {[
            { id: "attract", label: "Attract" },
            { id: "repel", label: "Repel" },
            { id: "vortex", label: "Vortex" }
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                mode === m.id
                  ? "bg-[#FF5A26] text-white"
                  : "text-[var(--ui-muted)] hover:text-[var(--ui-text)]"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>
      <div className="pointer-events-none relative z-10 font-mono-code text-[11px] text-[var(--ui-muted)]">
        60fps Canvas Needle Simulation · Zero DOM reflows
      </div>
    </div>
  );
}

/**
 * Sandbox Tab 2: Interactive Draggable Physics Token Toybox.
 */
function SpringTokenToybox() {
  const boxRef = useRef(null);
  const [zeroG, setZeroG] = useState(false);
  const zeroGRef = useRef(false);
  const [tokens, setTokens] = useState(() => [
    { id: "gsap", label: "GSAP Motion", x: 40, y: 40, vx: 1.5, vy: 0.4, color: "#2CEAA3", text: "#092117" },
    { id: "figma", label: "Figma Tokens", x: 180, y: 70, vx: -1.1, vy: 1.2, color: "#FF5A26", text: "#FFFFFF" },
    { id: "react", label: "React 19", x: 90, y: 150, vx: 1.3, vy: -0.9, color: "#38BDF8", text: "#082032" },
    { id: "ai", label: "Agentic UX", x: 250, y: 120, vx: -1.4, vy: -0.6, color: "#FACC15", text: "#261B02" },
    { id: "systems", label: "Design Systems", x: 130, y: 210, vx: 0.9, vy: 1.1, color: "#C084FC", text: "#230738" },
    { id: "craft", label: "60fps Craft", x: 290, y: 40, vx: -0.8, vy: 1.4, color: "#FB7185", text: "#FFFFFF" }
  ]);
  const stateRef = useRef(tokens);
  const dragRef = useRef({ id: null, offsetX: 0, offsetY: 0, lastX: 0, lastY: 0 });

  useEffect(() => {
    zeroGRef.current = zeroG;
  }, [zeroG]);

  useEffect(() => {
    let animId = 0;

    const tick = () => {
      const box = boxRef.current;
      if (box) {
        const maxW = Math.max(200, box.clientWidth - 138);
        const maxH = Math.max(180, box.clientHeight - 46);
        const next = stateRef.current.map((item) => {
          if (dragRef.current.id === item.id) return item;

          let { x, y, vx, vy } = item;
          const gravity = zeroGRef.current ? 0 : 0.22;
          const friction = zeroGRef.current ? 0.996 : 0.985;
          vy += gravity;
          vx *= friction;
          vy *= friction;

          x += vx;
          y += vy;

          if (x <= 12) {
            x = 12;
            vx = Math.abs(vx) * 0.82;
          } else if (x >= maxW) {
            x = maxW;
            vx = -Math.abs(vx) * 0.82;
          }

          if (y <= 14) {
            y = 14;
            vy = Math.abs(vy) * 0.8;
          } else if (y >= maxH) {
            y = maxH;
            vy = -Math.abs(vy) * 0.72;
            if (!zeroGRef.current && Math.abs(vy) < 0.8) vy = 0;
          }

          return { ...item, x, y, vx, vy };
        });

        stateRef.current = next;
        setTokens(next);
      }
      animId = window.requestAnimationFrame(tick);
    };

    animId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(animId);
  }, []);

  const scatterAll = () => {
    stateRef.current = stateRef.current.map((t) => ({
      ...t,
      vx: (Math.random() - 0.5) * 14,
      vy: -6 - Math.random() * 8
    }));
  };

  const handlePointerDown = (e, id) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const box = boxRef.current?.getBoundingClientRect();
    const item = stateRef.current.find((t) => t.id === id);
    if (!box || !item) return;
    dragRef.current = {
      id,
      offsetX: e.clientX - box.left - item.x,
      offsetY: e.clientY - box.top - item.y,
      lastX: e.clientX,
      lastY: e.clientY
    };
  };

  const handlePointerMove = (e) => {
    const activeId = dragRef.current.id;
    if (!activeId) return;
    const box = boxRef.current?.getBoundingClientRect();
    if (!box) return;
    const nx = Math.max(8, Math.min(box.width - 135, e.clientX - box.left - dragRef.current.offsetX));
    const ny = Math.max(8, Math.min(box.height - 46, e.clientY - box.top - dragRef.current.offsetY));
    const vx = (e.clientX - dragRef.current.lastX) * 0.55;
    const vy = (e.clientY - dragRef.current.lastY) * 0.55;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;

    stateRef.current = stateRef.current.map((t) =>
      t.id === activeId ? { ...t, x: nx, y: ny, vx, vy } : t
    );
  };

  const handlePointerUp = () => {
    dragRef.current.id = null;
  };

  return (
    <div
      ref={boxRef}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative flex h-[320px] select-none flex-col justify-between overflow-hidden rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)] p-4 sm:h-[360px]"
    >
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="font-mono-code rounded-full border border-[var(--ui-border)] bg-[var(--ui-bg)]/85 px-3 py-1 text-[11px] uppercase tracking-wider text-[var(--ui-text)]">
          Grab & fling skill pills
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZeroG((prev) => !prev)}
            className={`rounded-full border border-[var(--ui-border)] px-3 py-1 text-[11px] font-medium transition-colors ${
              zeroG ? "bg-[#2CEAA3] text-[#082217]" : "bg-[var(--ui-bg)] text-[var(--ui-text)]"
            }`}
          >
            {zeroG ? "Zero-G: ON" : "Gravity: ON"}
          </button>
          <button
            type="button"
            onClick={scatterAll}
            className="rounded-full bg-[#FF5A26] px-3 py-1 text-[11px] font-semibold text-white transition-transform active:scale-95"
          >
            Scatter!
          </button>
        </div>
      </div>

      {tokens.map((t) => (
        <button
          key={t.id}
          type="button"
          onPointerDown={(e) => handlePointerDown(e, t.id)}
          style={{
            transform: `translate3d(${t.x.toFixed(1)}px, ${t.y.toFixed(1)}px, 0)`,
            backgroundColor: t.color,
            color: t.text
          }}
          className="absolute top-0 left-0 cursor-grab rounded-full px-4 py-2 text-xs font-bold shadow-lg transition-shadow hover:shadow-xl active:cursor-grabbing"
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

/**
 * Sandbox Tab 3: Spotlight Reveal Hover Portrait.
 * Monochrome stylized base reveals crisp full-color photo strictly inside cursor spotlight.
 */
function SpotlightPortraitCard() {
  const wrapRef = useRef(null);
  const [spot, setSpot] = useState({ x: 50, y: 45, active: false });
  const [lockedColor, setLockedColor] = useState(false);

  const onMove = (e) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y, active: true });
  };

  const tiltX = spot.active ? ((spot.y - 50) / 50) * -6 : 0;
  const tiltY = spot.active ? ((spot.x - 50) / 50) * 6 : 0;

  return (
    <div className="flex h-[320px] flex-col gap-3 sm:h-[360px] sm:flex-row">
      <div
        ref={wrapRef}
        onPointerMove={onMove}
        onPointerLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
        onClick={() => setLockedColor((prev) => !prev)}
        style={{
          transform: `perspective(900px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`
        }}
        className="relative flex-1 cursor-crosshair overflow-hidden rounded-2xl border border-[var(--ui-border)] bg-[#14151b] transition-transform duration-200 ease-out"
      >
        {/* Stylised monochrome blueprint layer */}
        <img
          src="/about-portrait.jpg"
          alt="Aarav Mehta — monochrome blueprint layer"
          className="h-full w-full object-cover object-top grayscale contrast-125 brightness-75 transition-transform duration-500"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px)",
            backgroundSize: "10px 10px"
          }}
        />

        {/* Crisp color spotlight reveal layer */}
        <img
          src="/about-portrait.jpg"
          alt="Aarav Mehta — Product Designer portrait"
          style={{
            clipPath: lockedColor
              ? "circle(125% at 50% 50%)"
              : `circle(${spot.active ? "115px" : "0px"} at ${spot.x}% ${spot.y}%)`,
            transition: spot.active && !lockedColor ? "none" : "clip-path 380ms cubic-bezier(0.22,1,0.36,1)"
          }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
        />

        {/* Spotlight lens ring */}
        {spot.active && !lockedColor && (
          <div
            aria-hidden="true"
            style={{
              left: `${spot.x}%`,
              top: `${spot.y}%`
            }}
            className="pointer-events-none absolute h-[230px] w-[230px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FF5A26]/70 shadow-[0_0_45px_rgba(255,90,38,0.28)]"
          />
        )}

        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="font-mono-code rounded-full bg-black/75 px-3 py-1 text-[11px] text-white backdrop-blur-md">
            {lockedColor ? "Full studio color locked" : "Hover to reveal · Click to lock"}
          </span>
          <span className="font-mono-code rounded-full bg-[#FF5A26] px-2.5 py-1 text-[10px] font-bold text-white">
            LENS FX
          </span>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)] p-4 sm:w-56">
        <div>
          <p className="font-mono-code text-[11px] uppercase tracking-widest text-[#FF5A26]">
            {DESIGNER_INFO.city}, IN
          </p>
          <h4 className="mt-1 text-lg font-bold tracking-tight text-[var(--ui-text)]">
            {DESIGNER_INFO.name}
          </h4>
          <p className="mt-1 text-xs leading-relaxed text-[var(--ui-muted)]">
            {DESIGNER_INFO.currentRole} at <strong className="text-[var(--ui-text)]">{DESIGNER_INFO.currentCompany}</strong> — bridging Figma architecture with real motion code.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setLockedColor((prev) => !prev)}
          className="mt-3 flex items-center justify-center gap-1.5 rounded-xl border border-[var(--ui-border)] bg-[var(--ui-bg)] px-3 py-2 text-xs font-semibold text-[var(--ui-text)] transition-colors hover:border-[#FF5A26]"
        >
          <Eye className="h-3.5 w-3.5 text-[#FF5A26]" />
          {lockedColor ? "Reset Spotlight" : "Reveal Full Photo"}
        </button>
      </div>
    </div>
  );
}

export default function KineticStudioPortfolio({
  isDark,
  onToggleTheme,
  onOpenProject,
  onOpenResume,
  onCopyText,
  onShowToast
}) {
  const rootRef = useRef(null);
  const cursorDotRef = useRef(null);
  const cursorRingRef = useRef(null);

  const [activeNav, setActiveNav] = useState("hero");
  const [selectedProjId, setSelectedProjId] = useState(PROJECTS[0].id);
  const [sliderMode, setSliderMode] = useState("diff"); // "diff" | "final"
  const [sandboxTab, setSandboxTab] = useState("ferro"); // "ferro" | "spring" | "portrait"
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [istTime, setIstTime] = useState("");
  const [copiedKey, setCopiedKey] = useState("");
  const [apertureTilt, setApertureTilt] = useState({ rx: 0, ry: 0 });

  const activeProject = useMemo(
    () => PROJECTS.find((p) => p.id === selectedProjId) || PROJECTS[0],
    [selectedProjId]
  );

  // Live IST Ahmedabad Clock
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
        setIstTime("LOCAL");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 15000);
    return () => window.clearInterval(timer);
  }, []);

  // Custom Dual-Ring Smooth Magnetic Cursor (Desktop fine pointer only)
  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    if (!mq.matches) return undefined;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let scale = 1;
    let animId = 0;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      const interactive = e.target?.closest?.("a, button, [role='slider'], [role='button']");
      scale = interactive ? 1.65 : 1;
    };

    window.addEventListener("pointermove", onMove, { passive: true });

    const loop = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (cursorRingRef.current) {
        cursorRingRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`;
      }
      animId = window.requestAnimationFrame(loop);
    };

    animId = window.requestAnimationFrame(loop);
    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  // GSAP Choreography & Scroll Spy
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".ks-hero-stagger", {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity"
      });

      gsap.from(".ks-reveal-card", {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "#about",
          start: "top 82%",
          once: true
        }
      });

      NAV_ITEMS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 48%",
          end: "bottom 48%",
          onEnter: () => setActiveNav(id),
          onEnterBack: () => setActiveNav(id)
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveNav(id);
    }
  };

  const handleCopy = (val, label) => {
    onCopyText(val, label);
    setCopiedKey(label);
    window.setTimeout(() => setCopiedKey(""), 1800);
  };

  const handleApertureMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setApertureTilt({
      rx: -(ny * 7),
      ry: nx * 7
    });
  };

  return (
    <div
      ref={rootRef}
      className="relative min-h-screen overflow-x-clip bg-[var(--ui-bg)] text-[var(--ui-text)] transition-colors duration-300"
    >
      {/* Subtle Dual-Ring Studio Cursor (Desktop fine-pointer only) */}
      <div
        ref={cursorRingRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 hidden h-8 w-8 rounded-full border border-[#FF5A26]/65 transition-[border-color] duration-200 md:block"
      />
      <div
        ref={cursorDotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 hidden h-2 w-2 rounded-full bg-[#FF5A26] md:block"
      />

      {/* Floating Glass Top Navigation Bar */}
      <header className="fixed top-4 left-0 right-0 z-40 px-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-bg)]/80 px-4 py-2.5 shadow-lg backdrop-blur-xl">
          <button
            type="button"
            onClick={() => scrollToSection("hero")}
            className="flex items-center gap-2.5 text-left"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FF5A26] text-xs font-extrabold text-white shadow-sm">
              AM
            </span>
            <span className="hidden text-sm font-bold tracking-tight sm:inline">
              {DESIGNER_INFO.name}
            </span>
            <span className="font-mono-code hidden items-center gap-1.5 rounded-full border border-[var(--ui-border)] bg-[var(--ui-tabbar)] px-2.5 py-0.5 text-[10px] text-[var(--ui-muted)] lg:inline-flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2CEAA3]" />
              {DESIGNER_INFO.city} · {istTime}
            </span>
          </button>

          <nav aria-label="Primary Sections" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  activeNav === item.id
                    ? "bg-[#FF5A26] text-white shadow-sm"
                    : "text-[var(--ui-muted)] hover:bg-[var(--ui-hover)] hover:text-[var(--ui-text)]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? "Switch to light studio mode" : "Switch to dark studio mode"}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--ui-border)] bg-[var(--ui-tabbar)] text-[var(--ui-text)] transition-colors hover:border-[#FF5A26]"
            >
              {isDark ? <Sun className="h-3.5 w-3.5 text-amber-300" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={onOpenResume}
              className="flex items-center gap-1.5 rounded-full border border-[var(--ui-border)] bg-[var(--ui-text)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ui-bg)] transition-transform hover:scale-[1.03] active:scale-95"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume</span>
            </button>
          </div>
        </div>
      </header>

      {/* 01 · Interactive Gravity Constellation Hero */}
      <section
        id="hero"
        className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-28 pb-0"
      >
        <ConstellationCanvas isDark={isDark} />

        {/* Soft architectural grid hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "56px 56px"
          }}
        />

        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-10 sm:px-6">
          <div className="ks-hero-stagger mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/90 px-3.5 py-1.5 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#FF5A26]" />
            <span className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ui-muted)]">
              Interactive Portfolio · Click Sky To Ripple
            </span>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h1 className="ks-hero-stagger text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-[4.4rem]">
                Designing{" "}
                <span className="font-display-bento italic font-normal text-[#FF5A26]">
                  kinetic
                </span>{" "}
                interfaces &{" "}
                <span className="font-display-bento italic font-normal text-[#2CEAA3]">
                  human
                </span>{" "}
                AI systems.
              </h1>

              <p className="ks-hero-stagger mt-6 max-w-2xl text-base leading-relaxed text-[var(--ui-muted)] sm:text-lg">
                I’m <strong className="text-[var(--ui-text)]">{DESIGNER_INFO.name}</strong> —{" "}
                {DESIGNER_INFO.currentRole} at{" "}
                <strong className="text-[var(--ui-text)]">{DESIGNER_INFO.currentCompany}</strong>.{" "}
                I pair systems clarity with playful, tactile motion and ship ideas directly in code.
              </p>

              <div className="ks-hero-stagger mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection("work")}
                  className="group flex items-center gap-2 rounded-full bg-[#FF5A26] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(255,90,38,0.65)] transition-all hover:-translate-y-0.5 hover:bg-[#e94e1c] active:translate-y-0"
                >
                  <span>Explore Selected Work</span>
                  <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection("sandbox")}
                  className="flex items-center gap-2 rounded-full border border-[var(--ui-border)] bg-[var(--ui-bg)]/80 px-5 py-3 text-sm font-semibold text-[var(--ui-text)] backdrop-blur-md transition-all hover:border-[#FF5A26]"
                >
                  <MousePointer className="h-4 w-4 text-[#2CEAA3]" />
                  <span>Motion Playground</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(DESIGNER_INFO.email, "Email")}
                  className="font-mono-code flex items-center gap-2 rounded-full border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/80 px-4 py-3 text-xs text-[var(--ui-muted)] backdrop-blur-md transition-colors hover:text-[var(--ui-text)]"
                >
                  {copiedKey === "Email" ? (
                    <Check className="h-3.5 w-3.5 text-[#2CEAA3]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{DESIGNER_INFO.email}</span>
                </button>
              </div>
            </div>

            {/* Floating Kinetic Spotlight Preview Stack */}
            <div className="ks-hero-stagger lg:col-span-4">
              <div className="relative rounded-3xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)]/85 p-4 shadow-2xl backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-[var(--ui-border)] pb-3">
                  <span className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ui-muted)]">
                    LIVE REEL · 01–04
                  </span>
                  <span className="font-mono-code rounded-full bg-[#2CEAA3]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#2CEAA3]">
                    60FPS LAB
                  </span>
                </div>

                <div className="mt-3 space-y-2.5">
                  {PROJECTS.slice(0, 3).map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => {
                        setSelectedProjId(proj.id);
                        scrollToSection("work");
                      }}
                      className="group flex w-full items-center gap-3 rounded-2xl border border-transparent bg-[var(--ui-bg)]/80 p-2 text-left transition-all hover:border-[#FF5A26]/60 hover:translate-x-1"
                    >
                      <img
                        src={proj.image}
                        alt={proj.name}
                        className="h-12 w-16 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold tracking-tight text-[var(--ui-text)]">
                            {proj.name}
                          </span>
                          <span className="font-mono-code text-[10px] text-[#FF5A26]">
                            {proj.impact}
                          </span>
                        </div>
                        <p className="truncate text-[11px] text-[var(--ui-muted)]">{proj.category}</p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[var(--ui-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF5A26]" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Continuous Smooth Infinite Marquee Ribbon */}
        <div className="relative z-10 overflow-hidden border-y border-[var(--ui-border)] bg-[var(--ui-tabbar)]/90 py-3 backdrop-blur-md">
          <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="font-mono-code flex items-center gap-6 text-xs font-semibold tracking-widest text-[var(--ui-muted)]"
              >
                <span>{item}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A26]" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 02 · Interactive Showcase Reel */}
      <section id="work" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-widest text-[#FF5A26]">
              01 · Selected Case Studies
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Crafted for{" "}
              <span className="font-display-bento italic font-normal text-[var(--ui-muted)]">
                velocity & clarity.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-1 rounded-full border border-[var(--ui-border)] bg-[var(--ui-tabbar)] p-1">
            <button
              type="button"
              onClick={() => setSliderMode("diff")}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                sliderMode === "diff"
                  ? "bg-[#FF5A26] text-white"
                  : "text-[var(--ui-muted)] hover:text-[var(--ui-text)]"
              }`}
            >
              <Sliders className="h-3.5 w-3.5" />
              Wireframe ↔ UI
            </button>
            <button
              type="button"
              onClick={() => setSliderMode("final")}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                sliderMode === "final"
                  ? "bg-[#FF5A26] text-white"
                  : "text-[var(--ui-muted)] hover:text-[var(--ui-text)]"
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              Final Shot
            </button>
          </div>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* Left Selector List */}
          <div className="space-y-3 lg:col-span-5">
            {PROJECTS.map((proj) => {
              const isSelected = proj.id === activeProject.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setSelectedProjId(proj.id)}
                  className={`group relative w-full overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 ${
                    isSelected
                      ? "border-[#FF5A26] bg-[var(--ui-tabbar)] shadow-lg"
                      : "border-[var(--ui-border)] bg-[var(--ui-bg)] hover:border-[var(--ui-muted)]"
                  }`}
                >
                  <div
                    className={`absolute top-0 bottom-0 left-0 w-1 bg-[#FF5A26] transition-transform duration-300 ${
                      isSelected ? "scale-y-100" : "scale-y-0 group-hover:scale-y-50"
                    }`}
                  />
                  <div className="flex items-center justify-between gap-2 pl-2">
                    <div className="flex items-center gap-3">
                      <span className="font-mono-code text-xs text-[var(--ui-muted)]">
                        {proj.num}
                      </span>
                      <span className="text-base font-bold tracking-tight">{proj.name}</span>
                    </div>
                    <span className="font-mono-code rounded-full border border-[var(--ui-border)] bg-[var(--ui-bg)] px-2.5 py-0.5 text-[11px] font-semibold text-[#2CEAA3]">
                      {proj.impact}
                    </span>
                  </div>
                  <p className="mt-2 pl-2 text-xs leading-relaxed text-[var(--ui-muted)]">
                    {proj.subtitle}
                  </p>
                  <div className="mt-3 flex items-center justify-between pl-2 text-[11px] text-[var(--ui-muted)]">
                    <span>
                      {proj.category} · {proj.platform}
                    </span>
                    <span>{proj.year}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 3D Mouse-Tilt Aperture Showcase */}
          <div className="lg:col-span-7">
            <div
              onPointerMove={handleApertureMove}
              onPointerLeave={() => setApertureTilt({ rx: 0, ry: 0 })}
              style={{
                transform: `perspective(1200px) rotateX(${apertureTilt.rx.toFixed(2)}deg) rotateY(${apertureTilt.ry.toFixed(2)}deg)`
              }}
              className="overflow-hidden rounded-3xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)] p-3 shadow-2xl transition-transform duration-200 ease-out sm:p-4"
            >
              {sliderMode === "diff" ? (
                <BeforeAfterSlider
                  project={activeProject}
                  heightClass="h-[280px] sm:h-[360px]"
                  fullColor={true}
                  hideHeader={true}
                />
              ) : (
                <div className="relative h-[280px] overflow-hidden rounded-2xl border border-[var(--ui-border)] sm:h-[360px]">
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
              )}

              <div className="mt-4 flex flex-col justify-between gap-4 rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-bg)] p-4 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold tracking-tight">{activeProject.title}</h3>
                    <span className="font-mono-code rounded-full bg-[#FF5A26]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#FF5A26]">
                      {activeProject.timeline}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ui-muted)]">
                    {activeProject.impactText}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenProject(activeProject)}
                  className="flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[var(--ui-text)] px-5 py-2.5 text-xs font-bold text-[var(--ui-bg)] transition-transform hover:scale-[1.03] active:scale-95"
                >
                  <span>Inspect Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 · Creative Motion Playground */}
      <section id="sandbox" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="rounded-3xl border border-[var(--ui-border)] bg-[var(--ui-bg)] p-5 shadow-xl sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--ui-border)] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-code text-xs uppercase tracking-widest text-[#2CEAA3]">
                02 · Interactive Playground
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Test the physics & hover lenses.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)] p-1.5">
              {[
                { id: "ferro", label: "Magnetic Field", icon: Compass },
                { id: "spring", label: "Spring Toybox", icon: Layers },
                { id: "portrait", label: "Spotlight Portrait", icon: Eye }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setSandboxTab(tab.id);
                      onShowToast(`Playground: ${tab.label}`);
                    }}
                    className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                      sandboxTab === tab.id
                        ? "bg-[#FF5A26] text-white shadow-sm"
                        : "text-[var(--ui-muted)] hover:text-[var(--ui-text)]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6">
            {sandboxTab === "ferro" && <FerrofluidField isDark={isDark} />}
            {sandboxTab === "spring" && <SpringTokenToybox />}
            {sandboxTab === "portrait" && <SpotlightPortraitCard />}
          </div>
        </div>
      </section>

      {/* 04 · About, Thinking Spine & Experience Ledger */}
      <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Bio + Thinking Process */}
          <div className="ks-reveal-card space-y-6 lg:col-span-6">
            <div>
              <p className="font-mono-code text-xs uppercase tracking-widest text-[#FF5A26]">
                03 · Craft & Philosophy
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
                {DESIGNER_INFO.moodQuote.replace("\n", " ")}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ui-muted)]">
                {DESIGNER_INFO.bio}
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)] p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--ui-muted)]">
                  Product Thinking Framework
                </span>
                <Cpu className="h-4 w-4 text-[#FF5A26]" />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {THINKING_STEPS.map((st, idx) => (
                  <button
                    key={st.num}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    className={`rounded-xl border p-2.5 text-left transition-all ${
                      activeStepIdx === idx
                        ? "border-[#FF5A26] bg-[var(--ui-bg)] shadow-sm"
                        : "border-[var(--ui-border)] bg-[var(--ui-bg)]/45 hover:bg-[var(--ui-bg)]"
                    }`}
                  >
                    <span className="font-mono-code block text-[10px] text-[#FF5A26]">
                      {st.num}
                    </span>
                    <span className="mt-0.5 block text-xs font-bold">{st.title}</span>
                  </button>
                ))}
              </div>

              <div className="mt-4 rounded-xl border border-[var(--ui-border)] bg-[var(--ui-bg)] p-4">
                <p className="text-xs leading-relaxed text-[var(--ui-text)]">
                  {THINKING_STEPS[activeStepIdx].summary}
                </p>
                <p className="font-mono-code mt-2 text-[11px] text-[#2CEAA3]">
                  Deliverable: {THINKING_STEPS[activeStepIdx].deliverable}
                </p>
              </div>
            </div>

            {/* Craft Metrics */}
            <div className="rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)] p-5">
              <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--ui-muted)]">
                Core Craft Stack
              </span>
              <div className="mt-4 space-y-3.5">
                {CRAFT_METRICS.map((m) => (
                  <div key={m.name}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold">{m.name}</span>
                      <span className="font-mono-code text-[11px] text-[var(--ui-muted)]">
                        {m.tag} · {m.val}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--ui-border)]">
                      <div
                        style={{ width: `${m.val}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-[#FF5A26] to-[#2CEAA3]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Career Spine + Recognition */}
          <div className="ks-reveal-card space-y-6 lg:col-span-6">
            <div className="rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)] p-5">
              <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--ui-muted)]">
                Experience Spine
              </span>
              <div className="mt-4 space-y-4">
                {EXPERIENCE_LEDGER.map((exp) => (
                  <div
                    key={exp.company}
                    className="relative rounded-xl border border-[var(--ui-border)] bg-[var(--ui-bg)] p-4 transition-colors hover:border-[#FF5A26]/60"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-bold">{exp.role}</span>
                      <span className="font-mono-code rounded-full bg-[var(--ui-tabbar)] px-2.5 py-0.5 text-[11px] text-[var(--ui-muted)]">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-semibold text-[#FF5A26]">{exp.company}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--ui-muted)]">
                      {exp.scope}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)] p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--ui-muted)]">
                  Recognition & Honors
                </span>
                <Award className="h-4 w-4 text-[#2CEAA3]" />
              </div>
              <div className="mt-4 divide-y divide-[var(--ui-border)]">
                {RECOGNITION_LIST.map((rec) => (
                  <div key={rec.title} className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0">
                    <div>
                      <p className="text-xs font-semibold leading-snug">{rec.title}</p>
                      <p className="mt-0.5 text-[11px] text-[var(--ui-muted)]">{rec.org}</p>
                    </div>
                    <span className="font-mono-code shrink-0 text-[11px] text-[#FF5A26]">
                      {rec.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 · Magnetic Contact Footer */}
      <footer id="contact" className="border-t border-[var(--ui-border)] bg-[var(--ui-tabbar)]/70">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono-code text-xs uppercase tracking-widest text-[#FF5A26]">
                04 · Get In Touch
              </p>
              <h2 className="mt-3 max-w-xl text-3xl font-extrabold tracking-tight sm:text-5xl">
                Let’s build something{" "}
                <span className="font-display-bento italic font-normal text-[#2CEAA3]">
                  memorable
                </span>{" "}
                together.
              </h2>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleCopy(DESIGNER_INFO.email, "Email")}
                  className="flex items-center gap-2 rounded-full bg-[#FF5A26] px-5 py-3 text-xs font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  {copiedKey === "Email" ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Mail className="h-4 w-4" />
                  )}
                  <span>{DESIGNER_INFO.email}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(DESIGNER_INFO.phone, "Phone")}
                  className="flex items-center gap-2 rounded-full border border-[var(--ui-border)] bg-[var(--ui-bg)] px-5 py-3 text-xs font-semibold text-[var(--ui-text)] transition-colors hover:border-[#FF5A26]"
                >
                  {copiedKey === "Phone" ? (
                    <Check className="h-4 w-4 text-[#2CEAA3]" />
                  ) : (
                    <Phone className="h-4 w-4 text-[#FF5A26]" />
                  )}
                  <span>{DESIGNER_INFO.phone}</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="flex items-center gap-2 rounded-full border border-[var(--ui-border)] bg-[var(--ui-bg)] px-5 py-3 text-xs font-semibold text-[var(--ui-text)] transition-colors hover:border-[#2CEAA3]"
                >
                  <Send className="h-3.5 w-3.5 text-[#2CEAA3]" />
                  <span>View Resume</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col items-start gap-3 lg:items-end">
              <button
                type="button"
                onClick={() => scrollToSection("hero")}
                className="flex items-center gap-2 rounded-full border border-[var(--ui-border)] bg-[var(--ui-bg)] px-4 py-2 text-xs font-semibold transition-transform hover:-translate-y-0.5"
              >
                <span>Back to Top</span>
                <ArrowUp className="h-3.5 w-3.5 text-[#FF5A26]" />
              </button>
              <p className="font-mono-code text-[11px] text-[var(--ui-muted)]">
                Crafted in {DESIGNER_INFO.city} · React + GSAP + Interactive Canvas
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
