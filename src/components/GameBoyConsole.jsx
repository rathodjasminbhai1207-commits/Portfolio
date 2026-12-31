import React, { useCallback, useEffect, useRef, useState } from "react";

/**
 * Shared Web Audio DMG-01 8-bit square/sawtooth chiptune synth for Game Boy sound effects.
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
    // Ignore autoplay restrictions
  }
}

const DMG = {
  lightest: "#9bbc0f",
  light: "#8bac0f",
  dark: "#306230",
  darkest: "#0f380f"
};

const GAMES = [
  { id: "tetris", title: "BRICK DROP", sub: "PUZZLE" },
  { id: "snake", title: "SERPENT 89", sub: "ARCADE" },
  { id: "invaders", title: "STAR GUARD", sub: "SHOOTER" }
];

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
 * Razor-sharp photorealistic HD Nintendo Game Boy DMG-01 sprite (`/retro-pc/gameboy-hd.png`, 579x997)
 * placed at realistic small tabletop size on the left side of the monitor with pixel-locked LCD & buttons.
 */
export default function GameBoyConsole({
  isZoomed,
  nightLamp,
  soundEnabled,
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
          tickAt: 0
        };
      }
      setMode("playing");
      sfx("boot");
    },
    [sfx]
  );

  useEffect(() => {
    if (isZoomed && mode === "idle") {
      setMode("menu");
      sfx("boot");
    }
  }, [isZoomed, mode, sfx]);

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

  const triggerControl = useCallback(
    (btn) => {
      setPressedBtn(btn);
      setTimeout(() => setPressedBtn((cur) => (cur === btn ? null : cur)), 120);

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

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let rafId = 0;

    const draw = (ts) => {
      ctx.fillStyle = DMG.lightest;
      ctx.fillRect(0, 0, 160, 144);

      if (mode === "idle") {
        rafId = requestAnimationFrame(draw);
        return;
      }

      if (mode === "menu") {
        ctx.fillStyle = DMG.darkest;
        ctx.fillRect(0, 0, 160, 20);
        ctx.fillStyle = DMG.lightest;
        ctx.font = "bold 10px monospace";
        ctx.textAlign = "center";
        ctx.fillText("DMG-01 ARCADE", 80, 14);

        GAMES.forEach((g, idx) => {
          const y = 32 + idx * 27;
          const active = idx === menuIdx;
          ctx.fillStyle = active ? DMG.darkest : DMG.light;
          ctx.fillRect(10, y - 4, 140, 22);
          ctx.fillStyle = active ? DMG.lightest : DMG.darkest;
          ctx.textAlign = "left";
          ctx.font = "bold 10px monospace";
          ctx.fillText(`${active ? ">" : " "} ${g.title}`, 14, y + 7);
          ctx.font = "7px monospace";
          ctx.textAlign = "right";
          ctx.fillText(g.sub, 145, y + 7);
        });

        ctx.fillStyle = DMG.dark;
        ctx.textAlign = "center";
        ctx.font = "bold 8px monospace";
        ctx.fillText(
          `HI:${String(highScore).padStart(4, "0")} SFX:${effectiveSound ? "ON" : "OFF"}`,
          80,
          122
        );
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
              for (let r = 0; r < piece.shape.length; r++) {
                for (let c = 0; c < piece.shape[0].length; c++) {
                  if (piece.shape[r][c] && piece.y + r >= 0) {
                    board[piece.y + r][piece.x + c] = 1;
                  }
                }
              }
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

          ctx.fillStyle = DMG.darkest;
          ctx.fillRect(0, 0, 160, 16);
          ctx.fillStyle = DMG.lightest;
          ctx.font = "bold 8px monospace";
          ctx.textAlign = "left";
          ctx.fillText(`SERPENT  SCR:${st.score}`, 6, 11);

          const cell = 9;
          const ox = 8;
          const oy = 17;
          ctx.strokeStyle = DMG.darkest;
          ctx.lineWidth = 2;
          ctx.strokeRect(ox - 1, oy - 1, st.cols * cell + 2, st.rows * cell + 2);
          ctx.fillStyle = DMG.light;
          ctx.fillRect(ox, oy, st.cols * cell, st.rows * cell);

          ctx.fillStyle = DMG.darkest;
          ctx.fillRect(ox + st.food.x * cell + 2, oy + st.food.y * cell + 2, cell - 4, cell - 4);
          st.snake.forEach((seg, idx) => {
            ctx.fillStyle = idx === 0 ? DMG.darkest : DMG.dark;
            ctx.fillRect(ox + seg.x * cell + 1, oy + seg.y * cell + 1, cell - 2, cell - 2);
          });
        } else if (st.kind === "invaders") {
          if (ts - st.tickAt >= 48) {
            st.tickAt = ts;
            st.bullets.forEach((b) => {
              b.y -= 4;
            });
            st.bullets = st.bullets.filter((b) => b.y > 14);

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

              if (Math.random() < 0.045 && st.enemyBullets.length < 3) {
                const shooter = aliveAliens[Math.floor(Math.random() * aliveAliens.length)];
                st.enemyBullets.push({ x: shooter.x + 4, y: shooter.y + 8 });
              }
            }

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

            st.enemyBullets.forEach((eb) => {
              eb.y += 2.6;
              if (Math.abs(eb.x - st.playerX) < 7 && Math.abs(eb.y - 129) < 5) {
                setMode("gameover");
                sfx("gameover");
              }
            });
            st.enemyBullets = st.enemyBullets.filter((eb) => eb.y < 144);
          }

          ctx.fillStyle = DMG.darkest;
          ctx.fillRect(0, 0, 160, 14);
          ctx.fillStyle = DMG.lightest;
          ctx.font = "bold 8px monospace";
          ctx.textAlign = "left";
          ctx.fillText(`WAVE:${st.wave} SCR:${st.score}`, 6, 10);

          st.aliens.forEach((a) => {
            if (!a.alive) return;
            ctx.fillStyle = a.row === 0 ? DMG.darkest : DMG.dark;
            ctx.fillRect(a.x, a.y, 10, 6);
            ctx.fillStyle = DMG.lightest;
            ctx.fillRect(a.x + 2, a.y + 2, 2, 2);
            ctx.fillRect(a.x + 6, a.y + 2, 2, 2);
          });

          ctx.fillStyle = DMG.darkest;
          ctx.fillRect(st.playerX - 6, 128, 12, 5);
          ctx.fillRect(st.playerX - 2, 124, 4, 4);

          st.bullets.forEach((b) => ctx.fillRect(b.x - 1, b.y - 3, 2, 5));
          ctx.fillStyle = DMG.dark;
          st.enemyBullets.forEach((eb) => ctx.fillRect(eb.x - 1, eb.y, 2, 5));
        }
      }

      if (mode === "gameover") {
        ctx.fillStyle = DMG.darkest;
        ctx.fillRect(14, 34, 132, 76);
        ctx.fillStyle = DMG.lightest;
        ctx.font = "bold 12px monospace";
        ctx.textAlign = "center";
        ctx.fillText("GAME OVER", 80, 56);
        ctx.font = "bold 9px monospace";
        ctx.fillText(`SCORE: ${score}`, 80, 73);
        ctx.fillText("START: RETRY", 80, 90);
        ctx.font = "7px monospace";
        ctx.fillText("SELECT: GAMES", 80, 102);
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [mode, menuIdx, score, highScore, effectiveSound, sfx]);

  return (
    <div
      style={{
        left: "22.2%",
        top: "70.056%",
        width: "4.95%",
        aspectRatio: "579 / 997"
      }}
      onClick={(e) => {
        e.stopPropagation();
        if (!isZoomed) onZoomIn();
      }}
      className={`pointer-events-auto absolute z-20 select-none ${
        isZoomed ? "cursor-default" : "cursor-pointer"
      }`}
    >
      {/* Subtle Hover / Room Discovery Prompt Above Game Boy */}
      {!isZoomed && (
        <div
          aria-hidden="true"
          style={{ left: "50%", top: "-22%" }}
          className="click-hint-bob pointer-events-none absolute flex -translate-x-1/2 flex-col items-center gap-[1px]"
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

      {/* Grounded Contact Shadow Under Display Stand on Walnut Desk */}
      <div
        aria-hidden="true"
        style={{
          left: "-4%",
          right: "-4%",
          bottom: "-3.5%",
          height: "6.5%",
          background: nightLamp
            ? "radial-gradient(ellipse at center, rgba(0,0,0,0.85) 0%, transparent 72%)"
            : "radial-gradient(ellipse at center, rgba(20,10,4,0.65) 0%, transparent 72%)",
          filter: "blur(3px)"
        }}
        className="pointer-events-none absolute transition-all duration-700"
      />

      {/* Razor-Sharp 579x997 Studio Photograph Sprite of Game Boy + Matte Black Stand */}
      <img
        src="/retro-pc/gameboy-hd.png"
        alt="Nintendo Game Boy DMG-01"
        draggable={false}
        style={{
          filter: nightLamp
            ? isZoomed
              ? "brightness(0.76) sepia(0.16) contrast(1.02) drop-shadow(-3px 4px 8px rgba(0,0,0,0.75))"
              : "brightness(0.52) sepia(0.24) contrast(1.02) drop-shadow(-3px 4px 8px rgba(0,0,0,0.78))"
            : "brightness(0.92) contrast(1.02) drop-shadow(-3px 4px 6px rgba(24,14,6,0.42))"
        }}
        className="h-full w-full transition-all duration-700 ease-in-out select-none"
      />

      {/* Glowing Red Battery LED Inside Dark Bezel */}
      <div
        aria-hidden="true"
        style={{
          left: "13.90%",
          top: "22.42%",
          width: "3.2%",
          aspectRatio: "1 / 1",
          background: isZoomed ? "#ef4444" : "transparent",
          boxShadow: isZoomed ? "0 0 6px #ef4444, 0 0 10px rgba(239,68,68,0.8)" : "none"
        }}
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300"
      />

      {/* Crisp Olive-Green 160x144 DMG-01 LCD Screen Fitted Pixel-Exact Into HD Bezel */}
      <div
        style={{
          left: "25.22%",
          top: "13.94%",
          width: "51.30%",
          height: "26.78%",
          opacity: isZoomed || mode !== "idle" ? 1 : 0,
          filter: nightLamp ? "brightness(0.84) sepia(0.12)" : "brightness(0.96)",
          boxShadow: "inset 0 2px 5px rgba(15, 56, 15, 0.55)"
        }}
        className="pointer-events-none absolute overflow-hidden rounded-[2px] transition-opacity duration-300"
      >
        <canvas
          ref={canvasRef}
          width={160}
          height={144}
          style={{ imageRendering: "pixelated" }}
          className="h-full w-full"
        />
        <div
          aria-hidden="true"
          style={{
            background:
              "repeating-linear-gradient(0deg, rgba(15,56,15,0.08) 0 1px, transparent 1px 2px), repeating-linear-gradient(90deg, rgba(15,56,15,0.08) 0 1px, transparent 1px 2px)"
          }}
          className="absolute inset-0"
        />
        <div
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.14) 0%, transparent 48%)"
          }}
          className="absolute inset-0"
        />
      </div>

      {/* Physical Working Tactile Controls Mapped Pixel-Exact Over HD Game Boy Photo */}
      {isZoomed && (
        <>
          {/* D-Pad Cross Hitboxes */}
          <div
            style={{
              left: "7.94%",
              top: "58.07%",
              width: "25.22%",
              height: "13.94%"
            }}
            className="absolute"
          >
            {[
              { id: "up", label: "D-Pad Up", style: { left: "32%", top: "0%", width: "36%", height: "38%" } },
              { id: "down", label: "D-Pad Down", style: { left: "32%", bottom: "0%", width: "36%", height: "38%" } },
              { id: "left", label: "D-Pad Left", style: { left: "0%", top: "32%", width: "38%", height: "36%" } },
              { id: "right", label: "D-Pad Right", style: { right: "0%", top: "32%", width: "38%", height: "36%" } }
            ].map((btn) => (
              <button
                key={btn.id}
                type="button"
                aria-label={btn.label}
                onClick={(e) => {
                  e.stopPropagation();
                  triggerControl(btn.id);
                }}
                style={{
                  ...btn.style,
                  background: pressedBtn === btn.id ? "rgba(255,255,255,0.22)" : "transparent"
                }}
                className="pointer-events-auto absolute z-30 cursor-pointer rounded-[2px] transition-colors duration-75"
              />
            ))}
          </div>

          {/* Burgundy B & A Buttons */}
          {[
            { id: "b", label: "Game Boy B Button", left: "64.25%", top: "63.19%", width: "11.74%", height: "6.82%" },
            { id: "a", label: "Game Boy A Button", left: "80.66%", top: "58.78%", width: "11.92%", height: "6.72%" }
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              aria-label={btn.label}
              onClick={(e) => {
                e.stopPropagation();
                triggerControl(btn.id);
              }}
              style={{
                left: btn.left,
                top: btn.top,
                width: btn.width,
                height: btn.height,
                background: pressedBtn === btn.id ? "rgba(0,0,0,0.34)" : "transparent"
              }}
              className="pointer-events-auto absolute z-30 cursor-pointer rounded-full transition-colors duration-75"
            />
          ))}

          {/* Tilted SELECT & START Rubber Pills */}
          {[
            { id: "select", label: "Game Boy SELECT", left: "30.57%", top: "77.23%", width: "11.57%", height: "4.31%" },
            { id: "start", label: "Game Boy START", left: "47.67%", top: "77.23%", width: "11.40%", height: "4.31%" }
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              aria-label={btn.label}
              onClick={(e) => {
                e.stopPropagation();
                triggerControl(btn.id);
              }}
              style={{
                left: btn.left,
                top: btn.top,
                width: btn.width,
                height: btn.height,
                transform: "rotate(-28deg)",
                background: pressedBtn === btn.id ? "rgba(0,0,0,0.34)" : "transparent"
              }}
              className="pointer-events-auto absolute z-30 cursor-pointer rounded-full transition-colors duration-75"
            />
          ))}
        </>
      )}
    </div>
  );
}
