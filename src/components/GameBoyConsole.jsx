import React, { useCallback, useEffect, useRef, useState } from "react";

/**
 * Shared tiny Web Audio DMG-01 8-bit square/triangle synth for Game Boy sound effects.
 */
let gbAudioCtx = null;
function playGbTone(type = "blip") {
  try {
    if (!gbAudioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      gbAudioCtx = new AC();
    }
    if (gbAudioCtx.state === "suspended") {
      gbAudioCtx.resume().catch(() => {});
    }
    const ctx = gbAudioCtx;
    const now = ctx.currentTime;

    const note = (freq, startOffset, dur, wave = "square", gain = 0.055) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      g.gain.setValueAtTime(gain, now + startOffset);
      g.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + dur + 0.01);
    };

    if (type === "boot") {
      // Classic DMG ba-ding!
      note(1046.5, 0.0, 0.11, "square", 0.055);
      note(2093.0, 0.09, 0.42, "square", 0.06);
    } else if (type === "move") {
      note(520, 0, 0.035, "square", 0.03);
    } else if (type === "rotate") {
      note(660, 0, 0.04, "square", 0.035);
      note(880, 0.03, 0.04, "square", 0.03);
    } else if (type === "score") {
      note(784, 0, 0.06, "square", 0.045);
      note(1046.5, 0.06, 0.1, "square", 0.05);
    } else if (type === "shoot") {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(980, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.08);
      g.gain.setValueAtTime(0.04, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.09);
    } else if (type === "hit") {
      note(260, 0, 0.06, "sawtooth", 0.045);
      note(170, 0.05, 0.08, "sawtooth", 0.04);
    } else if (type === "gameover") {
      note(392, 0, 0.12, "square", 0.05);
      note(349.23, 0.12, 0.12, "square", 0.05);
      note(329.63, 0.24, 0.12, "square", 0.05);
      note(261.63, 0.36, 0.28, "square", 0.055);
    } else {
      note(680, 0, 0.04, "square", 0.035);
    }
  } catch {
    // Ignore autoplay errors before user gesture
  }
}

const DMG = {
  lightest: "#9bbc0f",
  light: "#8bac0f",
  dark: "#306230",
  darkest: "#0f380f"
};

const GAMES = [
  { id: "tetris", title: "BRICK DROP", sub: "1989 PUZZLE" },
  { id: "snake", title: "SERPENT 89", sub: "ARCADE" },
  { id: "invaders", title: "STAR GUARD", sub: "SHOOTER" }
];

// Classic 7 Tetrominoes
const TETROMINOES = [
  [[1, 1, 1, 1]],
  [
    [1, 1],
    [1, 1]
  ],
  [
    [0, 1, 0],
    [1, 1, 1]
  ],
  [
    [0, 1, 1],
    [1, 1, 0]
  ],
  [
    [1, 1, 0],
    [0, 1, 1]
  ],
  [
    [1, 0, 0],
    [1, 1, 1]
  ],
  [
    [0, 0, 1],
    [1, 1, 1]
  ]
];

function rotateMatrix(mat) {
  const rows = mat.length;
  const cols = mat[0].length;
  const out = Array.from({ length: cols }, () => Array(rows).fill(0));
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      out[c][rows - 1 - r] = mat[r][c];
    }
  }
  return out;
}

/**
 * Photorealistic 1989 Nintendo Game Boy (DMG-01) mounted upright on a dark walnut tabletop stand
 * in the back-left corner of the retro room, with interactive physical hardware buttons
 * and live classic olive-green dot-matrix games rendered inside its real screen.
 */
export default function GameBoyConsole({
  isZoomed,
  nightLamp,
  soundEnabled,
  scaleK,
  onZoomIn
}) {
  const [mode, setMode] = useState("idle"); // "idle" | "menu" | "playing" | "gameover"
  const [menuIdx, setMenuIdx] = useState(0);
  const [activeGame, setActiveGame] = useState("tetris");
  const [pressedBtn, setPressedBtn] = useState(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gbSound, setGbSound] = useState(true);

  const canvasRef = useRef(null);
  const stateRef = useRef(null);
  const effectiveSound = gbSound && soundEnabled !== false;
  const soundRef = useRef(effectiveSound);
  soundRef.current = effectiveSound;

  const sfx = useCallback((kind) => {
    if (soundRef.current) playGbTone(kind);
  }, []);

  // Initialize game state for the selected cartridge
  const startGame = useCallback(
    (gameId) => {
      setActiveGame(gameId);
      setScore(0);
      if (gameId === "tetris") {
        const cols = 10;
        const rows = 16;
        const shape = TETROMINOES[Math.floor(Math.random() * TETROMINOES.length)];
        const nextShape = TETROMINOES[Math.floor(Math.random() * TETROMINOES.length)];
        stateRef.current = {
          kind: "tetris",
          cols,
          rows,
          board: Array.from({ length: rows }, () => Array(cols).fill(0)),
          piece: { shape, x: Math.floor((cols - shape[0].length) / 2), y: 0 },
          nextShape,
          score: 0,
          lines: 0,
          tickAt: 0,
          interval: 460
        };
      } else if (gameId === "snake") {
        stateRef.current = {
          kind: "snake",
          cols: 16,
          rows: 14,
          snake: [
            { x: 7, y: 7 },
            { x: 6, y: 7 },
            { x: 5, y: 7 }
          ],
          dir: { x: 1, y: 0 },
          nextDir: { x: 1, y: 0 },
          food: { x: 11, y: 5 },
          score: 0,
          tickAt: 0,
          interval: 165
        };
      } else {
        const aliens = [];
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 5; c++) {
            aliens.push({ x: 16 + c * 22, y: 18 + r * 14, alive: true, row: r });
          }
        }
        stateRef.current = {
          kind: "invaders",
          playerX: 74,
          bullets: [],
          enemyBullets: [],
          aliens,
          alienDir: 1,
          wave: 1,
          score: 0,
          shootCooldown: 0,
          tickAt: 0
        };
      }
      setMode("playing");
      sfx("boot");
    },
    [sfx]
  );

  // Trigger boot into cartridge menu when user first zooms in
  useEffect(() => {
    if (isZoomed && mode === "idle") {
      setMode("menu");
      sfx("boot");
    }
  }, [isZoomed, mode, sfx]);

  // Helper: collide check for Tetris
  const tetrisCollides = (board, shape, px, py) => {
    for (let r = 0; r < shape.length; r++) {
      for (let c = 0; c < shape[0].length; c++) {
        if (!shape[r][c]) continue;
        const nx = px + c;
        const ny = py + r;
        if (nx < 0 || nx >= 10 || ny >= 16) return true;
        if (ny >= 0 && board[ny][nx]) return true;
      }
    }
    return false;
  };

  // Unified Hardware Button Input Handler (works for mouse click, touch, AND keyboard)
  const triggerControl = useCallback(
    (btn) => {
      setPressedBtn(btn);
      setTimeout(() => setPressedBtn((cur) => (cur === btn ? null : cur)), 110);

      if (!isZoomed) {
        onZoomIn();
        return;
      }

      if (mode === "idle") {
        setMode("menu");
        sfx("boot");
        return;
      }

      if (mode === "menu") {
        if (btn === "up") {
          setMenuIdx((i) => (i - 1 + GAMES.length) % GAMES.length);
          sfx("move");
        } else if (btn === "down") {
          setMenuIdx((i) => (i + 1) % GAMES.length);
          sfx("move");
        } else if (btn === "a" || btn === "start") {
          startGame(GAMES[menuIdx].id);
        } else if (btn === "select") {
          setGbSound((s) => !s);
        }
        return;
      }

      if (mode === "gameover") {
        if (btn === "start" || btn === "a") {
          startGame(activeGame);
        } else if (btn === "select" || btn === "b") {
          setMode("menu");
          sfx("move");
        }
        return;
      }

      if (btn === "select") {
        setMode("menu");
        sfx("move");
        return;
      }

      const st = stateRef.current;
      if (!st || mode !== "playing") return;

      if (st.kind === "tetris") {
        const { board, piece } = st;
        if (btn === "left") {
          if (!tetrisCollides(board, piece.shape, piece.x - 1, piece.y)) {
            piece.x -= 1;
            sfx("move");
          }
        } else if (btn === "right") {
          if (!tetrisCollides(board, piece.shape, piece.x + 1, piece.y)) {
            piece.x += 1;
            sfx("move");
          }
        } else if (btn === "a" || btn === "up") {
          const rot = rotateMatrix(piece.shape);
          if (!tetrisCollides(board, rot, piece.x, piece.y)) {
            piece.shape = rot;
            sfx("rotate");
          } else if (!tetrisCollides(board, rot, piece.x - 1, piece.y)) {
            piece.x -= 1;
            piece.shape = rot;
            sfx("rotate");
          } else if (!tetrisCollides(board, rot, piece.x + 1, piece.y)) {
            piece.x += 1;
            piece.shape = rot;
            sfx("rotate");
          }
        } else if (btn === "down") {
          if (!tetrisCollides(board, piece.shape, piece.x, piece.y + 1)) {
            piece.y += 1;
            sfx("move");
          }
        } else if (btn === "b") {
          while (!tetrisCollides(board, piece.shape, piece.x, piece.y + 1)) {
            piece.y += 1;
          }
          st.tickAt = 0;
          sfx("hit");
        } else if (btn === "start") {
          startGame("tetris");
        }
      } else if (st.kind === "snake") {
        const d = st.dir;
        if (btn === "up" && d.y === 0) {
          st.nextDir = { x: 0, y: -1 };
          sfx("move");
        } else if (btn === "down" && d.y === 0) {
          st.nextDir = { x: 0, y: 1 };
          sfx("move");
        } else if (btn === "left" && d.x === 0) {
          st.nextDir = { x: -1, y: 0 };
          sfx("move");
        } else if (btn === "right" && d.x === 0) {
          st.nextDir = { x: 1, y: 0 };
          sfx("move");
        } else if (btn === "start") {
          startGame("snake");
        }
      } else if (st.kind === "invaders") {
        if (btn === "left") {
          st.playerX = Math.max(12, st.playerX - 10);
        } else if (btn === "right") {
          st.playerX = Math.min(148, st.playerX + 10);
        } else if (btn === "a" || btn === "up" || btn === "b") {
          if (st.bullets.length < 3) {
            st.bullets.push({ x: st.playerX, y: 124 });
            sfx("shoot");
          }
        } else if (btn === "start") {
          startGame("invaders");
        }
      }
    },
    [isZoomed, onZoomIn, mode, menuIdx, activeGame, startGame, sfx]
  );

  // Keyboard bindings when zoomed into Game Boy
  useEffect(() => {
    if (!isZoomed) return;
    const onKeyDown = (e) => {
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
      const keyMap = {
        ArrowUp: "up",
        w: "up",
        W: "up",
        ArrowDown: "down",
        s: "down",
        S: "down",
        ArrowLeft: "left",
        a: "left",
        A: "left",
        ArrowRight: "right",
        d: "right",
        D: "right",
        z: "a",
        Z: "a",
        " ": "a",
        x: "b",
        X: "b",
        Enter: "start",
        Backspace: "select",
        Shift: "select"
      };
      const btn = keyMap[e.key];
      if (btn) {
        if (
          e.repeat &&
          stateRef.current?.kind === "tetris" &&
          (btn === "a" || btn === "up" || btn === "b")
        ) {
          return;
        }
        e.preventDefault();
        triggerControl(btn);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isZoomed, triggerControl]);

  // Main 160x144 Olive-Green DMG-01 LCD Rendering & Game Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let rafId = 0;

    const draw = (ts) => {
      ctx.fillStyle = DMG.lightest;
      ctx.fillRect(0, 0, 160, 144);

      if (mode === "idle") {
        // Subtle standby Game Boy welcome splash even before zooming in
        ctx.fillStyle = DMG.darkest;
        ctx.fillRect(14, 48, 132, 2);
        ctx.fillRect(14, 92, 132, 2);
        ctx.font = "bold 13px monospace";
        ctx.textAlign = "center";
        ctx.fillText("GAME BOY", 80, 68);
        ctx.fillStyle = DMG.dark;
        ctx.font = "bold 8px monospace";
        ctx.fillText("CLICK TO PLAY", 80, 84);
        rafId = requestAnimationFrame(draw);
        return;
      }

      if (mode === "menu") {
        ctx.fillStyle = DMG.darkest;
        ctx.fillRect(0, 0, 160, 19);
        ctx.fillStyle = DMG.lightest;
        ctx.font = "bold 10px monospace";
        ctx.textAlign = "center";
        ctx.fillText("DMG-01 ARCADE", 80, 13);

        GAMES.forEach((g, idx) => {
          const y = 32 + idx * 27;
          const active = idx === menuIdx;
          if (active) {
            ctx.fillStyle = DMG.darkest;
            ctx.fillRect(12, y - 4, 136, 22);
          } else {
            ctx.fillStyle = DMG.light;
            ctx.fillRect(12, y - 4, 136, 22);
          }
          ctx.fillStyle = active ? DMG.lightest : DMG.darkest;
          ctx.textAlign = "left";
          ctx.font = "bold 10px monospace";
          ctx.fillText(`${active ? ">" : " "} ${g.title}`, 18, y + 7);
          ctx.font = "7px monospace";
          ctx.textAlign = "right";
          ctx.fillText(g.sub, 142, y + 7);
        });

        ctx.fillStyle = DMG.dark;
        ctx.textAlign = "center";
        ctx.font = "bold 8px monospace";
        ctx.fillText(`HI:${String(highScore).padStart(4, "0")}  SFX:${effectiveSound ? "ON" : "OFF"}`, 80, 122);
        ctx.fillStyle = DMG.darkest;
        ctx.fillText("PRESS A / START", 80, 136);
        rafId = requestAnimationFrame(draw);
        return;
      }

      const st = stateRef.current;
      if (mode === "playing" && st) {
        if (!st.tickAt) st.tickAt = ts;

        if (st.kind === "tetris") {
          if (ts - st.tickAt >= st.interval) {
            st.tickAt = ts;
            const { board, piece } = st;
            if (!tetrisCollides(board, piece.shape, piece.x, piece.y + 1)) {
              piece.y += 1;
            } else {
              // Lock piece
              for (let r = 0; r < piece.shape.length; r++) {
                for (let c = 0; c < piece.shape[0].length; c++) {
                  if (piece.shape[r][c] && piece.y + r >= 0) {
                    board[piece.y + r][piece.x + c] = 1;
                  }
                }
              }
              // Clear lines
              let cleared = 0;
              for (let r = st.rows - 1; r >= 0; r--) {
                if (board[r].every((v) => v === 1)) {
                  board.splice(r, 1);
                  board.unshift(Array(st.cols).fill(0));
                  cleared++;
                  r++;
                }
              }
              if (cleared > 0) {
                st.lines += cleared;
                st.score += cleared * cleared * 100;
                st.interval = Math.max(150, 460 - st.lines * 14);
                setScore(st.score);
                setHighScore((h) => Math.max(h, st.score));
                sfx("score");
              } else {
                st.score += 10;
                setScore(st.score);
                setHighScore((h) => Math.max(h, st.score));
              }
              const next = st.nextShape;
              st.nextShape = TETROMINOES[Math.floor(Math.random() * TETROMINOES.length)];
              st.piece = { shape: next, x: Math.floor((st.cols - next[0].length) / 2), y: 0 };
              if (tetrisCollides(board, st.piece.shape, st.piece.x, st.piece.y)) {
                setMode("gameover");
                sfx("gameover");
              }
            }
          }

          // Draw Tetris Well
          const cell = 8;
          const ox = 16;
          const oy = 8;
          ctx.strokeStyle = DMG.darkest;
          ctx.lineWidth = 2;
          ctx.strokeRect(ox - 2, oy - 2, st.cols * cell + 4, st.rows * cell + 4);
          ctx.fillStyle = DMG.light;
          ctx.fillRect(ox, oy, st.cols * cell, st.rows * cell);

          for (let r = 0; r < st.rows; r++) {
            for (let c = 0; c < st.cols; c++) {
              if (st.board[r][c]) {
                ctx.fillStyle = DMG.darkest;
                ctx.fillRect(ox + c * cell + 1, oy + r * cell + 1, cell - 2, cell - 2);
                ctx.fillStyle = DMG.dark;
                ctx.fillRect(ox + c * cell + 2, oy + r * cell + 2, cell - 4, cell - 4);
              }
            }
          }
          // Active piece
          for (let r = 0; r < st.piece.shape.length; r++) {
            for (let c = 0; c < st.piece.shape[0].length; c++) {
              if (st.piece.shape[r][c]) {
                ctx.fillStyle = DMG.darkest;
                ctx.fillRect(
                  ox + (st.piece.x + c) * cell + 1,
                  oy + (st.piece.y + r) * cell + 1,
                  cell - 2,
                  cell - 2
                );
              }
            }
          }

          // HUD Sidebar
          ctx.fillStyle = DMG.darkest;
          ctx.textAlign = "left";
          ctx.font = "bold 8px monospace";
          ctx.fillText("SCORE", 104, 20);
          ctx.fillText(String(st.score).padStart(5, "0"), 104, 31);
          ctx.fillText("LINES", 104, 48);
          ctx.fillText(String(st.lines).padStart(3, "0"), 104, 59);
          ctx.fillText("NEXT", 104, 78);
          ctx.strokeRect(104, 83, 42, 30);
          for (let r = 0; r < st.nextShape.length; r++) {
            for (let c = 0; c < st.nextShape[0].length; c++) {
              if (st.nextShape[r][c]) {
                ctx.fillRect(110 + c * 7, 89 + r * 7, 6, 6);
              }
            }
          }
          ctx.fillStyle = DMG.dark;
          ctx.font = "7px monospace";
          ctx.fillText("SEL:MENU", 104, 134);
        } else if (st.kind === "snake") {
          if (ts - st.tickAt >= st.interval) {
            st.tickAt = ts;
            st.dir = st.nextDir;
            const head = {
              x: st.snake[0].x + st.dir.x,
              y: st.snake[0].y + st.dir.y
            };
            const hitWall = head.x < 0 || head.x >= st.cols || head.y < 0 || head.y >= st.rows;
            const hitSelf = st.snake.some((s) => s.x === head.x && s.y === head.y);
            if (hitWall || hitSelf) {
              setMode("gameover");
              sfx("gameover");
            } else {
              st.snake.unshift(head);
              if (head.x === st.food.x && head.y === st.food.y) {
                st.score += 20;
                st.interval = Math.max(85, st.interval - 4);
                setScore(st.score);
                setHighScore((h) => Math.max(h, st.score));
                sfx("score");
                let fx = 0;
                let fy = 0;
                do {
                  fx = Math.floor(Math.random() * st.cols);
                  fy = Math.floor(Math.random() * st.rows);
                } while (st.snake.some((s) => s.x === fx && s.y === fy));
                st.food = { x: fx, y: fy };
              } else {
                st.snake.pop();
              }
            }
          }

          // HUD Header
          ctx.fillStyle = DMG.darkest;
          ctx.fillRect(0, 0, 160, 16);
          ctx.fillStyle = DMG.lightest;
          ctx.font = "bold 8px monospace";
          ctx.textAlign = "left";
          ctx.fillText(`SERPENT  SCORE:${st.score}`, 6, 11);

          const cell = 9;
          const ox = 8;
          const oy = 17;
          ctx.strokeStyle = DMG.darkest;
          ctx.lineWidth = 2;
          ctx.strokeRect(ox - 1, oy - 1, st.cols * cell + 2, st.rows * cell + 2);
          ctx.fillStyle = DMG.light;
          ctx.fillRect(ox, oy, st.cols * cell, st.rows * cell);

          // Food
          ctx.fillStyle = DMG.darkest;
          ctx.fillRect(ox + st.food.x * cell + 2, oy + st.food.y * cell + 2, cell - 4, cell - 4);
          // Snake
          st.snake.forEach((seg, idx) => {
            ctx.fillStyle = idx === 0 ? DMG.darkest : DMG.dark;
            ctx.fillRect(ox + seg.x * cell + 1, oy + seg.y * cell + 1, cell - 2, cell - 2);
          });
        } else if (st.kind === "invaders") {
          if (ts - st.tickAt >= 48) {
            st.tickAt = ts;
            // Move player bullets
            st.bullets.forEach((b) => {
              b.y -= 4;
            });
            st.bullets = st.bullets.filter((b) => b.y > 14);

            // Move aliens
            const aliveAliens = st.aliens.filter((a) => a.alive);
            if (aliveAliens.length === 0) {
              st.wave += 1;
              for (let r = 0; r < 3; r++) {
                for (let c = 0; c < 5; c++) {
                  st.aliens.push({ x: 16 + c * 22, y: 18 + r * 14, alive: true, row: r });
                }
              }
              sfx("score");
            } else {
              let edgeHit = false;
              aliveAliens.forEach((a) => {
                a.x += st.alienDir * (0.65 + st.wave * 0.12);
                if (a.x > 144 || a.x < 10) edgeHit = true;
              });
              if (edgeHit) {
                st.alienDir *= -1;
                aliveAliens.forEach((a) => {
                  a.y += 5;
                  if (a.y >= 118) {
                    setMode("gameover");
                    sfx("gameover");
                  }
                });
              }

              // Enemy occasional fire
              if (Math.random() < 0.045 && st.enemyBullets.length < 3) {
                const shooter = aliveAliens[Math.floor(Math.random() * aliveAliens.length)];
                st.enemyBullets.push({ x: shooter.x + 4, y: shooter.y + 8 });
              }
            }

            // Bullet vs Alien collisions
            st.bullets.forEach((b) => {
              st.aliens.forEach((a) => {
                if (a.alive && Math.abs(b.x - (a.x + 5)) < 7 && Math.abs(b.y - (a.y + 4)) < 6) {
                  a.alive = false;
                  b.y = -20;
                  st.score += 30;
                  setScore(st.score);
                  setHighScore((h) => Math.max(h, st.score));
                  sfx("hit");
                }
              });
            });

            // Enemy bullet vs Player
            st.enemyBullets.forEach((eb) => {
              eb.y += 2.6;
              if (Math.abs(eb.x - st.playerX) < 7 && Math.abs(eb.y - 129) < 5) {
                setMode("gameover");
                sfx("gameover");
              }
            });
            st.enemyBullets = st.enemyBullets.filter((eb) => eb.y < 144);
          }

          // HUD
          ctx.fillStyle = DMG.darkest;
          ctx.fillRect(0, 0, 160, 14);
          ctx.fillStyle = DMG.lightest;
          ctx.font = "bold 8px monospace";
          ctx.textAlign = "left";
          ctx.fillText(`WAVE:${st.wave}  SCR:${st.score}`, 6, 10);

          // Aliens
          st.aliens.forEach((a) => {
            if (!a.alive) return;
            ctx.fillStyle = a.row === 0 ? DMG.darkest : DMG.dark;
            ctx.fillRect(a.x, a.y, 10, 6);
            ctx.fillStyle = DMG.lightest;
            ctx.fillRect(a.x + 2, a.y + 2, 2, 2);
            ctx.fillRect(a.x + 6, a.y + 2, 2, 2);
          });

          // Player cannon
          ctx.fillStyle = DMG.darkest;
          ctx.fillRect(st.playerX - 6, 128, 12, 5);
          ctx.fillRect(st.playerX - 2, 124, 4, 4);

          // Bullets
          st.bullets.forEach((b) => ctx.fillRect(b.x - 1, b.y - 3, 2, 5));
          ctx.fillStyle = DMG.dark;
          st.enemyBullets.forEach((eb) => ctx.fillRect(eb.x - 1, eb.y, 2, 5));
        }
      }

      if (mode === "gameover") {
        ctx.fillStyle = DMG.darkest;
        ctx.fillRect(16, 36, 128, 72);
        ctx.fillStyle = DMG.lightest;
        ctx.font = "bold 12px monospace";
        ctx.textAlign = "center";
        ctx.fillText("GAME OVER", 80, 58);
        ctx.font = "bold 9px monospace";
        ctx.fillText(`SCORE: ${score}`, 80, 75);
        ctx.fillText("START: RETRY", 80, 91);
        ctx.font = "7px monospace";
        ctx.fillText("SELECT: CARTRIDGES", 80, 102);
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [mode, menuIdx, score, highScore, effectiveSound, sfx]);

  const k = Math.max(0.5, scaleK || 1);

  return (
    <div
      style={{
        left: "14.4%",
        top: "43.6%",
        width: "7.3%",
        aspectRatio: "90 / 158",
        filter: nightLamp
          ? "brightness(0.84) sepia(0.18) drop-shadow(-4px 6px 10px rgba(0, 0, 0, 0.72))"
          : "brightness(0.95) drop-shadow(-4px 5px 8px rgba(24, 16, 8, 0.42))"
      }}
      onClick={(e) => {
        e.stopPropagation();
        if (!isZoomed) onZoomIn();
      }}
      className={`pointer-events-auto absolute z-20 transition-all duration-700 ease-in-out select-none ${
        isZoomed ? "cursor-default" : "cursor-pointer"
      }`}
    >
      {/* Subtle Hover & Discovery Prompt Above Game Boy in Room View */}
      {!isZoomed && (
        <div
          aria-hidden="true"
          style={{
            left: "50%",
            top: "-18%"
          }}
          className="click-hint-bob pointer-events-none absolute -translate-x-1/2 flex flex-col items-center gap-[1px]"
        >
          <span className="rounded-[2px] border border-[#f4f4f5]/75 bg-[#070709]/92 px-1.5 py-[1px] font-chivo text-[8.5px] leading-tight font-medium tracking-wide whitespace-nowrap text-[#f4f4f5]">
            Play Game
          </span>
          <svg
            viewBox="0 0 10 6"
            width="8"
            height="5"
            aria-hidden="true"
            className="text-[#f4f4f5] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]"
          >
            <path d="M1 1 L5 5 L9 1 Z" fill="currentColor" />
          </svg>
        </div>
      )}

      {/* Angled Dark Walnut Tabletop Display Stand Holding the Game Boy */}
      <div
        aria-hidden="true"
        style={{
          left: "-6%",
          right: "-6%",
          bottom: "-3.5%",
          height: "24%",
          background:
            "linear-gradient(180deg, #2d2119 0%, #1c140f 65%, #120d09 100%)",
          clipPath: "polygon(8% 0%, 92% 0%, 100% 100%, 0% 100%)",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255,255,255,0.12)"
        }}
        className="pointer-events-none absolute z-0 rounded-b-[4px]"
      />
      {/* Front Stand Holding Lip */}
      <div
        aria-hidden="true"
        style={{
          left: "4%",
          right: "4%",
          bottom: "-1.5%",
          height: "5.2%",
          background: "linear-gradient(180deg, #3c2b20 0%, #241912 100%)",
          boxShadow: "0 2px 4px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.18)"
        }}
        className="pointer-events-none absolute z-20 rounded-[2px]"
      />

      {/* Authentic 1989 Nintendo Game Boy DMG-01 Body */}
      <div
        style={{
          background:
            "linear-gradient(135deg, #dfdacb 0%, #d1cbb9 45%, #bfb8a5 100%)",
          borderRadius: "4% 4% 16% 4% / 3% 3% 11% 3%",
          boxShadow:
            "inset 1.5px 1.5px 2px rgba(255,255,255,0.65), inset -2px -2px 4px rgba(0,0,0,0.28), 0 3px 10px rgba(0,0,0,0.45)"
        }}
        className="relative z-10 h-[96%] w-full overflow-hidden border border-[#968f7c]/70"
      >
        {/* Top Groove Seam & Ridge */}
        <div
          aria-hidden="true"
          style={{
            top: "4.6%",
            left: 0,
            right: 0,
            height: "1.2%",
            background: "linear-gradient(180deg, rgba(0,0,0,0.22), rgba(255,255,255,0.35))"
          }}
          className="absolute"
        />
        <div
          aria-hidden="true"
          style={{
            top: 0,
            left: "9%",
            width: "1.4%",
            height: "4.8%",
            background: "rgba(0,0,0,0.18)"
          }}
          className="absolute"
        />
        <div
          aria-hidden="true"
          style={{
            top: 0,
            right: "9%",
            width: "1.4%",
            height: "4.8%",
            background: "rgba(0,0,0,0.18)"
          }}
          className="absolute"
        />

        {/* Dark Grey Inner LCD Display Bezel */}
        <div
          style={{
            top: "8.2%",
            left: "7.8%",
            right: "7.8%",
            height: "41.8%",
            background: "linear-gradient(145deg, #646572 0%, #4b4c57 100%)",
            borderRadius: "4% 4% 16% 4% / 5% 5% 18% 5%",
            boxShadow:
              "inset 0 1px 2px rgba(255,255,255,0.25), inset 0 -1px 2px rgba(0,0,0,0.5), 0 1px 2px rgba(0,0,0,0.25)"
          }}
          className="absolute"
        >
          {/* Decorative Magenta & Navy Header Stripes */}
          <div
            aria-hidden="true"
            style={{ top: "4.8%", left: "5%", right: "5%", height: "5.5%" }}
            className="absolute flex items-center justify-between gap-[2px]"
          >
            <span className="h-[1px] flex-1 bg-[#7d244f]" />
            <span
              style={{ fontSize: `${Math.max(2.6, k * 2.4)}px` }}
              className="font-sans leading-none tracking-[0.04em] whitespace-nowrap text-[#d4d4dc]/80 uppercase"
            >
              DOT MATRIX WITH STEREO SOUND
            </span>
            <span className="h-[1px] flex-1 bg-[#252754]" />
          </div>

          {/* Red Battery LED */}
          <div
            aria-hidden="true"
            style={{ left: "8.2%", top: "41%" }}
            className="absolute flex -translate-x-1/2 flex-col items-center gap-[1px]"
          >
            <span
              style={{
                width: `${Math.max(2.5, k * 2.4)}px`,
                height: `${Math.max(2.5, k * 2.4)}px`,
                background: isZoomed ? "#ef4444" : "#5e2121",
                boxShadow: isZoomed ? "0 0 5px #ef4444" : "none"
              }}
              className="block rounded-full transition-all duration-300"
            />
            <span
              style={{ fontSize: `${Math.max(2.2, k * 2)}px` }}
              className="font-sans leading-none tracking-tighter text-[#c7c7d1]/75"
            >
              BATTERY
            </span>
          </div>

          {/* Real Live 160x144 Olive-Green DMG-01 Dot-Matrix LCD Screen */}
          <div
            style={{
              left: "16.5%",
              right: "14.5%",
              top: "14.5%",
              bottom: "11.5%",
              backgroundColor: DMG.lightest,
              boxShadow:
                "inset 0 2px 5px rgba(15, 56, 15, 0.55), inset 1px 1px 2px rgba(0,0,0,0.4)"
            }}
            className="absolute overflow-hidden rounded-[2px]"
          >
            <canvas
              ref={canvasRef}
              width={160}
              height={144}
              style={{ imageRendering: "pixelated" }}
              className="h-full w-full"
            />
            {/* Authentic LCD Pixel Matrix Grid + Soft Glass Specular */}
            <div
              aria-hidden="true"
              style={{
                background:
                  "repeating-linear-gradient(0deg, rgba(15,56,15,0.08) 0 1px, transparent 1px 2px), repeating-linear-gradient(90deg, rgba(15,56,15,0.08) 0 1px, transparent 1px 2px)"
              }}
              className="pointer-events-none absolute inset-0"
            />
            <div
              aria-hidden="true"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.16) 0%, transparent 45%)"
              }}
              className="pointer-events-none absolute inset-0"
            />
          </div>
        </div>

        {/* Classic Navy Nintendo GAME BOY Wordmark */}
        <div
          aria-hidden="true"
          style={{
            top: "51.5%",
            left: "8.2%",
            fontSize: `${Math.max(4, k * 3.8)}px`
          }}
          className="pointer-events-none absolute flex items-baseline gap-[2px] leading-none font-bold tracking-tight whitespace-nowrap text-[#242868]"
        >
          <span style={{ fontSize: "0.72em", letterSpacing: "0.02em" }}>Nintendo</span>
          <span className="italic">GAME BOY</span>
          <span style={{ fontSize: "0.45em" }}>TM</span>
        </div>

        {/* Physical Working Black Cross D-Pad (Left Side) */}
        <div
          style={{
            left: "9.5%",
            top: "61.5%",
            width: "28%",
            aspectRatio: "1 / 1"
          }}
          className="absolute"
        >
          {/* Horizontal Arm */}
          <div
            style={{
              left: 0,
              right: 0,
              top: "33%",
              height: "34%",
              background: "linear-gradient(180deg, #2b2c32 0%, #16171b 100%)",
              boxShadow: "0 2px 3px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.18)"
            }}
            className="absolute rounded-[2px]"
          />
          {/* Vertical Arm */}
          <div
            style={{
              top: 0,
              bottom: 0,
              left: "33%",
              width: "34%",
              background: "linear-gradient(90deg, #2b2c32 0%, #16171b 100%)",
              boxShadow: "0 2px 3px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.18)"
            }}
            className="absolute rounded-[2px]"
          />
          {/* Center Thumb Dimple */}
          <div
            aria-hidden="true"
            style={{
              left: "37%",
              top: "37%",
              width: "26%",
              height: "26%",
              background: "radial-gradient(circle, #101114 0%, #24252b 100%)"
            }}
            className="pointer-events-none absolute rounded-full"
          />

          {/* Interactive Clickable D-Pad Directions */}
          <button
            type="button"
            aria-label="D-Pad Up"
            onClick={(e) => {
              e.stopPropagation();
              triggerControl("up");
            }}
            style={{
              left: "31%",
              top: 0,
              width: "38%",
              height: "36%",
              background: pressedBtn === "up" ? "rgba(255,255,255,0.18)" : "transparent"
            }}
            className="absolute cursor-pointer rounded-t-[2px]"
          />
          <button
            type="button"
            aria-label="D-Pad Down"
            onClick={(e) => {
              e.stopPropagation();
              triggerControl("down");
            }}
            style={{
              left: "31%",
              bottom: 0,
              width: "38%",
              height: "36%",
              background: pressedBtn === "down" ? "rgba(255,255,255,0.18)" : "transparent"
            }}
            className="absolute cursor-pointer rounded-b-[2px]"
          />
          <button
            type="button"
            aria-label="D-Pad Left"
            onClick={(e) => {
              e.stopPropagation();
              triggerControl("left");
            }}
            style={{
              left: 0,
              top: "31%",
              width: "36%",
              height: "38%",
              background: pressedBtn === "left" ? "rgba(255,255,255,0.18)" : "transparent"
            }}
            className="absolute cursor-pointer rounded-l-[2px]"
          />
          <button
            type="button"
            aria-label="D-Pad Right"
            onClick={(e) => {
              e.stopPropagation();
              triggerControl("right");
            }}
            style={{
              right: 0,
              top: "31%",
              width: "36%",
              height: "38%",
              background: pressedBtn === "right" ? "rgba(255,255,255,0.18)" : "transparent"
            }}
            className="absolute cursor-pointer rounded-r-[2px]"
          />
        </div>

        {/* Physical Working Magenta B & A Buttons (Right Side) */}
        <div
          style={{
            right: "7.5%",
            top: "61.5%",
            width: "31%",
            height: "15.5%"
          }}
          className="absolute"
        >
          {/* B Button */}
          <button
            type="button"
            aria-label="Game Boy B Button"
            onClick={(e) => {
              e.stopPropagation();
              triggerControl("b");
            }}
            style={{
              left: "4%",
              bottom: "12%",
              width: "40%",
              aspectRatio: "1 / 1",
              background:
                "radial-gradient(circle at 35% 30%, #c63b72 0%, #992252 62%, #6d1438 100%)",
              transform: pressedBtn === "b" ? "scale(0.92)" : "scale(1)",
              boxShadow:
                pressedBtn === "b"
                  ? "inset 0 2px 3px rgba(0,0,0,0.6)"
                  : "0 2px 3px rgba(0,0,0,0.45), inset 0 1px 1px rgba(255,255,255,0.35)"
            }}
            className="absolute cursor-pointer rounded-full transition-transform duration-75"
          />
          <span
            aria-hidden="true"
            style={{
              left: "16%",
              bottom: "-26%",
              fontSize: `${Math.max(3, k * 2.8)}px`,
              transform: "rotate(-24deg)"
            }}
            className="pointer-events-none absolute font-sans font-bold text-[#242868]"
          >
            B
          </span>

          {/* A Button */}
          <button
            type="button"
            aria-label="Game Boy A Button"
            onClick={(e) => {
              e.stopPropagation();
              triggerControl("a");
            }}
            style={{
              right: "4%",
              top: "8%",
              width: "40%",
              aspectRatio: "1 / 1",
              background:
                "radial-gradient(circle at 35% 30%, #c63b72 0%, #992252 62%, #6d1438 100%)",
              transform: pressedBtn === "a" ? "scale(0.92)" : "scale(1)",
              boxShadow:
                pressedBtn === "a"
                  ? "inset 0 2px 3px rgba(0,0,0,0.6)"
                  : "0 2px 3px rgba(0,0,0,0.45), inset 0 1px 1px rgba(255,255,255,0.35)"
            }}
            className="absolute cursor-pointer rounded-full transition-transform duration-75"
          />
          <span
            aria-hidden="true"
            style={{
              right: "14%",
              top: "68%",
              fontSize: `${Math.max(3, k * 2.8)}px`,
              transform: "rotate(-24deg)"
            }}
            className="pointer-events-none absolute font-sans font-bold text-[#242868]"
          >
            A
          </span>
        </div>

        {/* Tilted SELECT & START Rubberized Pills */}
        <div
          style={{
            left: "30.5%",
            top: "80.5%",
            width: "39%",
            height: "7%"
          }}
          className="absolute flex items-center justify-between"
        >
          <div className="relative h-full w-[42%]" style={{ transform: "rotate(-25deg)" }}>
            <button
              type="button"
              aria-label="Game Boy SELECT"
              onClick={(e) => {
                e.stopPropagation();
                triggerControl("select");
              }}
              style={{
                background: "linear-gradient(180deg, #9898a2 0%, #6f6f79 100%)",
                transform: pressedBtn === "select" ? "scale(0.94)" : "scale(1)",
                boxShadow: "0 1px 2px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.35)"
              }}
              className="h-[46%] w-full cursor-pointer rounded-full"
            />
            <span
              aria-hidden="true"
              style={{ fontSize: `${Math.max(2.3, k * 2.1)}px` }}
              className="pointer-events-none mt-[1px] block text-center font-sans font-bold tracking-tighter text-[#242868]"
            >
              SELECT
            </span>
          </div>

          <div className="relative h-full w-[42%]" style={{ transform: "rotate(-25deg)" }}>
            <button
              type="button"
              aria-label="Game Boy START"
              onClick={(e) => {
                e.stopPropagation();
                triggerControl("start");
              }}
              style={{
                background: "linear-gradient(180deg, #9898a2 0%, #6f6f79 100%)",
                transform: pressedBtn === "start" ? "scale(0.94)" : "scale(1)",
                boxShadow: "0 1px 2px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.35)"
              }}
              className="h-[46%] w-full cursor-pointer rounded-full"
            />
            <span
              aria-hidden="true"
              style={{ fontSize: `${Math.max(2.3, k * 2.1)}px` }}
              className="pointer-events-none mt-[1px] block text-center font-sans font-bold tracking-tighter text-[#242868]"
            >
              START
            </span>
          </div>
        </div>

        {/* Diagonal Recessed Speaker Grille Slits (Bottom-Right) */}
        <div
          aria-hidden="true"
          style={{
            right: "7%",
            bottom: "4.5%",
            width: "22%",
            height: "10.5%",
            transform: "rotate(-28deg)"
          }}
          className="pointer-events-none absolute flex items-center justify-between gap-[6%]"
        >
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <span
              key={i}
              style={{
                background:
                  "linear-gradient(90deg, rgba(0,0,0,0.48) 0%, rgba(160,154,136,0.6) 100%)"
              }}
              className="h-full flex-1 rounded-full"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
