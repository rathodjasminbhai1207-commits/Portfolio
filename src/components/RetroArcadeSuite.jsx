import { useEffect, useRef, useState } from "react";
import { DeadlineRunnerGame, playArcadeTone } from "./CdAutoRunLauncher";

/* ============================================================================
   GAME 1: PIXEL SNAKE (SNAKE.EXE)
   ============================================================================ */
const SNAKE_COLS = 26;
const SNAKE_ROWS = 13;

function randomFreeCell(occupied) {
  const taken = new Set(occupied.map((p) => `${p.x},${p.y}`));
  const candidates = [];
  for (let y = 0; y < SNAKE_ROWS; y += 1) {
    for (let x = 0; x < SNAKE_COLS; x += 1) {
      if (!taken.has(`${x},${y}`)) candidates.push({ x, y });
    }
  }
  return candidates[Math.floor(Math.random() * candidates.length)] || { x: 5, y: 5 };
}

function PixelSnakeGame() {
  const canvasRef = useRef(null);
  const [phase, setPhase] = useState("ready"); // ready | playing | gameover
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    try {
      return Number(window.localStorage.getItem("jazz_snake_hi") || 0);
    } catch {
      return 0;
    }
  });

  const stateRef = useRef({
    phase: "ready",
    snake: [
      { x: 10, y: 6 },
      { x: 9, y: 6 },
      { x: 8, y: 6 },
      { x: 7, y: 6 }
    ],
    dir: { x: 1, y: 0 },
    queue: [],
    food: { x: 18, y: 6 },
    bonusFood: null,
    eaten: 0,
    score: 0,
    hi: 0,
    stepAccum: 0
  });

  useEffect(() => {
    stateRef.current.hi = highScore;
  }, [highScore]);

  const queueDir = (nx, ny) => {
    const s = stateRef.current;
    if (s.phase !== "playing") return;
    const last = s.queue.length > 0 ? s.queue[s.queue.length - 1] : s.dir;
    if ((nx === -last.x && ny === -last.y) || (nx === last.x && ny === last.y)) return;
    if (s.queue.length < 2) s.queue.push({ x: nx, y: ny });
  };

  const startGame = () => {
    const s = stateRef.current;
    const initial = [
      { x: 10, y: 6 },
      { x: 9, y: 6 },
      { x: 8, y: 6 },
      { x: 7, y: 6 }
    ];
    s.phase = "playing";
    s.snake = initial;
    s.dir = { x: 1, y: 0 };
    s.queue = [];
    s.food = randomFreeCell(initial);
    s.bonusFood = null;
    s.eaten = 0;
    s.score = 0;
    s.stepAccum = 0;
    setScore(0);
    setPhase("playing");
    playArcadeTone(360, 540, 0.09, "square", 0.04);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      const k = e.code;
      if (k === "ArrowUp" || k === "KeyW") {
        e.preventDefault();
        queueDir(0, -1);
      } else if (k === "ArrowDown" || k === "KeyS") {
        e.preventDefault();
        queueDir(0, 1);
      } else if (k === "ArrowLeft" || k === "KeyA") {
        e.preventDefault();
        queueDir(-1, 0);
      } else if (k === "ArrowRight" || k === "KeyD") {
        e.preventDefault();
        queueDir(1, 0);
      } else if (k === "Space" && stateRef.current.phase !== "playing") {
        e.preventDefault();
        startGame();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const loop = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const s = stateRef.current;

      if (s.phase === "playing") {
        const stepTime = Math.max(0.068, 0.135 - s.eaten * 0.0022);
        s.stepAccum += dt;
        while (s.stepAccum >= stepTime && s.phase === "playing") {
          s.stepAccum -= stepTime;
          if (s.queue.length > 0) {
            s.dir = s.queue.shift();
          }
          const head = s.snake[0];
          const nx = head.x + s.dir.x;
          const ny = head.y + s.dir.y;

          const hitWall = nx < 0 || nx >= SNAKE_COLS || ny < 0 || ny >= SNAKE_ROWS;
          const ateFood = nx === s.food.x && ny === s.food.y;
          const bodyCheck = ateFood ? s.snake : s.snake.slice(0, -1);
          const hitSelf = bodyCheck.some((seg) => seg.x === nx && seg.y === ny);

          if (hitWall || hitSelf) {
            s.phase = "gameover";
            setPhase("gameover");
            if (s.score > s.hi) {
              s.hi = s.score;
              setHighScore(s.score);
              try {
                window.localStorage.setItem("jazz_snake_hi", String(s.score));
              } catch {
                // ignore
              }
            }
            playArcadeTone(200, 65, 0.22, "sawtooth", 0.05);
            break;
          }

          const nextSnake = [{ x: nx, y: ny }, ...s.snake];
          if (ateFood) {
            s.eaten += 1;
            s.score += 10;
            setScore(s.score);
            s.food = randomFreeCell(nextSnake);
            if (s.eaten % 5 === 0 && !s.bonusFood) {
              s.bonusFood = { ...randomFreeCell(nextSnake), ttl: 6.5 };
            }
            playArcadeTone(520, 780, 0.07, "square", 0.04);
          } else {
            nextSnake.pop();
          }

          if (s.bonusFood && nx === s.bonusFood.x && ny === s.bonusFood.y) {
            s.score += 30;
            setScore(s.score);
            s.bonusFood = null;
            playArcadeTone(660, 1080, 0.11, "triangle", 0.05);
          }

          s.snake = nextSnake;
        }

        if (s.bonusFood) {
          s.bonusFood.ttl -= dt;
          if (s.bonusFood.ttl <= 0) s.bonusFood = null;
        }
      }

      // Draw crisp CRT monochrome grid
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        const w = canvas.width;
        const h = canvas.height;
        const hudH = 30;
        const cell = 20;
        const ox = Math.floor((w - SNAKE_COLS * cell) / 2);
        const oy = hudH + Math.floor((h - hudH - SNAKE_ROWS * cell) / 2);

        ctx.fillStyle = "#070709";
        ctx.fillRect(0, 0, w, h);

        // Arena border & subtle dot grid
        ctx.strokeStyle = "rgba(244,244,245,0.45)";
        ctx.lineWidth = 1;
        ctx.strokeRect(ox - 2, oy - 2, SNAKE_COLS * cell + 4, SNAKE_ROWS * cell + 4);

        ctx.fillStyle = "rgba(244,244,245,0.08)";
        for (let gy = 0; gy < SNAKE_ROWS; gy += 1) {
          for (let gx = 0; gx < SNAKE_COLS; gx += 1) {
            ctx.fillRect(ox + gx * cell + 9, oy + gy * cell + 9, 2, 2);
          }
        }

        // Regular food orb
        const pulse = Math.sin(now / 140) * 1.2;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(
          ox + s.food.x * cell + 4 - pulse * 0.5,
          oy + s.food.y * cell + 4 - pulse * 0.5,
          cell - 8 + pulse,
          cell - 8 + pulse
        );

        // Bonus food diamond (+30)
        if (s.bonusFood && Math.floor(now / 120) % 2 === 0) {
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 2;
          ctx.strokeRect(ox + s.bonusFood.x * cell + 3, oy + s.bonusFood.y * cell + 3, cell - 6, cell - 6);
        }

        // Snake segments
        s.snake.forEach((seg, idx) => {
          const pad = idx === 0 ? 1 : 2.5;
          ctx.fillStyle = idx === 0 ? "#ffffff" : "rgba(244,244,245,0.82)";
          ctx.fillRect(
            ox + seg.x * cell + pad,
            oy + seg.y * cell + pad,
            cell - pad * 2,
            cell - pad * 2
          );
          if (idx === 0) {
            ctx.fillStyle = "#070709";
            ctx.fillRect(ox + seg.x * cell + 6, oy + seg.y * cell + 6, 3, 3);
            ctx.fillRect(ox + seg.x * cell + 11, oy + seg.y * cell + 6, 3, 3);
          }
        });

        // Top HUD
        ctx.fillStyle = "rgba(244,244,245,0.8)";
        ctx.font = 'bold 11px "Chivo Mono", monospace';
        ctx.fillText("SNAKE.EXE", ox, 20);
        ctx.fillStyle = "#ffffff";
        ctx.fillText(
          `HI ${String(s.hi).padStart(4, "0")}   SCORE ${String(s.score).padStart(4, "0")}`,
          ox + SNAKE_COLS * cell - 175,
          20
        );

        // Subtle scanlines
        ctx.fillStyle = "rgba(0,0,0,0.16)";
        for (let y = 0; y < h; y += 4) ctx.fillRect(0, y, w, 1);
      }

      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="space-y-3">
      <div className="relative overflow-hidden border-2 border-[#f4f4f5] bg-[#070709]">
        <canvas ref={canvasRef} width={580} height={304} className="block w-full" />

        {phase !== "playing" && (
          <div
            onClick={startGame}
            className="absolute inset-0 flex cursor-pointer flex-col items-center justify-center bg-[#070709]/76 px-4 text-center"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#f4f4f5]/75">
              {phase === "gameover" ? "WALL / TAIL COLLISION" : "JAZZ-OS CLASSIC"}
            </p>
            <h3 className="crt-hero-glow mt-1 font-jersey text-4xl text-[#ffffff]">
              {phase === "gameover" ? `SCORE: ${score}` : "PIXEL SNAKE"}
            </h3>
            <p className="mt-1 text-[11px] text-[#f4f4f5]/80">
              Eat glowing blocks (+10) &amp; Bonus frames (+30) · Avoid walls &amp; tail
            </p>
            <span className="mt-3 border border-[#f4f4f5] bg-[#f4f4f5] px-4 py-1 text-[11px] font-bold uppercase text-[#070709]">
              {phase === "gameover" ? "Play Again [Space / Click]" : "Start Snake [Space / Click]"}
            </span>
          </div>
        )}
      </div>

      {/* Controls + Touch D-Pad */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#f4f4f5]/85">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => queueDir(-1, 0)}
            className="cursor-none border border-[#f4f4f5]/50 px-2.5 py-1 font-bold hover:bg-[#f4f4f5] hover:text-[#070709]"
            aria-label="Left"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => queueDir(0, -1)}
            className="cursor-none border border-[#f4f4f5]/50 px-2.5 py-1 font-bold hover:bg-[#f4f4f5] hover:text-[#070709]"
            aria-label="Up"
          >
            ↑
          </button>
          <button
            type="button"
            onClick={() => queueDir(0, 1)}
            className="cursor-none border border-[#f4f4f5]/50 px-2.5 py-1 font-bold hover:bg-[#f4f4f5] hover:text-[#070709]"
            aria-label="Down"
          >
            ↓
          </button>
          <button
            type="button"
            onClick={() => queueDir(1, 0)}
            className="cursor-none border border-[#f4f4f5]/50 px-2.5 py-1 font-bold hover:bg-[#f4f4f5] hover:text-[#070709]"
            aria-label="Right"
          >
            →
          </button>
          <span className="ml-1 hidden text-[10px] text-[#f4f4f5]/65 sm:inline">
            Arrows / WASD
          </span>
        </div>
        <span className="font-bold tabular-nums text-[#ffffff]">Best: {highScore}</span>
      </div>
    </div>
  );
}

/* ============================================================================
   GAME 2: PIXEL BRICK BREAKER (BRICK_SMASH.EXE)
   ============================================================================ */
function buildBricks(level) {
  const cols = 10;
  const rows = 4;
  const bricks = [];
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      bricks.push({
        x: 34 + c * 52,
        y: 44 + r * 20,
        w: 46,
        h: 13,
        hp: r === 0 && level >= 2 ? 2 : r === 0 ? 2 : 1
      });
    }
  }
  return bricks;
}

function BrickSmashGame() {
  const canvasRef = useRef(null);
  const [phase, setPhase] = useState("ready");
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    try {
      return Number(window.localStorage.getItem("jazz_brick_hi") || 0);
    } catch {
      return 0;
    }
  });

  const gRef = useRef({
    phase: "ready",
    paddleX: 245,
    paddleW: 92,
    ballX: 290,
    ballY: 248,
    vx: 195,
    vy: -245,
    bricks: buildBricks(1),
    lives: 3,
    level: 1,
    score: 0,
    hi: 0,
    keys: { left: false, right: false }
  });

  useEffect(() => {
    gRef.current.hi = highScore;
  }, [highScore]);

  const startOrReset = () => {
    const g = gRef.current;
    if (g.phase === "ready" || g.phase === "gameover") {
      g.phase = "playing";
      g.paddleX = 245;
      g.ballX = 290;
      g.ballY = 244;
      g.vx = (Math.random() > 0.5 ? 1 : -1) * 195;
      g.vy = -255;
      g.bricks = buildBricks(1);
      g.lives = 3;
      g.level = 1;
      g.score = 0;
      setScore(0);
      setPhase("playing");
      playArcadeTone(400, 620, 0.08, "square", 0.04);
    }
  };

  useEffect(() => {
    const onDown = (e) => {
      if (e.code === "ArrowLeft" || e.code === "KeyA") {
        e.preventDefault();
        gRef.current.keys.left = true;
      } else if (e.code === "ArrowRight" || e.code === "KeyD") {
        e.preventDefault();
        gRef.current.keys.right = true;
      } else if (e.code === "Space" && gRef.current.phase !== "playing") {
        e.preventDefault();
        startOrReset();
      }
    };
    const onUp = (e) => {
      if (e.code === "ArrowLeft" || e.code === "KeyA") gRef.current.keys.left = false;
      if (e.code === "ArrowRight" || e.code === "KeyD") gRef.current.keys.right = false;
    };
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
    };
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const loop = (now) => {
      const dt = Math.min(0.035, (now - lastTs) / 1000);
      lastTs = now;
      const g = gRef.current;
      const w = 580;
      const h = 304;
      const paddleY = 272;

      if (g.phase === "playing") {
        if (g.keys.left) g.paddleX -= 380 * dt;
        if (g.keys.right) g.paddleX += 380 * dt;
        g.paddleX = Math.max(8, Math.min(w - g.paddleW - 8, g.paddleX));

        g.ballX += g.vx * dt;
        g.ballY += g.vy * dt;

        if (g.ballX <= 6) {
          g.ballX = 6;
          g.vx = Math.abs(g.vx);
          playArcadeTone(300, 340, 0.04, "square", 0.025);
        } else if (g.ballX >= w - 6) {
          g.ballX = w - 6;
          g.vx = -Math.abs(g.vx);
          playArcadeTone(300, 340, 0.04, "square", 0.025);
        }
        if (g.ballY <= 34) {
          g.ballY = 34;
          g.vy = Math.abs(g.vy);
          playArcadeTone(300, 340, 0.04, "square", 0.025);
        }

        // Paddle bounce
        if (
          g.vy > 0 &&
          g.ballY >= paddleY - 5 &&
          g.ballY <= paddleY + 10 &&
          g.ballX >= g.paddleX - 4 &&
          g.ballX <= g.paddleX + g.paddleW + 4
        ) {
          const hitNorm = ((g.ballX - g.paddleX) / g.paddleW - 0.5) * 2;
          const speed = Math.min(430, Math.hypot(g.vx, g.vy) * 1.015);
          const angle = hitNorm * 1.05;
          g.vx = Math.sin(angle) * speed;
          g.vy = -Math.cos(angle) * speed;
          g.ballY = paddleY - 6;
          playArcadeTone(480, 580, 0.05, "square", 0.035);
        }

        // Brick collisions
        for (let i = 0; i < g.bricks.length; i += 1) {
          const b = g.bricks[i];
          if (b.hp <= 0) continue;
          if (
            g.ballX + 5 >= b.x &&
            g.ballX - 5 <= b.x + b.w &&
            g.ballY + 5 >= b.y &&
            g.ballY - 5 <= b.y + b.h
          ) {
            b.hp -= 1;
            g.vy = -g.vy;
            g.score += b.hp === 0 ? 15 : 5;
            setScore(g.score);
            playArcadeTone(b.hp === 0 ? 640 : 420, b.hp === 0 ? 820 : 460, 0.06, "triangle", 0.045);
            break;
          }
        }

        // Stage clear -> next wave
        if (g.bricks.every((b) => b.hp <= 0)) {
          g.level += 1;
          g.bricks = buildBricks(g.level);
          g.ballX = g.paddleX + g.paddleW / 2;
          g.ballY = paddleY - 12;
          g.vy = -(255 + g.level * 22);
          playArcadeTone(520, 960, 0.14, "square", 0.05);
        }

        // Missed ball
        if (g.ballY > h + 10) {
          g.lives -= 1;
          if (g.lives <= 0) {
            g.phase = "gameover";
            setPhase("gameover");
            if (g.score > g.hi) {
              g.hi = g.score;
              setHighScore(g.score);
              try {
                window.localStorage.setItem("jazz_brick_hi", String(g.score));
              } catch {
                // ignore
              }
            }
            playArcadeTone(180, 60, 0.25, "sawtooth", 0.055);
          } else {
            g.ballX = g.paddleX + g.paddleW / 2;
            g.ballY = paddleY - 14;
            g.vy = -250;
            playArcadeTone(240, 140, 0.12, "sawtooth", 0.04);
          }
        }
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#070709";
        ctx.fillRect(0, 0, w, h);

        // Bricks
        g.bricks.forEach((b) => {
          if (b.hp <= 0) return;
          ctx.fillStyle = b.hp > 1 ? "#ffffff" : "rgba(244,244,245,0.68)";
          ctx.fillRect(b.x, b.y, b.w, b.h);
          if (b.hp > 1) {
            ctx.fillStyle = "#070709";
            ctx.fillRect(b.x + 4, b.y + 4, b.w - 8, b.h - 8);
          }
        });

        // Paddle & Ball
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(g.paddleX, paddleY, g.paddleW, 9);
        ctx.fillRect(g.ballX - 5, g.ballY - 5, 10, 10);

        // HUD
        ctx.fillStyle = "rgba(244,244,245,0.8)";
        ctx.font = 'bold 11px "Chivo Mono", monospace';
        ctx.fillText(`BRICK_SMASH · LVL ${g.level}`, 16, 22);
        ctx.fillStyle = "#ffffff";
        ctx.fillText(
          `LIVES ${"♥".repeat(Math.max(0, g.lives))}   ${String(g.score).padStart(4, "0")}`,
          w - 190,
          22
        );

        ctx.fillStyle = "rgba(0,0,0,0.16)";
        for (let y = 0; y < h; y += 4) ctx.fillRect(0, y, w, 1);
      }

      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handlePointerMove = (e) => {
    const g = gRef.current;
    if (g.phase !== "playing" || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * 580;
    g.paddleX = Math.max(8, Math.min(580 - g.paddleW - 8, relX - g.paddleW / 2));
  };

  return (
    <div className="space-y-3">
      <div className="relative overflow-hidden border-2 border-[#f4f4f5] bg-[#070709]">
        <canvas
          ref={canvasRef}
          width={580}
          height={304}
          onPointerMove={handlePointerMove}
          onClick={startOrReset}
          className="block w-full cursor-pointer touch-none"
        />

        {phase !== "playing" && (
          <div
            onClick={startOrReset}
            className="absolute inset-0 flex cursor-pointer flex-col items-center justify-center bg-[#070709]/76 px-4 text-center"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#f4f4f5]/75">
              {phase === "gameover" ? "OUT OF LIVES" : "CRT ARCADE BREAKOUT"}
            </p>
            <h3 className="crt-hero-glow mt-1 font-jersey text-4xl text-[#ffffff]">
              {phase === "gameover" ? `FINAL SCORE: ${score}` : "BRICK SMASH"}
            </h3>
            <p className="mt-1 text-[11px] text-[#f4f4f5]/80">
              Move paddle with Mouse / Touch or ← → keys · Smash all pixel blocks
            </p>
            <span className="mt-3 border border-[#f4f4f5] bg-[#f4f4f5] px-4 py-1 text-[11px] font-bold uppercase text-[#070709]">
              {phase === "gameover" ? "Play Again [Space / Click]" : "Launch Ball [Space / Click]"}
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-[11px] text-[#f4f4f5]/80">
        <span>Controls: Move Mouse / Touch / ← → Keys</span>
        <span className="font-bold tabular-nums text-[#ffffff]">Best: {highScore}</span>
      </div>
    </div>
  );
}

/* ============================================================================
   MAIN OLD-PC DESKTOP RETRO ARCADE SUITE (GAMES.EXE)
   ============================================================================ */
export default function RetroArcadeSuite({ onPlayClick }) {
  const [gameTab, setGameTab] = useState("snake");

  const games = [
    { id: "snake", title: "SNAKE.EXE", tag: "Classic Grid" },
    { id: "brick", title: "BRICK_SMASH.EXE", tag: "Mouse / Keys" },
    { id: "runner", title: "DEADLINE_RUNNER.EXE", tag: "Jump Endless" }
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f4f4f5]/25 pb-3">
        <div>
          <h2 className="crt-hero-glow font-jersey text-4xl text-[#f4f4f5]">JAZZ-OS Arcade</h2>
          <p className="text-xs text-[#f4f4f5]/75">
            3 playable retro CRT games built straight into your Nostalgia Computer
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {games.map((g) => {
            const active = gameTab === g.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => {
                  onPlayClick?.();
                  setGameTab(g.id);
                }}
                className={`cursor-none border px-2.5 py-1 text-[10px] font-bold uppercase transition-colors ${
                  active
                    ? "border-[#f4f4f5] bg-[#f4f4f5] text-[#070709]"
                    : "border-[#f4f4f5]/40 text-[#f4f4f5]/85 hover:border-[#f4f4f5]"
                }`}
              >
                {g.title}
              </button>
            );
          })}
        </div>
      </div>

      {gameTab === "snake" && <PixelSnakeGame />}
      {gameTab === "brick" && <BrickSmashGame />}
      {gameTab === "runner" && <DeadlineRunnerGame />}
    </div>
  );
}
