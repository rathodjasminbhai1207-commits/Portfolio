import { useEffect, useRef, useState } from "react";

const CD_REEL_DURATION = 20;

const CD_REEL_CHAPTERS = [
  { t: 0, title: "JASMIN RATHOD", sub: "UI/UX DESIGNER · KOKO STUDIO", img: "/about-jasmin.jpg" },
  {
    t: 4,
    title: "MEANINGFUL JOURNEYS",
    sub: "BUSINESS GROWTH · DIGITAL INNOVATION",
    img: "/projects/aura.jpg"
  },
  {
    t: 8,
    title: "INTERFACE SYSTEMS",
    sub: "WIREFRAMING · FIGMA · PROTOTYPING",
    img: "/projects/finpay.jpg"
  },
  {
    t: 12,
    title: "VISUAL CRAFT",
    sub: "PHOTOSHOP · ILLUSTRATOR · FRAMER",
    img: "/projects/nomad.jpg"
  },
  { t: 16, title: "CAPTURED MOMENTS", sub: "EXPLORE · CREATE · INSPIRE", img: "/memories/mem-5.jpg" }
];

const FIGMA_VAULT_ITEMS = [
  {
    id: "vault-01",
    code: "FIG-01",
    title: "Onboarding Flow · Mobile Fintech",
    tool: "Figma · Prototyping",
    stageBefore: "Low-Fi Wireframe (6 screens · Drop-off 38%)",
    stageAfter: "Biometric Quick-Start Flow (3 steps · +42% activation)",
    notes: [
      "Cut form fields from 11 to 4 with progressive disclosure",
      "Unified 8px spatial grid and WCAG AA contrast tokens",
      "Interactive Smart Animate micro-transitions tested on 5 users"
    ]
  },
  {
    id: "vault-02",
    code: "FIG-02",
    title: "Design System · KOKO STUDIO Kit",
    tool: "Figma · Auto-Layout · Variables",
    stageBefore: "Ad-hoc components across 4 client files",
    stageAfter: "140+ tokenized UI primitives (Light / Dark modes)",
    notes: [
      "Semantic spacing, elevation, and typographic scales",
      "Reusable button, input, modal, and navigation variants",
      "Cut handoff QA mismatches between Figma & React by 60%"
    ]
  },
  {
    id: "vault-03",
    code: "FIG-03",
    title: "Brand & Editorial Web · Studio Showcase",
    tool: "Framer · Photoshop · Illustrator",
    stageBefore: "Static portfolio PDF deck",
    stageAfter: "Interactive kinetic showcase with responsive breakpoints",
    notes: [
      "Custom vector iconography and monochrome photo grading",
      "Sub-second page transitions with tactile hover feedback",
      "Clear recruiter funnel with 1-click resume & project deep-dives"
    ]
  }
];

export const CD_TRACKS = [
  {
    id: 0,
    title: "01. Late Night Figma (Ambient Synth)",
    bpm: "84 BPM",
    notes: [220, 261.63, 329.63, 392, 440, 392, 329.63, 293.66]
  },
  {
    id: 1,
    title: "02. KOKO Studio Lo-Fi Drift",
    bpm: "76 BPM",
    notes: [196, 246.94, 293.66, 369.99, 329.63, 293.66, 246.94, 220]
  },
  {
    id: 2,
    title: "03. CRT Phosphor Waves",
    bpm: "92 BPM",
    notes: [261.63, 329.63, 392, 493.88, 523.25, 493.88, 392, 329.63]
  }
];

function ShowreelCanvasPlayer({ onEject }) {
  const canvasRef = useRef(null);
  const imagesRef = useRef({});
  const [playing, setPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const elapsedRef = useRef(0);

  useEffect(() => {
    CD_REEL_CHAPTERS.forEach((ch) => {
      if (!imagesRef.current[ch.img]) {
        const img = new Image();
        img.src = ch.img;
        imagesRef.current[ch.img] = img;
      }
    });
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const drawFrame = (now) => {
      const dt = (now - lastTs) / 1000;
      lastTs = now;
      if (playing) {
        elapsedRef.current = (elapsedRef.current + dt) % CD_REEL_DURATION;
        setElapsed(elapsedRef.current);
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        const w = canvas.width;
        const h = canvas.height;
        const sec = elapsedRef.current;
        const sceneIdx = Math.min(CD_REEL_CHAPTERS.length - 1, Math.floor(sec / 4));
        const localT = (sec % 4) / 4;
        const ch = CD_REEL_CHAPTERS[sceneIdx];

        ctx.fillStyle = "#070709";
        ctx.fillRect(0, 0, w, h);

        const img = imagesRef.current[ch.img];
        if (img && img.complete && img.naturalWidth > 0) {
          ctx.save();
          ctx.filter = "grayscale(100%) contrast(120%) brightness(58%)";
          const scale = 1.04 + localT * 0.08;
          const dw = w * scale;
          const dh = (img.naturalHeight / img.naturalWidth) * dw;
          const dx = (w - dw) / 2;
          const dy = Math.min(0, (h - dh) * 0.35);
          ctx.drawImage(img, dx, dy, dw, dh);
          ctx.restore();
        }

        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, "rgba(7,7,9,0.55)");
        grad.addColorStop(0.5, "rgba(7,7,9,0.28)");
        grad.addColorStop(1, "rgba(7,7,9,0.92)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = "rgba(0,0,0,0.22)";
        for (let y = 0; y < h; y += 4) {
          ctx.fillRect(0, y, w, 1);
        }

        ctx.strokeStyle = "rgba(244,244,245,0.28)";
        ctx.lineWidth = 1;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        const sweepX = 20 + (w - 40) * localT;
        ctx.beginPath();
        ctx.moveTo(sweepX, 20);
        ctx.lineTo(sweepX, 30);
        ctx.stroke();

        ctx.fillStyle = "#f4f4f5";
        ctx.font = 'bold 12px "Chivo Mono", monospace';
        ctx.fillText("CD://JAZZ-OS/SHOWREEL.AVI", 32, 42);
        ctx.fillText(`REC ● 00:${String(Math.floor(sec)).padStart(2, "0")}`, w - 122, 42);

        const slideOffset = Math.max(0, 1 - localT * 6) * 18;
        ctx.fillStyle = "#ffffff";
        ctx.font = 'bold 40px "Jersey 10", sans-serif';
        ctx.fillText(ch.title, 34, h - 66 + slideOffset);

        ctx.fillStyle = "rgba(244,244,245,0.82)";
        ctx.font = '600 13px "Chivo Mono", monospace';
        ctx.fillText(ch.sub, 34, h - 42 + slideOffset);

        for (let i = 0; i < 8; i += 1) {
          const barH = playing ? 6 + Math.abs(Math.sin(sec * 7 + i * 0.9)) * 18 : 4;
          ctx.fillStyle = "rgba(244,244,245,0.75)";
          ctx.fillRect(w - 94 + i * 8, h - 38 - barH, 5, barH);
        }
      }

      rafId = window.requestAnimationFrame(drawFrame);
    };

    rafId = window.requestAnimationFrame(drawFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, [playing]);

  const seekTo = (sec) => {
    elapsedRef.current = Math.max(0, Math.min(CD_REEL_DURATION - 0.05, sec));
    setElapsed(elapsedRef.current);
  };

  return (
    <div className="space-y-3">
      <div className="relative overflow-hidden rounded-none border-2 border-[#f4f4f5] bg-[#070709]">
        <canvas ref={canvasRef} width={640} height={360} className="block aspect-video w-full" />
      </div>

      <div className="space-y-2">
        <div
          role="slider"
          aria-label="Video progress"
          aria-valuemin={0}
          aria-valuemax={CD_REEL_DURATION}
          aria-valuenow={Math.floor(elapsed)}
          tabIndex={0}
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            seekTo(ratio * CD_REEL_DURATION);
          }}
          className="relative h-3 w-full cursor-pointer border border-[#f4f4f5]/60 bg-[#070709]"
        >
          <div
            style={{ width: `${(elapsed / CD_REEL_DURATION) * 100}%` }}
            className="h-full bg-[#f4f4f5]"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="cursor-none border border-[#f4f4f5] bg-[#f4f4f5] px-3 py-1 font-bold text-[#070709] hover:opacity-90"
            >
              {playing ? "Pause" : "Play"}
            </button>
            <button
              type="button"
              onClick={() => {
                seekTo(0);
                setPlaying(true);
              }}
              className="cursor-none border border-[#f4f4f5]/60 px-2.5 py-1 text-[#f4f4f5] hover:bg-[#f4f4f5] hover:text-[#070709]"
            >
              Restart
            </button>
            {onEject && (
              <button
                type="button"
                onClick={onEject}
                className="cursor-none border border-[#f4f4f5]/60 px-2.5 py-1 text-[#f4f4f5] hover:bg-[#f4f4f5] hover:text-[#070709]"
              >
                Eject CD ⏏
              </button>
            )}
          </div>
          <span className="font-bold tabular-nums text-[#f4f4f5]">
            00:{String(Math.floor(elapsed)).padStart(2, "0")} / 00:{CD_REEL_DURATION}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 border-t border-[#f4f4f5]/20 pt-2.5">
        {CD_REEL_CHAPTERS.map((ch, idx) => {
          const active = Math.floor(elapsed / 4) === idx;
          return (
            <button
              key={ch.title}
              type="button"
              onClick={() => {
                seekTo(ch.t);
                setPlaying(true);
              }}
              className={`cursor-none border px-2 py-1 text-[10px] font-bold uppercase ${
                active
                  ? "border-[#f4f4f5] bg-[#f4f4f5] text-[#070709]"
                  : "border-[#f4f4f5]/35 text-[#f4f4f5]/80 hover:border-[#f4f4f5]"
              }`}
            >
              0{idx + 1}. {ch.title}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function CdAutoRunLauncher({
  onEject,
  onOpenPortfolioPage,
  experienceRows,
  tools,
  musicPlaying,
  setMusicPlaying,
  trackIdx,
  setTrackIdx,
  onPlayClick
}) {
  const [activeTab, setActiveTab] = useState("autorun");
  const [vaultIdx, setVaultIdx] = useState(0);
  const [showAfterDesign, setShowAfterDesign] = useState(true);
  const [cvCopied, setCvCopied] = useState(false);

  const tabs = [
    { id: "autorun", label: "AUTORUN.EXE" },
    { id: "showreel", label: "SHOWREEL.AVI" },
    { id: "resume", label: "RESUME.PDF" },
    { id: "vault", label: "FIGMA_ARCHIVE" },
    { id: "soundtrack", label: "SOUNDTRACK.MOD" }
  ];

  const selectTab = (id) => {
    onPlayClick?.();
    setActiveTab(id);
  };

  const activeVault = FIGMA_VAULT_ITEMS[vaultIdx];

  return (
    <div className="space-y-4">
      {/* Top CD-ROM Drive Volume Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border border-[#f4f4f5]/35 bg-[#f4f4f5]/[0.04] px-3 py-2 text-[11px]">
        <div className="flex items-center gap-2.5">
          <svg
            viewBox="0 0 16 16"
            width="16"
            height="16"
            shapeRendering="crispEdges"
            className="animate-[spin_6s_linear_infinite] text-[#f4f4f5]"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M5 1h6v1H5zM3 2h2v1H3zm8 0h2v1h-2zM2 3h1v2H2zm11 0h1v2h-1zM1 5h1v6H1zm13 0h1v6h-1zM2 11h1v2H2zm11 0h1v2h-1zM3 13h2v1H3zm8 0h2v1h-2zM5 14h6v1H5zM7 6h2v1H7zm-1 1h1v2H6zm3 0h1v2H9zM7 9h2v1H7z"
            />
          </svg>
          <div>
            <span className="font-bold tracking-wider text-[#ffffff]">
              D:\JAZZ_PORTFOLIO_2026
            </span>
            <span className="ml-2 text-[10px] text-[#f4f4f5]/60">
              CD-ROM · 650 MB · MOUNTED
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {musicPlaying && (
            <button
              type="button"
              onClick={() => selectTab("soundtrack")}
              className="cursor-none border border-[#f4f4f5]/45 bg-[#f4f4f5]/10 px-2 py-0.5 text-[10px] font-bold text-[#f4f4f5]"
            >
              ♪ TRK 0{trackIdx + 1} ON
            </button>
          )}
          {onEject && (
            <button
              type="button"
              onClick={onEject}
              className="cursor-none border border-[#f4f4f5]/65 px-2.5 py-0.5 text-[10px] font-bold text-[#f4f4f5] hover:bg-[#f4f4f5] hover:text-[#070709]"
            >
              Eject CD ⏏
            </button>
          )}
        </div>
      </div>

      {/* AutoRun Sub-Program Tabs */}
      <div className="flex flex-wrap gap-1 border-b border-[#f4f4f5]/25 pb-2.5">
        {tabs.map((tab) => {
          const isCurrent = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => selectTab(tab.id)}
              className={`cursor-none border px-2.5 py-1 text-[10px] font-bold tracking-wide transition-colors ${
                isCurrent
                  ? "border-[#f4f4f5] bg-[#f4f4f5] text-[#070709]"
                  : "border-[#f4f4f5]/35 bg-[#070709] text-[#f4f4f5]/80 hover:border-[#f4f4f5] hover:text-[#ffffff]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 0: 90s AUTORUN.EXE WELCOME MENU */}
      {activeTab === "autorun" && (
        <div className="grid gap-4 md:grid-cols-12">
          {/* Left Disc Identity Card */}
          <div className="flex flex-col justify-between border border-[#f4f4f5]/35 bg-[#f4f4f5]/[0.03] p-4 md:col-span-5">
            <div className="space-y-3">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#f4f4f5]/60">
                CD-ROM LAUNCHER v2.0
              </p>
              <h2 className="crt-hero-glow font-jersey text-4xl leading-[0.95] text-[#f4f4f5]">
                JAZZ-OS
                <span className="block text-[#ffffff]">DISC SUITE</span>
              </h2>
              <p className="text-xs leading-relaxed text-[#f4f4f5]/85">
                Welcome to <strong className="text-[#ffffff]">Jasmin Rathod&apos;s</strong> interactive
                CD-ROM edition. Launch the motion reel, inspect Figma breakdowns, view printable
                resume, or stream synth beats while browsing.
              </p>
            </div>

            <div className="mt-4 space-y-2 border-t border-[#f4f4f5]/20 pt-3 text-[11px]">
              <div className="flex items-center justify-between text-[#f4f4f5]/75">
                <span>Role</span>
                <span className="font-bold text-[#ffffff]">UI/UX Designer</span>
              </div>
              <div className="flex items-center justify-between text-[#f4f4f5]/75">
                <span>Studio</span>
                <span className="font-bold text-[#ffffff]">KOKO STUDIO (1+ Yr)</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onPlayClick?.();
                  setMusicPlaying((m) => !m);
                }}
                className={`mt-1 w-full cursor-none border py-1.5 text-[10px] font-bold uppercase transition-colors ${
                  musicPlaying
                    ? "border-[#f4f4f5] bg-[#f4f4f5] text-[#070709]"
                    : "border-[#f4f4f5]/50 text-[#f4f4f5] hover:bg-[#f4f4f5]/10"
                }`}
              >
                {musicPlaying ? "♪ Pause Background Music" : "♪ Play Background Music"}
              </button>
            </div>
          </div>

          {/* Right 4 AutoRun Launcher Items */}
          <div className="grid gap-2.5 sm:grid-cols-2 md:col-span-7">
            {[
              {
                id: "showreel",
                exe: "SHOWREEL.AVI",
                title: "Motion Showreel",
                desc: "20s monochrome visual reel highlighting KOKO STUDIO, UI work & craft."
              },
              {
                id: "resume",
                exe: "RESUME_JASMIN.PDF",
                title: "Printable CV",
                desc: "Structured 1-page resume with experience, tools & 1-click print/copy."
              },
              {
                id: "vault",
                exe: "FIGMA_ARCHIVE",
                title: "UI Process Vault",
                desc: "Interactive Wireframe vs Final UI breakdowns across core product systems."
              },
              {
                id: "soundtrack",
                exe: "SOUNDTRACK.MOD",
                title: "CD Synth Jukebox",
                desc: "Play 3 built-in retro ambient tracks in the background across JAZZ-OS."
              }
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectTab(item.id)}
                className="group flex cursor-none flex-col justify-between border border-[#f4f4f5]/40 bg-[#070709] p-3.5 text-left transition-all hover:border-[#ffffff] hover:bg-[#f4f4f5] hover:text-[#070709]"
              >
                <div>
                  <span className="inline-block border border-current px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider opacity-75">
                    {item.exe}
                  </span>
                  <h3 className="mt-2 text-sm font-bold">{item.title}</h3>
                  <p className="mt-1 text-[11px] leading-snug opacity-80">{item.desc}</p>
                </div>
                <span className="mt-3 text-[10px] font-bold uppercase tracking-wider">
                  Launch Program →
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* TAB 1: SHOWREEL.AVI */}
      {activeTab === "showreel" && <ShowreelCanvasPlayer onEject={onEject} />}

      {/* TAB 2: RESUME_JASMIN.PDF */}
      {activeTab === "resume" && (
        <div className="space-y-4 border border-[#f4f4f5]/35 bg-[#f4f4f5]/[0.02] p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#f4f4f5]/25 pb-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#f4f4f5]/60">
                CD://RESUME_JASMIN_RATHOD.PDF
              </p>
              <h3 className="crt-hero-glow mt-0.5 font-jersey text-3xl text-[#ffffff]">
                Jasmin Rathod — UI/UX Designer
              </h3>
              <p className="text-xs text-[#f4f4f5]/80">
                1+ Year Experience at KOKO STUDIO · Human-Centered Product &amp; Web Interfaces
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  onPlayClick?.();
                  navigator.clipboard?.writeText(
                    "Jasmin Rathod — UI/UX Designer (1+ Yr @ KOKO STUDIO) | UI Design, UX Design, Wireframing, Prototyping | Figma, Adobe XD, Framer, Photoshop, Illustrator"
                  );
                  setCvCopied(true);
                  window.setTimeout(() => setCvCopied(false), 1800);
                }}
                className="cursor-none border border-[#f4f4f5]/65 px-2.5 py-1 text-[10px] font-bold text-[#f4f4f5] hover:bg-[#f4f4f5] hover:text-[#070709]"
              >
                {cvCopied ? "Copied Summary ✓" : "Copy Resume Info"}
              </button>
              {onOpenPortfolioPage && (
                <button
                  type="button"
                  onClick={() => {
                    onPlayClick?.();
                    onOpenPortfolioPage("contact");
                  }}
                  className="cursor-none bg-[#f4f4f5] px-2.5 py-1 text-[10px] font-bold text-[#070709] hover:opacity-90"
                >
                  Hire / Contact →
                </button>
              )}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2.5">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#f4f4f5]/65">
                Experience &amp; Focus
              </p>
              {experienceRows.map((row) => (
                <div key={row.id} className="border-l-2 border-[#f4f4f5]/45 pl-3">
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="font-bold text-[#ffffff]">{row.title}</span>
                    <span className="text-[10px] text-[#f4f4f5]/65">{row.period}</span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#f4f4f5]/80">{row.subtitle}</p>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#f4f4f5]/65">
                Design Toolkit
              </p>
              <div className="flex flex-wrap gap-1.5">
                {tools.map((t) => (
                  <span
                    key={t.id}
                    className="border border-[#f4f4f5]/40 bg-[#070709] px-2.5 py-1 text-[11px] font-bold text-[#f4f4f5]"
                  >
                    {t.name}
                  </span>
                ))}
              </div>
              <div className="border border-[#f4f4f5]/25 bg-[#070709] p-3 text-[11px] leading-relaxed text-[#f4f4f5]/85">
                <strong className="text-[#ffffff]">Design Philosophy:</strong> Designing meaningful
                digital journeys leading toward business growth, better solutions, digital innovation
                &amp; user satisfaction.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: FIGMA_ARCHIVE (Before Wireframe vs Final Polish Vault) */}
      {activeTab === "vault" && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {FIGMA_VAULT_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onPlayClick?.();
                  setVaultIdx(idx);
                }}
                className={`cursor-none border px-2.5 py-1 text-[10px] font-bold ${
                  vaultIdx === idx
                    ? "border-[#f4f4f5] bg-[#f4f4f5] text-[#070709]"
                    : "border-[#f4f4f5]/40 text-[#f4f4f5]/80 hover:border-[#f4f4f5]"
                }`}
              >
                {item.code} · {item.title.split(" · ")[0]}
              </button>
            ))}
          </div>

          <div className="border border-[#f4f4f5]/35 bg-[#f4f4f5]/[0.03] p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#f4f4f5]/20 pb-2">
              <div>
                <h3 className="text-sm font-bold text-[#ffffff]">{activeVault.title}</h3>
                <p className="text-[10px] text-[#f4f4f5]/65">{activeVault.tool}</p>
              </div>
              <div className="flex border border-[#f4f4f5]/45 text-[10px] font-bold">
                <button
                  type="button"
                  onClick={() => {
                    onPlayClick?.();
                    setShowAfterDesign(false);
                  }}
                  className={`cursor-none px-2.5 py-1 ${
                    !showAfterDesign ? "bg-[#f4f4f5] text-[#070709]" : "text-[#f4f4f5]"
                  }`}
                >
                  Wireframe
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onPlayClick?.();
                    setShowAfterDesign(true);
                  }}
                  className={`cursor-none px-2.5 py-1 ${
                    showAfterDesign ? "bg-[#f4f4f5] text-[#070709]" : "text-[#f4f4f5]"
                  }`}
                >
                  Final UI
                </button>
              </div>
            </div>

            <div className="mt-3 border border-[#f4f4f5]/25 bg-[#070709] p-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#f4f4f5]/60">
                {showAfterDesign ? "FINAL SHIPPED ARCHITECTURE" : "EARLY WIREFRAME STATE"}
              </p>
              <p className="mt-1 text-xs font-bold text-[#ffffff]">
                {showAfterDesign ? activeVault.stageAfter : activeVault.stageBefore}
              </p>
            </div>

            <ul className="mt-3 space-y-1.5 text-[11px] text-[#f4f4f5]/85">
              {activeVault.notes.map((n) => (
                <li key={n}>• {n}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* TAB 4: SOUNDTRACK.MOD (Built-in Web Audio Retro Jukebox) */}
      {activeTab === "soundtrack" && (
        <div className="space-y-4 border border-[#f4f4f5]/35 bg-[#f4f4f5]/[0.03] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f4f4f5]/20 pb-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#f4f4f5]/60">
                CD://AUDIO/SOUNDTRACK.MOD
              </p>
              <h3 className="crt-hero-glow font-jersey text-3xl text-[#ffffff]">
                {CD_TRACKS[trackIdx].title}
              </h3>
            </div>
            <span className="border border-[#f4f4f5]/45 px-2 py-0.5 text-[10px] font-bold text-[#f4f4f5]">
              {CD_TRACKS[trackIdx].bpm} · SYNTH ENGINE
            </span>
          </div>

          {/* Animated Pixel Visualizer */}
          <div className="flex h-20 items-end justify-between gap-1.5 border border-[#f4f4f5]/30 bg-[#070709] px-4 py-3">
            {Array.from({ length: 18 }, (_, i) => (
              <span
                key={i}
                style={{
                  height: musicPlaying
                    ? `${24 + ((Math.sin(i * 1.4 + trackIdx) * 0.5 + 0.5) * 68)}%`
                    : "14%",
                  animationDelay: `${i * 75}ms`
                }}
                className={`w-full bg-[#f4f4f5] transition-all duration-300 ${
                  musicPlaying ? "animate-pulse" : "opacity-35"
                }`}
              />
            ))}
          </div>

          <div className="space-y-1.5">
            {CD_TRACKS.map((trk) => {
              const selected = trk.id === trackIdx;
              return (
                <button
                  key={trk.id}
                  type="button"
                  onClick={() => {
                    onPlayClick?.();
                    setTrackIdx(trk.id);
                    setMusicPlaying(true);
                  }}
                  className={`flex w-full cursor-none items-center justify-between border px-3 py-2 text-left text-xs ${
                    selected
                      ? "border-[#f4f4f5] bg-[#f4f4f5] font-bold text-[#070709]"
                      : "border-[#f4f4f5]/30 text-[#f4f4f5] hover:border-[#f4f4f5]"
                  }`}
                >
                  <span>{trk.title}</span>
                  <span className="text-[10px] uppercase">
                    {selected && musicPlaying ? "▶ PLAYING" : trk.bpm}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
            <button
              type="button"
              onClick={() => {
                onPlayClick?.();
                setMusicPlaying((m) => !m);
              }}
              className="cursor-none border border-[#f4f4f5] bg-[#f4f4f5] px-4 py-1.5 font-bold text-[#070709]"
            >
              {musicPlaying ? "Pause Soundtrack" : "Play Soundtrack ▶"}
            </button>
            <span className="text-[10px] text-[#f4f4f5]/65">
              Keeps playing while browsing other JAZZ-OS windows
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
