import { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw, Play, Trophy } from "lucide-react";

const GAME_W = 860;
const GAME_H = 240;
const GROUND_Y = 192;
const GRAVITY = 0.62;
const JUMP_VY = -10.8;
const STORAGE_KEY = "mc-portfolio-highscore";

/**
 * Playable 60fps HTML5 Canvas Minecraft Overworld Runner:
 * Supports double-jump (Space / Up / W / Click), 3-Heart shield, Creeper &
 * Cactus obstacles, collectible Emeralds (+10) & Diamonds (+25), pixel bursts,
 * saved localStorage Hi-Score, and live XP sync with the portfolio HUD.
 */
export default function MinecraftMiniGame({ mcNight = false, onScoreLevelUp }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const phaseRef = useRef("idle"); // idle | playing | gameover
  const scoreRef = useRef(0);
  const nextLevelAtRef = useRef(100);
  const nightRef = useRef(mcNight);
  const levelCbRef = useRef(onScoreLevelUp);

  const [phase, setPhase] = useState("idle");
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [best, setBest] = useState(() => {
    try {
      return Number(localStorage.getItem(STORAGE_KEY) || 0);
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    nightRef.current = mcNight;
  }, [mcNight]);

  useEffect(() => {
    levelCbRef.current = onScoreLevelUp;
  }, [onScoreLevelUp]);

  const gameRef = useRef({
    tick: 0,
    speed: 4.5,
    groundOffset: 0,
    player: { y: GROUND_Y - 38, vy: 0, jumps: 0, invuln: 0, squash: 0 },
    obstacles: [],
    gems: [],
    particles: [],
    popups: [],
    spawnTimer: 55,
    gemTimer: 36,
    hearts: 3
  });

  const resetAndStart = useCallback(() => {
    const g = gameRef.current;
    g.tick = 0;
    g.speed = 4.6;
    g.groundOffset = 0;
    g.player = { y: GROUND_Y - 38, vy: 0, jumps: 0, invuln: 0, squash: 0 };
    g.obstacles = [];
    g.gems = [];
    g.particles = [];
    g.popups = [];
    g.spawnTimer = 48;
    g.gemTimer = 28;
    g.hearts = 3;

    scoreRef.current = 0;
    nextLevelAtRef.current = 100;
    phaseRef.current = "playing";
    setScore(0);
    setHearts(3);
    setPhase("playing");
  }, []);

  const spawnParticles = (x, y, color, count = 8) => {
    const g = gameRef.current;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const spd = 1.6 + Math.random() * 2.8;
      g.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.2,
        life: 24 + Math.floor(Math.random() * 12),
        size: Math.random() > 0.4 ? 5 : 3,
        color
      });
    }
  };

  const triggerJump = useCallback(() => {
    if (phaseRef.current !== "playing") {
      resetAndStart();
      return;
    }
    const p = gameRef.current.player;
    if (p.jumps < 2) {
      p.vy = p.jumps === 0 ? JUMP_VY : JUMP_VY * 0.92;
      p.jumps += 1;
      p.squash = -4;
      spawnParticles(104, p.y + 36, p.jumps === 2 ? "#22d3ee" : "#a3e635", 5);
    }
  }, [resetAndStart]);

  // Keyboard Controls during active run
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (phaseRef.current === "playing") {
        if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
          e.preventDefault();
          triggerJump();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [triggerJump]);

  // 60fps Canvas Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const drawFrame = () => {
      const g = gameRef.current;
      const isNight = nightRef.current;
      const isPlaying = phaseRef.current === "playing";

      if (isPlaying) {
        g.tick += 1;
        g.speed = Math.min(8.8, 4.6 + scoreRef.current * 0.0055);
        g.groundOffset = (g.groundOffset + g.speed) % 32;

        // Score & XP milestone
        if (g.tick % 6 === 0) {
          scoreRef.current += 1;
          setScore(scoreRef.current);
          if (scoreRef.current >= nextLevelAtRef.current) {
            nextLevelAtRef.current += 100;
            g.popups.push({ x: 112, y: g.player.y - 12, text: "LVL UP!", color: "#fde047", life: 44 });
            levelCbRef.current?.(scoreRef.current);
          }
        }

        // Player physics
        const p = g.player;
        p.vy += GRAVITY;
        p.y += p.vy;
        if (p.y >= GROUND_Y - 38) {
          if (p.jumps > 0) p.squash = 4;
          p.y = GROUND_Y - 38;
          p.vy = 0;
          p.jumps = 0;
        }
        if (p.squash !== 0) p.squash *= 0.8;
        if (p.invuln > 0) p.invuln -= 1;

        // Spawn obstacles
        g.spawnTimer -= 1;
        if (g.spawnTimer <= 0) {
          const isCreeper = Math.random() > 0.44;
          g.obstacles.push({
            x: GAME_W + 24,
            type: isCreeper ? "creeper" : "cactus",
            w: isCreeper ? 24 : 20,
            h: isCreeper ? 38 : 34
          });
          g.spawnTimer = Math.max(46, Math.floor(82 - g.speed * 3 + Math.random() * 44));
        }

        // Spawn collectible gems
        g.gemTimer -= 1;
        if (g.gemTimer <= 0) {
          const isDiamond = Math.random() > 0.65;
          g.gems.push({
            x: GAME_W + 24,
            y: isDiamond ? GROUND_Y - 102 : GROUND_Y - 58,
            type: isDiamond ? "diamond" : "emerald",
            pts: isDiamond ? 25 : 10,
            bobOffset: Math.random() * Math.PI * 2
          });
          g.gemTimer = 54 + Math.floor(Math.random() * 42);
        }

        // Player hitbox (slightly forgiving)
        const px = 94;
        const py = p.y + 4;
        const pw = 20;
        const ph = 32;

        // Update obstacles
        g.obstacles = g.obstacles.filter((ob) => {
          ob.x -= g.speed;
          const oy = GROUND_Y - ob.h;
          const hit =
            px < ob.x + ob.w - 3 &&
            px + pw > ob.x + 3 &&
            py < oy + ob.h - 2 &&
            py + ph > oy + 4;

          if (hit && p.invuln === 0) {
            g.hearts -= 1;
            setHearts(g.hearts);
            p.invuln = 55;
            spawnParticles(px + 10, py + 16, "#ef4444", 12);
            g.popups.push({ x: px + 6, y: py - 10, text: "-1 ♥", color: "#ef4444", life: 36 });

            if (g.hearts <= 0) {
              phaseRef.current = "gameover";
              setPhase("gameover");
              setBest((prev) => {
                const nextBest = Math.max(prev, scoreRef.current);
                try {
                  localStorage.setItem(STORAGE_KEY, String(nextBest));
                } catch {
                  // ignore storage errors
                }
                return nextBest;
              });
            }
          }
          return ob.x + ob.w > -20;
        });

        // Update collectibles
        g.gems = g.gems.filter((gem) => {
          gem.x -= g.speed;
          const gy = gem.y + Math.sin(g.tick * 0.12 + gem.bobOffset) * 4;
          const collected =
            px < gem.x + 18 &&
            px + pw > gem.x &&
            py < gy + 18 &&
            py + ph > gy;

          if (collected) {
            scoreRef.current += gem.pts;
            setScore(scoreRef.current);
            if (scoreRef.current >= nextLevelAtRef.current) {
              nextLevelAtRef.current += 100;
              levelCbRef.current?.(scoreRef.current);
            }
            const col = gem.type === "diamond" ? "#22d3ee" : "#4ade80";
            spawnParticles(gem.x + 8, gy + 8, col, 10);
            g.popups.push({ x: gem.x, y: gy - 6, text: `+${gem.pts}`, color: col, life: 34 });
            return false;
          }
          return gem.x > -24;
        });
      }

      // Particles & Popups update even slightly after hit
      g.particles = g.particles.filter((pt) => {
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vy += 0.18;
        pt.life -= 1;
        return pt.life > 0;
      });
      g.popups = g.popups.filter((pp) => {
        pp.y -= 0.7;
        pp.life -= 1;
        return pp.life > 0;
      });

      // ---------------- RENDER SCENE ----------------
      // Sky
      const skyGrad = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
      if (isNight) {
        skyGrad.addColorStop(0, "#0b1022");
        skyGrad.addColorStop(1, "#1a2238");
      } else {
        skyGrad.addColorStop(0, "#7dd3fc");
        skyGrad.addColorStop(1, "#dbeafe");
      }
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, GAME_W, GROUND_Y);

      // Sun or Moon + Stars
      if (isNight) {
        ctx.fillStyle = "#fef08a";
        ctx.fillRect(720, 22, 26, 26);
        ctx.fillStyle = "#cbd5e1";
        ctx.fillRect(726, 28, 6, 6);
        ctx.fillStyle = "rgba(255,255,255,0.75)";
        [[110, 28], [260, 44], [430, 22], [580, 38], [800, 56]].forEach(([sx, sy]) => {
          ctx.fillRect(sx, sy, 3, 3);
        });
      } else {
        ctx.fillStyle = "#fde047";
        ctx.fillRect(720, 20, 28, 28);
        ctx.fillStyle = "#facc15";
        ctx.fillRect(725, 25, 18, 18);
      }

      // Parallax Blocky Clouds
      const cloudX = (g.tick * 0.45) % (GAME_W + 180);
      ctx.fillStyle = isNight ? "rgba(148,163,184,0.16)" : "rgba(255,255,255,0.85)";
      [180, 480, 760].forEach((base, idx) => {
        const cx = ((base - cloudX + GAME_W + 180) % (GAME_W + 180)) - 90;
        const cy = 34 + (idx % 2) * 20;
        ctx.fillRect(cx, cy, 68, 12);
        ctx.fillRect(cx + 14, cy - 8, 36, 8);
      });

      // Stepped Distant Hills
      const hillShift = (g.tick * 1.1) % 240;
      ctx.fillStyle = isNight ? "#1e293b" : "#93c5fd";
      for (let hx = -hillShift; hx < GAME_W + 240; hx += 240) {
        ctx.fillRect(hx, GROUND_Y - 34, 110, 34);
        ctx.fillRect(hx + 22, GROUND_Y - 52, 62, 18);
        ctx.fillRect(hx + 120, GROUND_Y - 24, 110, 24);
      }

      // Grass + Dirt Blocks Floor
      ctx.fillStyle = "#5d9b3b";
      ctx.fillRect(0, GROUND_Y, GAME_W, 12);
      ctx.fillStyle = "#7b5133";
      ctx.fillRect(0, GROUND_Y + 12, GAME_W, GAME_H - GROUND_Y - 12);

      // Scrolling Pixel Grass Lip & Soil Squares
      for (let bx = -g.groundOffset; bx < GAME_W + 32; bx += 32) {
        ctx.fillStyle = "#6ab044";
        ctx.fillRect(bx, GROUND_Y, 16, 6);
        ctx.fillStyle = "#4d7c2b";
        ctx.fillRect(bx + 16, GROUND_Y + 6, 16, 6);
        ctx.fillStyle = "#5c3b24";
        ctx.fillRect(bx + 6, GROUND_Y + 22, 10, 8);
        ctx.fillRect(bx + 20, GROUND_Y + 34, 8, 6);
      }

      // Collectibles (Emeralds & Diamonds)
      g.gems.forEach((gem) => {
        const gy = gem.y + Math.sin(g.tick * 0.12 + gem.bobOffset) * 4;
        if (gem.type === "diamond") {
          ctx.fillStyle = "#0891b2";
          ctx.fillRect(gem.x + 2, gy, 12, 14);
          ctx.fillStyle = "#22d3ee";
          ctx.fillRect(gem.x + 4, gy + 2, 8, 10);
          ctx.fillStyle = "#e0f2fe";
          ctx.fillRect(gem.x + 5, gy + 3, 4, 4);
        } else {
          ctx.fillStyle = "#15803d";
          ctx.fillRect(gem.x + 3, gy, 10, 14);
          ctx.fillStyle = "#4ade80";
          ctx.fillRect(gem.x + 5, gy + 2, 6, 10);
          ctx.fillStyle = "#dcfce7";
          ctx.fillRect(gem.x + 6, gy + 3, 2, 4);
        }
      });

      // Obstacles (Creepers & Cacti)
      g.obstacles.forEach((ob) => {
        const oy = GROUND_Y - ob.h;
        if (ob.type === "creeper") {
          // Blocky Creeper
          ctx.fillStyle = "#16a34a";
          ctx.fillRect(ob.x + 4, oy, 16, 16);
          ctx.fillStyle = "#15803d";
          ctx.fillRect(ob.x + 6, oy + 16, 12, 14);
          ctx.fillRect(ob.x + 2, oy + 30, 8, 8);
          ctx.fillRect(ob.x + 14, oy + 30, 8, 8);
          // Classic Creeper Face
          ctx.fillStyle = "#09090b";
          ctx.fillRect(ob.x + 6, oy + 4, 4, 4);
          ctx.fillRect(ob.x + 14, oy + 4, 4, 4);
          ctx.fillRect(ob.x + 10, oy + 8, 4, 4);
          ctx.fillRect(ob.x + 8, oy + 10, 2, 4);
          ctx.fillRect(ob.x + 14, oy + 10, 2, 4);
        } else {
          // Desert Cactus
          ctx.fillStyle = "#166534";
          ctx.fillRect(ob.x + 6, oy, 8, ob.h);
          ctx.fillRect(ob.x, oy + 8, 6, 6);
          ctx.fillRect(ob.x, oy + 4, 4, 8);
          ctx.fillRect(ob.x + 14, oy + 12, 6, 6);
          ctx.fillRect(ob.x + 16, oy + 6, 4, 10);
          ctx.fillStyle = "#22c55e";
          ctx.fillRect(ob.x + 8, oy + 2, 3, ob.h - 4);
        }
      });

      // Player (Steve Runner with Stride + Invuln Flash)
      const p = g.player;
      const blinkHide = p.invuln > 0 && Math.floor(p.invuln / 5) % 2 === 1;
      if (!blinkHide) {
        const px = 92;
        const py = p.y + p.squash * 0.4;
        const stride = isPlaying && p.jumps === 0 ? Math.sin(g.tick * 0.35) * 4 : 0;

        // Legs
        ctx.fillStyle = "#312e81";
        ctx.fillRect(px + 6 + stride, py + 24, 6, 14 - p.squash * 0.3);
        ctx.fillStyle = "#4338ca";
        ctx.fillRect(px + 12 - stride, py + 24, 6, 14 - p.squash * 0.3);

        // Cyan Tunic Torso
        ctx.fillStyle = "#06b6d4";
        ctx.fillRect(px + 5, py + 12, 14, 13);

        // Swinging Arm
        ctx.fillStyle = "#d99a74";
        ctx.fillRect(px + 8 - stride * 0.8, py + 13, 5, 11);

        // Head + Hair + Eye
        ctx.fillStyle = "#eab38f";
        ctx.fillRect(px + 5, py, 14, 12);
        ctx.fillStyle = "#271911";
        ctx.fillRect(px + 5, py, 14, 4);
        ctx.fillStyle = "#0ea5e9";
        ctx.fillRect(px + 15, py + 5, 3, 2);
      }

      // Pixel Particles
      g.particles.forEach((pt) => {
        ctx.fillStyle = pt.color;
        ctx.fillRect(pt.x, pt.y, pt.size, pt.size);
      });

      // Floating Score Popups
      ctx.font = "bold 11px Silkscreen, monospace";
      g.popups.forEach((pp) => {
        ctx.fillStyle = pp.color;
        ctx.fillText(pp.text, pp.x, pp.y);
      });

      rafRef.current = requestAnimationFrame(drawFrame);
    };

    rafRef.current = requestAnimationFrame(drawFrame);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div className="mc-panel bg-[var(--ui-bg)] p-3.5">
      {/* Top Arcade HUD Strip */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--ui-border)]/25 pb-2.5">
        <div className="flex items-center gap-3">
          <div className="flex gap-1 text-[13px] text-[#ef4444]">
            {Array.from({ length: 3 }).map((_, idx) => (
              <span key={`gh-${idx}`} className={idx < hearts ? "opacity-100" : "opacity-25"}>
                ♥
              </span>
            ))}
          </div>
          <span className="font-pixel-mc text-[11px] font-bold text-[#16a34a]">
            SCORE {String(score).padStart(4, "0")}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-pixel-mc inline-flex items-center gap-1 text-[10px] text-[#eab308]">
            <Trophy size={12} />
            BEST {String(best).padStart(4, "0")}
          </span>
          <button
            type="button"
            onClick={resetAndStart}
            className="mc-btn font-pixel-mc inline-flex items-center gap-1.5 bg-[#5d9b3b] px-2.5 py-1 text-[9.5px] font-bold text-white"
          >
            {phase === "playing" ? <RotateCcw size={11} /> : <Play size={11} />}
            {phase === "playing" ? "Restart" : "Start Run"}
          </button>
        </div>
      </div>

      {/* Pixelated Game Canvas Container */}
      <div
        onClick={triggerJump}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            triggerJump();
          }
        }}
        aria-label="Minecraft Overworld Runner Mini-Game. Press Space or click to jump."
        className="mc-sunken relative overflow-hidden bg-[#0f172a] focus:outline-none"
      >
        <canvas
          ref={canvasRef}
          width={GAME_W}
          height={GAME_H}
          style={{ imageRendering: "pixelated" }}
          className="block h-auto w-full select-none"
        />

        {/* Idle / Gameover Overlay */}
        {phase !== "playing" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/55 p-4 text-center text-white backdrop-blur-[1px]">
            <div className="font-pixel-mc text-[15px] font-bold text-[#4ade80] sm:text-[18px]">
              {phase === "gameover" ? "GAME OVER · OOF!" : "OVERWORLD RUNNER"}
            </div>
            <p className="font-mono-code mt-1.5 text-[11.5px] text-[#e4e4e7]">
              {phase === "gameover"
                ? `Final Score: ${score} · Best: ${best}`
                : "Dodge Creepers & Cacti · Collect Emeralds (+10) & Diamonds (+25)"}
            </p>
            <span className="mc-btn font-pixel-mc mt-3 inline-flex items-center gap-1.5 bg-[#5d9b3b] px-4 py-1.5 text-[10.5px] font-bold text-white">
              <Play size={12} />
              {phase === "gameover" ? "Respawn & Play Again" : "Click or Press Space to Run"}
            </span>
          </div>
        )}
      </div>

      {/* Controls Hint Bar */}
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 font-mono-code text-[10.5px] opacity-75">
        <span>Controls: [Space] / [W] / [↑] or Click/Tap to Double-Jump</span>
        <span className="text-[#16a34a]">Every 100 pts = +1 Portfolio XP Level</span>
      </div>
    </div>
  );
}
