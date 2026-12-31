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
                            className={`cursor-none border px-2 py-1 text-[10px] font-bold uppercase ${active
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

function playArcadeTone(freqStart, freqEnd, dur = 0.08, type = "square", gainPeak = 0.045) {
    try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        if (!window.__jazzArcadeCtx || window.__jazzArcadeCtx.state === "closed") {
            window.__jazzArcadeCtx = new Ctx();
        }
        const ctx = window.__jazzArcadeCtx;
        if (ctx.state === "suspended") ctx.resume().catch(() => { });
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

const CONSOLE_PALETTES = {
  dmg: {
    label: "DMG GREEN",
    lightest: "#9bbc0f",
    light: "#8bac0f",
    dark: "#306230",
    darkest: "#0f380f"
  },
  mono: {
    label: "CRT MONO",
    lightest: "#f4f4f5",
    light: "#a1a1aa",
    dark: "#3f3f46",
    darkest: "#070709"
  }
};

const CONSOLE_GAMES = [
  { id: "tetris", title: "BRICK DROP", sub: "PUZZLE · TETROMINO" },
  { id: "snake", title: "SERPENT 89", sub: "ARCADE · SNAKE" },
  { id: "invaders", title: "STAR GUARD", sub: "SHOOTER · SPACE" },
  { id: "runner", title: "DEADLINE RUNNER", sub: "RUNNER · STUDIO" }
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

function playConsoleSfx(type = "blip") {
  if (type === "boot") {
    playArcadeTone(1046.5, 1046.5, 0.09, "square", 0.045);
    window.setTimeout(() => playArcadeTone(2093, 2093, 0.28, "square", 0.05), 85);
  } else if (type === "move") {
    playArcadeTone(520, 520, 0.035, "square", 0.025);
  } else if (type === "rotate") {
    playArcadeTone(660, 880, 0.06, "square", 0.03);
  } else if (type === "score") {
    playArcadeTone(784, 1046.5, 0.12, "square", 0.045);
  } else if (type === "shoot") {
    playArcadeTone(980, 220, 0.08, "square", 0.035);
  } else if (type === "hit") {
    playArcadeTone(260, 160, 0.08, "sawtooth", 0.04);
  } else if (type === "gameover") {
    playArcadeTone(392, 196, 0.34, "sawtooth", 0.05);
  } else {
    playArcadeTone(680, 680, 0.04, "square", 0.03);
  }
}

export function RetroArcadeConsole({ soundEnabled = true }) {
  const [mode, setMode] = useState("menu"); // "menu" | "playing" | "gameover"
  const [menuIdx, setMenuIdx] = useState(0);
  const [activeGame, setActiveGame] = useState("tetris");
  const [paletteKey, setPaletteKey] = useState("dmg");
  const [sfxOn, setSfxOn] = useState(true);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    try {
      return Number(window.localStorage.getItem("jazz_cd_arcade_hi") || 0);
    } catch {
      return 0;
    }
  });
  const [pressedBtn, setPressedBtn] = useState(null);

  const canvasRef = useRef(null);
  const stateRef = useRef(null);
  const effectiveSound = sfxOn && soundEnabled !== false;
  const soundRef = useRef(effectiveSound);
  soundRef.current = effectiveSound;

  const sfx = (kind) => {
    if (soundRef.current) playConsoleSfx(kind);
  };

  useEffect(() => {
    try {
      window.localStorage.setItem("jazz_cd_arcade_hi", String(highScore));
    } catch {
      // ignore storage errors
    }
  }, [highScore]);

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

  const startGame = (gameId) => {
    setActiveGame(gameId);
    setScore(0);
    if (gameId === "runner") {
      setMode("playing");
      sfx("boot");
      return;
    }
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
        cols: 22,
        rows: 15,
        snake: [
          { x: 10, y: 7 },
          { x: 9, y: 7 },
          { x: 8, y: 7 }
        ],
        dir: { x: 1, y: 0 },
        nextDir: { x: 1, y: 0 },
        food: { x: 16, y: 5 },
        score: 0,
        tickAt: 0,
        interval: 155
      };
    } else if (gameId === "invaders") {
      const aliens = [];
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 7; c++) {
          aliens.push({ x: 34 + c * 36, y: 28 + r * 20, alive: true, row: r });
        }
      }
      stateRef.current = {
        kind: "invaders",
        playerX: 160,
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
  };

  const triggerControl = (btn) => {
    setPressedBtn(btn);
    window.setTimeout(() => setPressedBtn((cur) => (cur === btn ? null : cur)), 110);

    if (btn === "select") {
      setMode("menu");
      sfx("move");
      return;
    }

    if (mode === "menu") {
      if (btn === "up") {
        setMenuIdx((i) => (i - 1 + CONSOLE_GAMES.length) % CONSOLE_GAMES.length);
        sfx("move");
      } else if (btn === "down") {
        setMenuIdx((i) => (i + 1) % CONSOLE_GAMES.length);
        sfx("move");
      } else if (btn === "a" || btn === "start") {
        startGame(CONSOLE_GAMES[menuIdx].id);
      }
      return;
    }

    if (mode === "gameover") {
      if (btn === "start" || btn === "a") {
        startGame(activeGame);
      } else if (btn === "b") {
        setMode("menu");
        sfx("move");
      }
      return;
    }

    const st = stateRef.current;
    if (!st || mode !== "playing" || activeGame === "runner") return;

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
        st.playerX = Math.max(18, st.playerX - 14);
      } else if (btn === "right") {
        st.playerX = Math.min(302, st.playerX + 14);
      } else if (btn === "a" || btn === "up" || btn === "b") {
        if (st.bullets.length < 4) {
          st.bullets.push({ x: st.playerX, y: 176 });
          sfx("shoot");
        }
      } else if (btn === "start") {
        startGame("invaders");
      }
    }
  };

  const triggerControlRef = useRef(null);
  triggerControlRef.current = triggerControl;

  useEffect(() => {
    const onKeyDown = (e) => {
      if (activeGame === "runner" && mode === "playing") return;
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
        m: "select",
        M: "select",
        Backspace: "select"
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
        triggerControlRef.current?.(btn);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeGame, mode]);

  useEffect(() => {
    if (mode === "playing" && activeGame === "runner") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const pal = CONSOLE_PALETTES[paletteKey];
    let rafId = 0;

    const draw = (ts) => {
      const W = 320;
      const H = 200;
      ctx.fillStyle = pal.lightest;
      ctx.fillRect(0, 0, W, H);

      if (mode === "menu") {
        ctx.fillStyle = pal.darkest;
        ctx.fillRect(0, 0, W, 26);
        ctx.fillStyle = pal.lightest;
        ctx.font = 'bold 12px "Chivo Mono", monospace';
        ctx.textAlign = "center";
        ctx.fillText("JAZZ-OS · 4-IN-1 GAME DISC", W / 2, 17);

        CONSOLE_GAMES.forEach((g, idx) => {
          const y = 34 + idx * 33;
          const active = idx === menuIdx;
          ctx.fillStyle = active ? pal.darkest : pal.light;
          ctx.fillRect(16, y, W - 32, 27);
          ctx.fillStyle = active ? pal.lightest : pal.darkest;
          ctx.textAlign = "left";
          ctx.font = 'bold 12px "Chivo Mono", monospace';
          ctx.fillText(`${active ? "▶" : " "} 0${idx + 1}. ${g.title}`, 24, y + 17);
          ctx.font = 'bold 9px "Chivo Mono", monospace';
          ctx.textAlign = "right";
          ctx.fillText(g.sub, W - 24, y + 17);
        });

        ctx.fillStyle = pal.darkest;
        ctx.textAlign = "center";
        ctx.font = 'bold 10px "Chivo Mono", monospace';
        ctx.fillText(
          `HI-SCORE: ${String(highScore).padStart(5, "0")}   CLICK GAME OR PRESS ENTER / SPACE`,
          W / 2,
          184
        );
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
                st.interval = Math.max(145, 460 - st.lines * 14);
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

          const cell = 11;
          const ox = 48;
          const oy = 12;
          ctx.strokeStyle = pal.darkest;
          ctx.lineWidth = 2;
          ctx.strokeRect(ox - 2, oy - 2, st.cols * cell + 4, st.rows * cell + 4);
          ctx.fillStyle = pal.light;
          ctx.fillRect(ox, oy, st.cols * cell, st.rows * cell);

          for (let r = 0; r < st.rows; r++) {
            for (let c = 0; c < st.cols; c++) {
              if (st.board[r][c]) {
                ctx.fillStyle = pal.darkest;
                ctx.fillRect(ox + c * cell + 1, oy + r * cell + 1, cell - 2, cell - 2);
                ctx.fillStyle = pal.dark;
                ctx.fillRect(ox + c * cell + 3, oy + r * cell + 3, cell - 6, cell - 6);
              }
            }
          }
          for (let r = 0; r < st.piece.shape.length; r++) {
            for (let c = 0; c < st.piece.shape[0].length; c++) {
              if (st.piece.shape[r][c]) {
                ctx.fillStyle = pal.darkest;
                ctx.fillRect(
                  ox + (st.piece.x + c) * cell + 1,
                  oy + (st.piece.y + r) * cell + 1,
                  cell - 2,
                  cell - 2
                );
              }
            }
          }

          ctx.fillStyle = pal.darkest;
          ctx.textAlign = "left";
          ctx.font = 'bold 11px "Chivo Mono", monospace';
          ctx.fillText("BRICK DROP", 184, 24);
          ctx.font = 'bold 10px "Chivo Mono", monospace';
          ctx.fillText("SCORE", 184, 48);
          ctx.fillText(String(st.score).padStart(6, "0"), 184, 62);
          ctx.fillText("LINES", 184, 84);
          ctx.fillText(String(st.lines).padStart(3, "0"), 184, 98);
          ctx.fillText("NEXT", 184, 120);
          ctx.strokeRect(184, 126, 62, 42);
          for (let r = 0; r < st.nextShape.length; r++) {
            for (let c = 0; c < st.nextShape[0].length; c++) {
              if (st.nextShape[r][c]) {
                ctx.fillRect(194 + c * 10, 134 + r * 10, 8, 8);
              }
            }
          }
          ctx.fillStyle = pal.dark;
          ctx.font = '9px "Chivo Mono", monospace';
          ctx.fillText("SPACE:ROT  X:DROP", 184, 186);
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
                st.interval = Math.max(80, st.interval - 4);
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

          ctx.fillStyle = pal.darkest;
          ctx.fillRect(0, 0, W, 20);
          ctx.fillStyle = pal.lightest;
          ctx.font = 'bold 11px "Chivo Mono", monospace';
          ctx.textAlign = "left";
          ctx.fillText(`SERPENT 89   SCORE: ${st.score}`, 12, 14);
          ctx.textAlign = "right";
          ctx.fillText(`HI: ${highScore}`, W - 12, 14);

          const cell = 11;
          const ox = 39;
          const oy = 26;
          ctx.strokeStyle = pal.darkest;
          ctx.lineWidth = 2;
          ctx.strokeRect(ox - 1, oy - 1, st.cols * cell + 2, st.rows * cell + 2);
          ctx.fillStyle = pal.light;
          ctx.fillRect(ox, oy, st.cols * cell, st.rows * cell);

          ctx.fillStyle = pal.darkest;
          ctx.fillRect(ox + st.food.x * cell + 2, oy + st.food.y * cell + 2, cell - 4, cell - 4);
          st.snake.forEach((seg, idx) => {
            ctx.fillStyle = idx === 0 ? pal.darkest : pal.dark;
            ctx.fillRect(ox + seg.x * cell + 1, oy + seg.y * cell + 1, cell - 2, cell - 2);
          });
        } else if (st.kind === "invaders") {
          if (ts - st.tickAt >= 44) {
            st.tickAt = ts;
            st.bullets.forEach((b) => {
              b.y -= 5;
            });
            st.bullets = st.bullets.filter((b) => b.y > 20);

            const aliveAliens = st.aliens.filter((a) => a.alive);
            if (aliveAliens.length === 0) {
              st.wave += 1;
              for (let r = 0; r < 3; r++) {
                for (let c = 0; c < 7; c++) {
                  st.aliens.push({ x: 34 + c * 36, y: 28 + r * 20, alive: true, row: r });
                }
              }
              sfx("score");
            } else {
              let edgeHit = false;
              aliveAliens.forEach((a) => {
                a.x += st.alienDir * (0.95 + st.wave * 0.16);
                if (a.x > 290 || a.x < 14) edgeHit = true;
              });
              if (edgeHit) {
                st.alienDir *= -1;
                aliveAliens.forEach((a) => {
                  a.y += 8;
                  if (a.y >= 164) {
                    setMode("gameover");
                    sfx("gameover");
                  }
                });
              }

              if (Math.random() < 0.055 && st.enemyBullets.length < 4) {
                const shooter = aliveAliens[Math.floor(Math.random() * aliveAliens.length)];
                st.enemyBullets.push({ x: shooter.x + 8, y: shooter.y + 11 });
              }
            }

            st.bullets.forEach((b) => {
              st.aliens.forEach((a) => {
                if (a.alive && Math.abs(b.x - (a.x + 8)) < 10 && Math.abs(b.y - (a.y + 5)) < 8) {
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
              eb.y += 3.2;
              if (Math.abs(eb.x - st.playerX) < 11 && Math.abs(eb.y - 180) < 7) {
                setMode("gameover");
                sfx("gameover");
              }
            });
            st.enemyBullets = st.enemyBullets.filter((eb) => eb.y < H);
          }

          ctx.fillStyle = pal.darkest;
          ctx.fillRect(0, 0, W, 20);
          ctx.fillStyle = pal.lightest;
          ctx.font = 'bold 11px "Chivo Mono", monospace';
          ctx.textAlign = "left";
          ctx.fillText(`STAR GUARD  WAVE:${st.wave}  SCR:${st.score}`, 10, 14);
          ctx.textAlign = "right";
          ctx.fillText(`HI:${highScore}`, W - 10, 14);

          st.aliens.forEach((a) => {
            if (!a.alive) return;
            ctx.fillStyle = a.row === 0 ? pal.darkest : pal.dark;
            ctx.fillRect(a.x, a.y, 16, 10);
            ctx.fillStyle = pal.lightest;
            ctx.fillRect(a.x + 3, a.y + 3, 3, 3);
            ctx.fillRect(a.x + 10, a.y + 3, 3, 3);
          });

          ctx.fillStyle = pal.darkest;
          ctx.fillRect(st.playerX - 10, 180, 20, 7);
          ctx.fillRect(st.playerX - 3, 174, 6, 6);

          st.bullets.forEach((b) => ctx.fillRect(b.x - 1, b.y - 4, 3, 7));
          ctx.fillStyle = pal.dark;
          st.enemyBullets.forEach((eb) => ctx.fillRect(eb.x - 1, eb.y, 3, 7));
        }
      }

      if (mode === "gameover") {
        ctx.fillStyle = pal.darkest;
        ctx.fillRect(46, 44, W - 92, 110);
        ctx.fillStyle = pal.lightest;
        ctx.font = 'bold 18px "Chivo Mono", monospace';
        ctx.textAlign = "center";
        ctx.fillText("GAME OVER", W / 2, 78);
        ctx.font = 'bold 12px "Chivo Mono", monospace';
        ctx.fillText(`FINAL SCORE: ${score}`, W / 2, 102);
        ctx.font = 'bold 10px "Chivo Mono", monospace';
        ctx.fillText("PRESS ENTER / START TO RETRY", W / 2, 126);
        ctx.fillText("PRESS M / MENU FOR GAMES LIST", W / 2, 142);
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [mode, menuIdx, activeGame, paletteKey, score, highScore, soundEnabled, sfxOn]);

  const handleCanvasClick = (e) => {
    if (mode !== "menu") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const cy = ((e.clientY - rect.top) / rect.height) * 200;
    const clickedIdx = Math.floor((cy - 34) / 33);
    if (clickedIdx >= 0 && clickedIdx < CONSOLE_GAMES.length && (cy - 34) % 33 <= 27) {
      setMenuIdx(clickedIdx);
      startGame(CONSOLE_GAMES[clickedIdx].id);
    }
  };

  return (
    <div className="space-y-2.5">
      {/* Top Console Header Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border border-[#f4f4f5]/35 bg-[#f4f4f5]/[0.05] px-3 py-1.5 text-[10px]">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-[#4ade80] shadow-[0_0_6px_#4ade80]" />
          <span className="font-bold tracking-wider text-[#ffffff]">
            {mode === "menu"
              ? "VIDEO GAME CONSOLE · SELECT CARTRIDGE"
              : CONSOLE_GAMES.find((g) => g.id === activeGame)?.title || "ARCADE"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {mode !== "menu" && (
            <button
              type="button"
              onClick={() => triggerControl("select")}
              className="cursor-none border border-[#f4f4f5]/70 bg-[#070709] px-2 py-0.5 font-bold text-[#f4f4f5] hover:bg-[#f4f4f5] hover:text-[#070709]"
            >
              ◀ ALL GAMES
            </button>
          )}
          <button
            type="button"
            onClick={() => setPaletteKey((k) => (k === "dmg" ? "mono" : "dmg"))}
            className="cursor-none border border-[#f4f4f5]/50 px-2 py-0.5 font-bold text-[#f4f4f5] hover:border-[#ffffff]"
          >
            {CONSOLE_PALETTES[paletteKey].label}
          </button>
          <button
            type="button"
            onClick={() => setSfxOn((s) => !s)}
            className="cursor-none border border-[#f4f4f5]/50 px-2 py-0.5 font-bold text-[#f4f4f5] hover:border-[#ffffff]"
          >
            SFX: {effectiveSound ? "ON" : "OFF"}
          </button>
        </div>
      </div>

      {/* Main Screen Area */}
      {mode === "playing" && activeGame === "runner" ? (
        <DeadlineRunnerGame />
      ) : (
        <div className="space-y-2.5">
          <div className="mx-auto max-w-[540px] border-4 border-[#27272a] bg-[#141418] p-2 shadow-[inset_0_0_16px_rgba(0,0,0,0.85)]">
            <canvas
              ref={canvasRef}
              width={320}
              height={200}
              onClick={handleCanvasClick}
              style={{ imageRendering: "pixelated" }}
              className="block aspect-[16/10] w-full cursor-pointer border-2 border-[#070709]"
            />
          </div>

          {/* Interactive Retro Console Controls Bar (Mouse/Touch + Keyboard Hints) */}
          <div className="mx-auto flex max-w-[540px] flex-wrap items-center justify-between gap-2 border border-[#f4f4f5]/25 bg-[#f4f4f5]/[0.03] px-3 py-2 text-[10px]">
            {/* D-Pad Cluster */}
            <div className="flex items-center gap-1">
              {[
                { id: "left", txt: "◀" },
                { id: "up", txt: "▲" },
                { id: "down", txt: "▼" },
                { id: "right", txt: "▶" }
              ].map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onPointerDown={() => triggerControl(b.id)}
                  className={`h-7 w-7 cursor-none border border-[#f4f4f5]/60 font-bold transition-colors ${
                    pressedBtn === b.id
                      ? "bg-[#f4f4f5] text-[#070709]"
                      : "bg-[#141418] text-[#f4f4f5] hover:bg-[#f4f4f5]/15"
                  }`}
                >
                  {b.txt}
                </button>
              ))}
              <span className="ml-1.5 hidden text-[#f4f4f5]/65 sm:inline">Move: Arrows / WASD</span>
            </div>

            {/* Action & Menu Buttons */}
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onPointerDown={() => triggerControl("a")}
                className={`cursor-none border px-2.5 py-1 font-bold ${
                  pressedBtn === "a"
                    ? "border-[#ffffff] bg-[#ffffff] text-[#070709]"
                    : "border-[#f4f4f5] bg-[#f4f4f5]/15 text-[#f4f4f5] hover:bg-[#f4f4f5] hover:text-[#070709]"
                }`}
              >
                A · ACT
              </button>
              <button
                type="button"
                onPointerDown={() => triggerControl("b")}
                className={`cursor-none border px-2.5 py-1 font-bold ${
                  pressedBtn === "b"
                    ? "border-[#ffffff] bg-[#ffffff] text-[#070709]"
                    : "border-[#f4f4f5]/60 bg-[#141418] text-[#f4f4f5] hover:bg-[#f4f4f5] hover:text-[#070709]"
                }`}
              >
                B · DROP
              </button>
              <button
                type="button"
                onClick={() => triggerControl("start")}
                className="cursor-none border border-[#f4f4f5]/60 bg-[#141418] px-2.5 py-1 font-bold text-[#f4f4f5] hover:bg-[#f4f4f5] hover:text-[#070709]"
              >
                {mode === "menu" ? "START" : "RETRY"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const OBSTACLE_LABELS = ["404 BUG", "COMIC SANS", "LATE EDIT", "PIXEL GAP"];

function DeadlineRunnerGame() {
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
  soundEnabled = true,
  musicPlaying,
  setMusicPlaying,
  trackIdx,
  setTrackIdx,
  onPlayClick
}) {
  const [activeTab, setActiveTab] = useState("game");
  const [vaultIdx, setVaultIdx] = useState(0);
  const [showAfterDesign, setShowAfterDesign] = useState(true);
  const [cvCopied, setCvCopied] = useState(false);

  const tabs = [
    { id: "game", label: "ARCADE (4 GAMES)" },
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
                            className={`cursor-none border px-2.5 py-1 text-[10px] font-bold tracking-wide transition-colors ${isCurrent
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
                                CD-ROM edition. Play the 4-in-1 video game console, inspect Figma breakdowns, view
                                printable resume, or stream synth beats while browsing.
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
                                className={`mt-1 w-full cursor-none border py-1.5 text-[10px] font-bold uppercase transition-colors ${musicPlaying
                                    ? "border-[#f4f4f5] bg-[#f4f4f5] text-[#070709]"
                                    : "border-[#f4f4f5]/50 text-[#f4f4f5] hover:bg-[#f4f4f5]/10"
                                    }`}
                            >
                                {musicPlaying ? "♪ Pause Background Music" : "♪ Play Background Music"}
                            </button>
                        </div>
                    </div>

                    {/* Right Launcher Programs Grid + Featured 4-in-1 Arcade Console */}
                    <div className="grid gap-2.5 sm:grid-cols-2 md:col-span-7">
                        <button
                            type="button"
                            onClick={() => selectTab("game")}
                            className="group flex cursor-none flex-wrap items-center justify-between gap-2 border-2 border-[#f4f4f5] bg-[#f4f4f5]/[0.08] p-3.5 text-left transition-all hover:bg-[#f4f4f5] hover:text-[#070709] sm:col-span-2"
                        >
                            <div>
                                <span className="inline-block border border-current px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider">
                                    4-IN-1 GAME CONSOLE · PLAYABLE
                                </span>
                                <h3 className="mt-1.5 text-sm font-bold">
                                    Brick Drop · Serpent 89 · Star Guard · Deadline Runner
                                </h3>
                                <p className="mt-0.5 text-[11px] opacity-85">
                                    Classic retro video game cartridges playable right inside JAZZ-OS with keyboard or arcade buttons.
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

      {/* TAB: ARCADE (4-IN-1 RETRO VIDEO GAME CONSOLE) */}
      {activeTab === "game" && <RetroArcadeConsole soundEnabled={soundEnabled} />}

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
                                className={`cursor-none border px-2.5 py-1 text-[10px] font-bold ${vaultIdx === idx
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
                                    className={`cursor-none px-2.5 py-1 ${!showAfterDesign ? "bg-[#f4f4f5] text-[#070709]" : "text-[#f4f4f5]"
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
                                    className={`cursor-none px-2.5 py-1 ${showAfterDesign ? "bg-[#f4f4f5] text-[#070709]" : "text-[#f4f4f5]"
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
                                className={`w-full bg-[#f4f4f5] transition-all duration-300 ${musicPlaying ? "animate-pulse" : "opacity-35"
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
                                    className={`flex w-full cursor-none items-center justify-between border px-3 py-2 text-left text-xs ${selected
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
