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

export function playArcadeTone(freqStart, freqEnd, dur = 0.08, type = "square", gainPeak = 0.045) {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!window.__jazzArcadeCtx || window.__jazzArcadeCtx.state === "closed") {
      window.__jazzArcadeCtx = new Ctx();
    }
    const ctx = window.__jazzArcadeCtx;
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t + dur);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(gainPeak, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  } catch {
    // ignore audio block
  }
}

const OBSTACLE_LABELS = ["404 BUG", "COMIC SANS", "LATE EDIT", "PIXEL GAP"];

export function DeadlineRunnerGame() {
  const canvasRef = useRef(null);
  const [phase, setPhase] = useState("ready"); // ready | playing | gameover
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    try {
      return Number(window.localStorage.getItem("jazz_cd_hi") || 0);
    } catch {
      return 0;
    }
  });

  const gameRef = useRef({
    phase: "ready",
    playerY: 0,
    vy: 0,
    grounded: true,
    speed: 310,
    dist: 0,
    bonus: 0,
    hi: 0,
    obstacles: [],
    pickups: [],
    particles: [],
    spawnTimer: 0.9,
    pickupTimer: 1.5,
    runFrame: 0
  });

  useEffect(() => {
    gameRef.current.hi = highScore;
  }, [highScore]);

  const startOrJump = () => {
    const g = gameRef.current;
    if (g.phase === "ready" || g.phase === "gameover") {
      g.phase = "playing";
      g.playerY = 0;
      g.vy = 0;
      g.grounded = true;
      g.speed = 310;
      g.dist = 0;
      g.bonus = 0;
      g.obstacles = [];
      g.pickups = [];
      g.particles = [];
      g.spawnTimer = 0.85;
      g.pickupTimer = 1.25;
      setScore(0);
      setPhase("playing");
      playArcadeTone(440, 660, 0.09, "square", 0.04);
      return;
    }
    if (g.grounded) {
      g.vy = -515;
      g.grounded = false;
      playArcadeTone(320, 640, 0.09, "square", 0.04);
      for (let i = 0; i < 5; i++) {
        g.particles.push({
          x: 78 + Math.random() * 10,
          y: 214,
          vx: -40 - Math.random() * 60,
          vy: -20 - Math.random() * 50,
          life: 0.32
        });
      }
    }
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
        e.preventDefault();
        startOrJump();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const groundY = 216;
    const playerX = 74;
    const playerW = 22;
    const playerH = 28;

    const frame = (now) => {
      const dt = Math.min(0.04, (now - lastTs) / 1000);
      lastTs = now;
      const g = gameRef.current;

      if (g.phase === "playing") {
        g.dist += dt * 16;
        g.speed = Math.min(620, 310 + g.dist * 0.45);
        g.runFrame += dt * 13;

        // Player jump physics
        if (!g.grounded) {
          g.vy += 1550 * dt;
          g.playerY += g.vy * dt;
          if (g.playerY >= 0) {
            g.playerY = 0;
            g.vy = 0;
            g.grounded = true;
          }
        }

        // Spawn obstacles
        g.spawnTimer -= dt;
        if (g.spawnTimer <= 0) {
          const fly = g.dist > 110 && Math.random() < 0.24;
          const label = OBSTACLE_LABELS[Math.floor(Math.random() * OBSTACLE_LABELS.length)];
          const w = fly ? 30 : 22 + Math.floor(Math.random() * 14);
          const h = fly ? 18 : 26 + Math.floor(Math.random() * 14);
          const y = fly ? groundY - 56 : groundY - h;
          g.obstacles.push({ x: 660, y, w, h, label, fly });
          const minGap = Math.max(0.68, 1.35 - g.dist * 0.0014);
          g.spawnTimer = minGap + Math.random() * 0.72;
        }

        // Spawn designer collectibles (+25 pts)
        g.pickupTimer -= dt;
        if (g.pickupTimer <= 0) {
          g.pickups.push({
            x: 665,
            y: groundY - (38 + Math.random() * 44),
            taken: false
          });
          g.pickupTimer = 1.9 + Math.random() * 1.4;
        }

        // Move & collide obstacles
        const px0 = playerX + 4;
        const px1 = playerX + playerW - 4;
        const py0 = groundY - playerH + g.playerY + 4;
        const py1 = groundY + g.playerY - 2;

        for (let i = g.obstacles.length - 1; i >= 0; i--) {
          const ob = g.obstacles[i];
          ob.x -= g.speed * dt;
          if (ob.x + ob.w < -20) {
            g.obstacles.splice(i, 1);
            continue;
          }
          if (px1 > ob.x + 2 && px0 < ob.x + ob.w - 2 && py1 > ob.y + 2 && py0 < ob.y + ob.h - 2) {
            g.phase = "gameover";
            setPhase("gameover");
            const finalScore = Math.floor(g.dist) + g.bonus;
            setScore(finalScore);
            if (finalScore > g.hi) {
              g.hi = finalScore;
              setHighScore(finalScore);
              try {
                window.localStorage.setItem("jazz_cd_hi", String(finalScore));
              } catch {
                // ignore storage error
              }
            }
            playArcadeTone(210, 75, 0.24, "sawtooth", 0.055);
            break;
          }
        }

        // Move & collect Figma tokens
        for (let i = g.pickups.length - 1; i >= 0; i--) {
          const pk = g.pickups[i];
          pk.x -= g.speed * dt;
          if (pk.x < -20 || pk.taken) {
            g.pickups.splice(i, 1);
            continue;
          }
          if (px1 > pk.x - 8 && px0 < pk.x + 12 && py1 > pk.y - 8 && py0 < pk.y + 12) {
            pk.taken = true;
            g.bonus += 25;
            playArcadeTone(660, 990, 0.09, "triangle", 0.05);
            for (let p = 0; p < 8; p++) {
              g.particles.push({
                x: pk.x,
                y: pk.y,
                vx: (Math.random() - 0.5) * 140,
                vy: (Math.random() - 0.5) * 140,
                life: 0.35
              });
            }
          }
        }

        // Update particles & UI score
        for (let i = g.particles.length - 1; i >= 0; i--) {
          const pt = g.particles[i];
          pt.x += pt.vx * dt;
          pt.y += pt.vy * dt;
          pt.life -= dt;
          if (pt.life <= 0) g.particles.splice(i, 1);
        }

        const total = Math.floor(g.dist) + g.bonus;
        setScore(total);
      }

      // Draw CRT monochrome arcade scene
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        const w = canvas.width;
        const h = canvas.height;
        ctx.fillStyle = "#070709";
        ctx.fillRect(0, 0, w, h);

        // Moving subtle horizon stars / pixel ticks
        ctx.fillStyle = "rgba(244,244,245,0.22)";
        for (let i = 0; i < 16; i++) {
          const sx = ((i * 97 - g.dist * 6) % w + w) % w;
          const sy = 36 + ((i * 31) % 110);
          ctx.fillRect(sx, sy, 2, 2);
        }

        // Ground baseline + scrolling dashes
        ctx.fillStyle = "#f4f4f5";
        ctx.fillRect(0, groundY, w, 2);
        for (let i = 0; i < 24; i++) {
          const gx = ((i * 38 - g.dist * 19) % (w + 40) + w + 40) % (w + 40) - 20;
          ctx.fillStyle = "rgba(244,244,245,0.45)";
          ctx.fillRect(gx, groundY + 8, 12, 2);
        }

        // Collectibles (Figma Diamond Icon)
        g.pickups.forEach((pk) => {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(pk.x - 5, pk.y - 5, 10, 10);
          ctx.fillStyle = "#070709";
          ctx.fillRect(pk.x - 2, pk.y - 2, 4, 4);
          ctx.fillStyle = "rgba(244,244,245,0.8)";
          ctx.font = 'bold 9px "Chivo Mono", monospace';
          ctx.fillText("+25", pk.x - 8, pk.y - 10);
        });

        // Obstacles
        g.obstacles.forEach((ob) => {
          ctx.fillStyle = "#f4f4f5";
          ctx.fillRect(ob.x, ob.y, ob.w, ob.h);
          ctx.fillStyle = "#070709";
          ctx.fillRect(ob.x + 3, ob.y + 3, Math.max(2, ob.w - 6), Math.max(2, ob.h - 6));
          ctx.fillStyle = "#f4f4f5";
          ctx.font = 'bold 8px "Chivo Mono", monospace';
          ctx.fillText(ob.fly ? "SCOPE!" : ob.label, ob.x - 4, ob.y - 5);
        });

        // Pixel Designer Sprite
        const pyTop = groundY - playerH + g.playerY;
        ctx.fillStyle = "#f4f4f5";
        // Head + visor
        ctx.fillRect(playerX + 4, pyTop, 14, 10);
        ctx.fillStyle = "#070709";
        ctx.fillRect(playerX + 12, pyTop + 3, 4, 3);
        // Body
        ctx.fillStyle = "#f4f4f5";
        ctx.fillRect(playerX + 2, pyTop + 11, 16, 10);
        // Animated legs
        const legStep = !g.grounded ? 1 : Math.floor(g.runFrame) % 2;
        if (legStep === 0) {
          ctx.fillRect(playerX + 3, pyTop + 21, 5, 7);
          ctx.fillRect(playerX + 12, pyTop + 21, 5, 4);
        } else {
          ctx.fillRect(playerX + 3, pyTop + 21, 5, 4);
          ctx.fillRect(playerX + 12, pyTop + 21, 5, 7);
        }

        // Particles
        ctx.fillStyle = "#ffffff";
        g.particles.forEach((pt) => {
          ctx.fillRect(pt.x, pt.y, 3, 3);
        });

        // Top Arcade Score HUD inside Canvas
        ctx.fillStyle = "rgba(244,244,245,0.75)";
        ctx.font = 'bold 11px "Chivo Mono", monospace';
        ctx.fillText("DEADLINE_RUNNER.EXE", 16, 22);
        const curStr = String(Math.floor(g.dist) + g.bonus).padStart(5, "0");
        const hiStr = String(g.hi).padStart(5, "0");
        ctx.fillStyle = "#ffffff";
        ctx.fillText(`HI ${hiStr}   ${curStr}`, w - 165, 22);

        // Scanline overlay
        ctx.fillStyle = "rgba(0,0,0,0.18)";
        for (let y = 0; y < h; y += 4) {
          ctx.fillRect(0, y, w, 1);
        }
      }

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="space-y-3">
      <div className="relative overflow-hidden border-2 border-[#f4f4f5] bg-[#070709]">
        <canvas
          ref={canvasRef}
          width={640}
          height={260}
          onClick={startOrJump}
          className="block w-full cursor-pointer"
        />

        {phase !== "playing" && (
          <div
            onClick={startOrJump}
            className="absolute inset-0 flex cursor-pointer flex-col items-center justify-center bg-[#070709]/72 px-4 text-center"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#f4f4f5]/75">
              {phase === "gameover" ? "DEADLINE MISSED — CRASH!" : "JAZZ-OS CD ARCADE"}
            </p>
            <h3 className="crt-hero-glow mt-1 font-jersey text-4xl text-[#ffffff]">
              {phase === "gameover" ? `SCORE: ${score}` : "DEADLINE RUNNER"}
            </h3>
            <p className="mt-1 text-[11px] text-[#f4f4f5]/80">
              Jump over Bugs &amp; Comic Sans · Collect +25 Figma Nodes
            </p>
            <span className="mt-3 border border-[#f4f4f5] bg-[#f4f4f5] px-4 py-1 text-[11px] font-bold uppercase text-[#070709]">
              {phase === "gameover" ? "Play Again [Space / Click]" : "Start Game [Space / Click]"}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#f4f4f5]/80">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={startOrJump}
            className="cursor-none border border-[#f4f4f5] bg-[#f4f4f5] px-3 py-1 font-bold text-[#070709] hover:opacity-90"
          >
            {phase === "playing" ? "Jump ↑" : phase === "gameover" ? "Retry ↺" : "Start ▶"}
          </button>
          <span>Controls: Space / ↑ Arrow / Click</span>
        </div>
        <span className="font-bold tabular-nums text-[#ffffff]">Best Score: {highScore}</span>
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
    { id: "game", label: "ARCADE.EXE" },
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

          {/* Right Launcher Programs Grid + Featured Arcade Game */}
          <div className="grid gap-2.5 sm:grid-cols-2 md:col-span-7">
            <button
              type="button"
              onClick={() => selectTab("game")}
              className="group flex cursor-none flex-wrap items-center justify-between gap-2 border-2 border-[#f4f4f5] bg-[#f4f4f5]/[0.08] p-3.5 text-left transition-all hover:bg-[#f4f4f5] hover:text-[#070709] sm:col-span-2"
            >
              <div>
                <span className="inline-block border border-current px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider">
                  ARCADE.EXE · PLAYABLE GAME
                </span>
                <h3 className="mt-1.5 text-sm font-bold">Deadline Runner (Retro Mini-Game)</h3>
                <p className="mt-0.5 text-[11px] opacity-85">
                  Jump over 404 Bugs &amp; Comic Sans, collect +25 Figma Nodes and beat your High Score.
                </p>
              </div>
              <span className="border border-current px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
                Play Now ▶
              </span>
            </button>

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
                className="group flex cursor-none flex-col justify-between border border-[#f4f4f5]/40 bg-[#070709] p-3 text-left transition-all hover:border-[#ffffff] hover:bg-[#f4f4f5] hover:text-[#070709]"
              >
                <div>
                  <span className="inline-block border border-current px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider opacity-75">
                    {item.exe}
                  </span>
                  <h3 className="mt-1.5 text-sm font-bold">{item.title}</h3>
                  <p className="mt-0.5 text-[11px] leading-snug opacity-80">{item.desc}</p>
                </div>
                <span className="mt-2.5 text-[10px] font-bold uppercase tracking-wider">
                  Launch Program →
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* TAB: ARCADE.EXE (DEADLINE RUNNER GAME) */}
      {activeTab === "game" && <DeadlineRunnerGame />}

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
