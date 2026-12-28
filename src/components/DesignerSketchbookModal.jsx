import { useEffect, useState } from "react";

const SPREADS = [
  { id: 0, roman: "I", title: "Monograph" },
  { id: 1, roman: "II", title: "Craft & Tools" },
  { id: 2, roman: "III", title: "Selected Work" },
  { id: 3, roman: "IV", title: "Diary & Scope" },
  { id: 4, roman: "V", title: "Correspondence" }
];

function PhotoCornerMounts() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-[3px] -left-[3px] h-2.5 w-2.5 border-t-2 border-l-2 border-[#3b3126]/65"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-[3px] -right-[3px] h-2.5 w-2.5 border-t-2 border-r-2 border-[#3b3126]/65"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[3px] -left-[3px] h-2.5 w-2.5 border-b-2 border-l-2 border-[#3b3126]/65"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[3px] -bottom-[3px] h-2.5 w-2.5 border-r-2 border-b-2 border-[#3b3126]/65"
      />
    </>
  );
}

function MarginInkCurve({ className = "" }) {
  return (
    <svg viewBox="0 0 36 18" aria-hidden="true" className={`pointer-events-none shrink-0 ${className}`}>
      <path
        d="M2 14 C10 4, 22 4, 33 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M29 6.5 L33.5 10.2 L28 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function DesignerSketchbookModal({
  open,
  onClose,
  projects,
  services,
  processSteps,
  experienceRows,
  tools,
  memories,
  heroBio,
  heroPoints,
  onPlaySound
}) {
  const [spreadIdx, setSpreadIdx] = useState(0);
  const [turnDir, setTurnDir] = useState("next");
  const [selectedWorkIdx, setSelectedWorkIdx] = useState(0);

  const [noteFrom, setNoteFrom] = useState("");
  const [noteEmail, setNoteEmail] = useState("");
  const [noteTopic, setNoteTopic] = useState("UI/UX Design");
  const [noteMsg, setNoteMsg] = useState("");
  const [noteSent, setNoteSent] = useState(false);

  const goToSpread = (targetIdx) => {
    const clamped = Math.max(0, Math.min(SPREADS.length - 1, targetIdx));
    if (clamped === spreadIdx) return;
    setTurnDir(clamped > spreadIdx ? "next" : "prev");
    setSpreadIdx(clamped);
    onPlaySound?.("click");
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        onPlaySound?.("click");
        onClose();
      } else if (e.key === "ArrowRight") {
        goToSpread(spreadIdx + 1);
      } else if (e.key === "ArrowLeft") {
        goToSpread(spreadIdx - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  if (!open) return null;

  const activeWork = projects[selectedWorkIdx] || projects[0];
  const leftFolio = String(spreadIdx * 2 + 1).padStart(2, "0");
  const rightFolio = String(spreadIdx * 2 + 2).padStart(2, "0");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Jasmin Rathod — UI/UX Designer Portfolio Book"
      onClick={() => {
        onPlaySound?.("click");
        onClose();
      }}
      className="nb-book-backdrop pointer-events-auto fixed inset-0 z-[45] flex items-center justify-center p-3 sm:p-6 md:p-10"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="nb-modal-pop relative w-full max-w-[1040px]"
      >
        {/* Minimal Desk Return Prompt Outside Hardcover */}
        <div className="mb-2 flex items-center justify-between px-1 text-[#d7ccb8]/85">
          <span className="font-mono-code text-[10px] tracking-[0.22em] uppercase">
            DESK EDITION · VOL. IV
          </span>
          <button
            type="button"
            onClick={() => {
              onPlaySound?.("click");
              onClose();
            }}
            className="cursor-pointer font-mono-code text-[10.5px] tracking-wider uppercase text-[#dfd5c3] transition-colors hover:text-[#ffffff]"
          >
            Put Book Back (Esc) ×
          </button>
        </div>

        {/* Physical Hardcover Linen Book Shell */}
        <div className="nb-leather-cover relative rounded-[4px] p-2 sm:p-3 md:p-[13px]">
          {/* Protruding Physical Paper Index Slips Along Right Cover Edge */}
          <div
            aria-label="Book chapters"
            className="absolute top-10 -right-[26px] z-0 hidden flex-col gap-2.5 md:flex"
          >
            {SPREADS.map((sp) => {
              const active = spreadIdx === sp.id;
              return (
                <button
                  key={sp.id}
                  type="button"
                  title={sp.title}
                  onClick={() => goToSpread(sp.id)}
                  className={`flex h-9 w-8 cursor-pointer items-center justify-end pr-2 font-editorial text-[11px] font-semibold italic transition-all ${
                    active
                      ? "translate-x-1 rounded-r-[3px] border border-l-0 border-[#c9bba3] bg-[#f4ede0] text-[#1c1712] shadow-[4px_3px_8px_rgba(0,0,0,0.45)]"
                      : "rounded-r-[2px] border border-l-0 border-[#a99b83]/65 bg-[#cfc3ad] text-[#3a3127] shadow-[2px_2px_5px_rgba(0,0,0,0.4)] hover:translate-x-0.5 hover:bg-[#e8decb]"
                  }`}
                >
                  {sp.roman}
                </button>
              );
            })}
          </div>

          {/* Woven Crimson Silk Bookmark Ribbon Tail Below Spine */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-26px] left-[50.8%] z-0 hidden h-10 w-[14px] -translate-x-1/2 rotate-[2deg] bg-gradient-to-b from-[#7f201d] via-[#6b1815] to-[#4e100d] shadow-[2px_6px_12px_rgba(0,0,0,0.65)] md:block"
            style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 76%, 0 100%)" }}
          />

          {/* Stacked Paper Block (Fore-Edges & Bottom Strata) */}
          <div className="relative z-10 flex flex-col">
            {/* Inner Open Two-Page Book Spread */}
            <div
              key={`${spreadIdx}-${turnDir}`}
              className={`relative grid min-h-[70dvh] max-h-[82dvh] grid-cols-1 overflow-hidden md:h-[min(78dvh,600px)] md:min-h-[520px] md:grid-cols-[9px_1fr_1fr_9px] ${
                turnDir === "next" ? "nb-turn-next" : "nb-turn-prev"
              }`}
            >
              {/* Left Stacked Page Thickness Edge */}
              <div aria-hidden="true" className="nb-page-deckle-left hidden md:block" />

              {/* ================= LEFT PAGE ================= */}
              <div className="nb-page-left-real nb-paper-scroll relative flex h-full min-h-0 flex-col justify-between overflow-y-auto px-6 py-6 text-[#1e1914] sm:px-8 sm:py-7 md:pr-9 md:pl-8">
                {/* Real Cellulose Paper Grain Overlay + Warm Desk Lamp Falloff */}
                <div
                  aria-hidden="true"
                  className="nb-paper-grain pointer-events-none absolute inset-0 z-20"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0"
                  style={{
                    background:
                      "radial-gradient(circle at 18% 15%, rgba(255, 248, 228, 0.45), transparent 60%)"
                  }}
                />

                {/* Top Running Head */}
                <div className="relative z-10 flex items-baseline justify-between border-b border-[#2c241c]/15 pb-2 mix-blend-multiply">
                  <span className="font-chivo text-[9px] tracking-[0.2em] uppercase text-[#665b4d]">
                    JASMIN RATHOD · KOKO STUDIO
                  </span>
                  <span className="font-editorial text-[11px] italic text-[#665b4d]">
                    {SPREADS[spreadIdx].roman}. {SPREADS[spreadIdx].title}
                  </span>
                </div>

                {/* LEFT PAGE CONTENT */}
                <div className="relative z-10 my-auto py-4 mix-blend-multiply">
                  {/* SPREAD I · LEFT: Cover Titleplate & Portrait */}
                  {spreadIdx === 0 && (
                    <div className="space-y-5">
                      <div>
                        <p className="font-handwriting text-[19px] leading-none text-[#3d4c66]/85">
                          field monograph · 2026
                        </p>
                        <h2 className="font-editorial mt-1 text-4xl leading-[0.94] font-semibold tracking-tight text-[#1a1612] sm:text-[46px]">
                          UI / UX
                          <span className="block italic font-normal text-[#383028]">Designer</span>
                        </h2>
                        <div className="mt-2 h-[1px] w-16 bg-[#2c241c]/35" />
                      </div>

                      <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-12">
                        <div className="sm:col-span-5">
                          <div className="relative inline-block w-full bg-[#e9e0ce] p-1.5 shadow-[0_3px_10px_rgba(30,22,14,0.18)]">
                            <PhotoCornerMounts />
                            <img
                              src="/about-jasmin.jpg"
                              alt="Jasmin Rathod"
                              className="aspect-[4/4.7] w-full object-cover object-top grayscale contrast-110 transition-all duration-500 hover:grayscale-0"
                            />
                          </div>
                          <p className="font-handwriting mt-1.5 text-center text-[15px] text-[#4c4237]/85">
                            fig. 1 — Jasmin Rathod
                          </p>
                        </div>

                        <div className="space-y-3 sm:col-span-7">
                          <p className="font-editorial text-[15px] leading-snug font-semibold text-[#1a1612]">
                            Hello, I&apos;m Jasmin Rathod.
                          </p>
                          <p className="font-editorial text-[12.5px] leading-[1.68] text-[#2a231c]">
                            <span className="font-editorial float-left mr-1.5 text-3xl leading-[0.82] font-bold text-[#1a1612]">
                              I
                            </span>
                            &apos;m a passionate UI/UX Designer with 1+ year of experience at{" "}
                            <span className="italic">KOKO STUDIO</span>. I enjoy transforming ideas
                            into meaningful digital experiences through creative thinking,
                            user-focused design, and quiet attention to detail.
                          </p>

                          <div className="border-l border-[#2c241c]/30 pl-3 pt-0.5">
                            <p className="font-chivo text-[9px] tracking-[0.14em] uppercase text-[#665b4d]">
                              {heroBio}
                            </p>
                            <p className="font-handwriting mt-0.5 text-[18px] leading-snug text-[#233247]/90">
                              {heroPoints.join(" · ")}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SPREAD II · LEFT: Experience & Expertise */}
                  {spreadIdx === 1 && (
                    <div className="space-y-5">
                      <div>
                        <p className="font-handwriting text-[18px] text-[#3d4c66]/85">
                          practice &amp; background
                        </p>
                        <h2 className="font-editorial text-3xl font-semibold text-[#1a1612]">
                          Experience &amp; Craft
                        </h2>
                      </div>

                      <div className="divide-y divide-[#2c241c]/18 border-y border-[#2c241c]/25">
                        {experienceRows.map((row, idx) => (
                          <div key={row.id} className="py-3">
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="font-editorial text-[15px] font-semibold text-[#1a1612]">
                                0{idx + 1}. {row.title}
                              </span>
                              <span className="font-chivo text-[9.5px] tracking-wider uppercase text-[#665b4d]">
                                {row.period}
                              </span>
                            </div>
                            <p className="font-editorial mt-1 text-[12px] leading-relaxed text-[#3a3128]">
                              {row.subtitle}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 text-[#4c4237]/85">
                        <MarginInkCurve className="w-7 -scale-x-100" />
                        <p className="font-handwriting text-[17px] leading-tight">
                          note: clarity in early flows prevents friction in production.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* SPREAD III · LEFT: Selected Work Index */}
                  {spreadIdx === 2 && (
                    <div className="space-y-3.5">
                      <div className="flex items-baseline justify-between border-b border-[#2c241c]/20 pb-1.5">
                        <h2 className="font-editorial text-3xl font-semibold text-[#1a1612]">
                          Works Index
                        </h2>
                        <span className="font-handwriting text-[17px] text-[#3d4c66]/85">
                          tap to inspect plate →
                        </span>
                      </div>

                      <div className="grid max-h-[370px] grid-cols-2 gap-x-4 gap-y-3 overflow-y-auto pr-1 nb-paper-scroll">
                        {projects.map((proj, idx) => {
                          const isSelected = idx === selectedWorkIdx;
                          return (
                            <button
                              key={proj.id}
                              type="button"
                              onClick={() => {
                                setSelectedWorkIdx(idx);
                                onPlaySound?.("click");
                              }}
                              className={`group cursor-pointer border-b pb-2 text-left transition-all ${
                                isSelected
                                  ? "border-[#1a1612]"
                                  : "border-[#2c241c]/18 hover:border-[#2c241c]/60"
                              }`}
                            >
                              <div className="aspect-[16/10] w-full overflow-hidden bg-[#dfd6c3]">
                                <img
                                  src={proj.image}
                                  alt={proj.alt}
                                  loading="lazy"
                                  className={`h-full w-full object-cover transition-all duration-300 ${
                                    isSelected
                                      ? "grayscale-0"
                                      : "grayscale group-hover:scale-[1.03] group-hover:grayscale-0"
                                  }`}
                                />
                              </div>
                              <div className="mt-1.5 flex items-baseline justify-between gap-1">
                                <span
                                  className={`font-editorial text-[12.5px] ${
                                    isSelected ? "font-bold underline" : "font-medium"
                                  } text-[#1a1612]`}
                                >
                                  {proj.name}
                                </span>
                                <span className="font-chivo text-[9px] text-[#665b4d]">
                                  {proj.year}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* SPREAD IV · LEFT: Visual Diary Photographic Plates */}
                  {spreadIdx === 3 && (
                    <div className="space-y-4">
                      <div>
                        <p className="font-handwriting text-[18px] text-[#3d4c66]/85">
                          photographic plates · offline observations
                        </p>
                        <h2 className="font-editorial text-3xl font-semibold text-[#1a1612]">
                          Memory Archive
                        </h2>
                      </div>
                      <div className="grid grid-cols-3 gap-3.5 pt-1">
                        {memories.map((src, idx) => {
                          const captions = [
                            "i. pine trail",
                            "ii. ridge mist",
                            "iii. water fall",
                            "iv. cloud study",
                            "v. high pass"
                          ];
                          return (
                            <div key={src} className="group">
                              <div className="relative bg-[#e6decb] p-1 shadow-[0_2px_6px_rgba(30,22,14,0.16)]">
                                <PhotoCornerMounts />
                                <img
                                  src={src}
                                  alt={captions[idx] || "Memory"}
                                  loading="lazy"
                                  className="aspect-square w-full object-cover grayscale contrast-110 transition-all duration-500 group-hover:grayscale-0"
                                />
                              </div>
                              <p className="font-handwriting mt-1 text-center text-[14px] text-[#4c4237]/85">
                                {captions[idx] || `plate 0${idx + 1}`}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                      <p className="font-handwriting text-right text-[15px] text-[#5e5244]/85">
                        light &amp; horizon studies, hover for full tint
                      </p>
                    </div>
                  )}

                  {/* SPREAD V · LEFT: Real Stationery Letter Form */}
                  {spreadIdx === 4 && (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!noteMsg.trim()) return;
                        onPlaySound?.("open");
                        setNoteSent(true);
                        setNoteFrom("");
                        setNoteEmail("");
                        setNoteMsg("");
                      }}
                      className="space-y-3"
                    >
                      <div>
                        <p className="font-handwriting text-[18px] text-[#3d4c66]/85">
                          direct correspondence
                        </p>
                        <h2 className="font-editorial text-3xl font-semibold text-[#1a1612]">
                          Write a Letter
                        </h2>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <input
                          type="text"
                          placeholder="From (Your name)"
                          value={noteFrom}
                          onChange={(e) => setNoteFrom(e.target.value)}
                          className="border-b border-[#2c241c]/35 bg-transparent py-1.5 font-handwriting text-[19px] text-[#1a1612] placeholder:text-[#867a68] focus:border-[#1a1612] focus:outline-none"
                        />
                        <input
                          type="email"
                          placeholder="Return email"
                          value={noteEmail}
                          onChange={(e) => setNoteEmail(e.target.value)}
                          className="border-b border-[#2c241c]/35 bg-transparent py-1.5 font-handwriting text-[19px] text-[#1a1612] placeholder:text-[#867a68] focus:border-[#1a1612] focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-wrap gap-3 pt-1 font-chivo text-[9.5px] uppercase tracking-wider">
                        {["UI/UX Design", "Product", "Framer / Web", "Identity"].map((topic) => (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => setNoteTopic(topic)}
                            className={`cursor-pointer border-b pb-0.5 transition-colors ${
                              noteTopic === topic
                                ? "border-[#1a1612] font-bold text-[#1a1612]"
                                : "border-transparent text-[#6f6353] hover:text-[#1a1612]"
                            }`}
                          >
                            {noteTopic === topic ? `✓ ${topic}` : topic}
                          </button>
                        ))}
                      </div>

                      <textarea
                        rows={3}
                        placeholder="Write your project idea or brief directly onto this page..."
                        value={noteMsg}
                        onChange={(e) => setNoteMsg(e.target.value)}
                        className="w-full resize-none border-y border-[#2c241c]/25 bg-transparent py-2 font-handwriting text-[19px] leading-relaxed text-[#1a1612] placeholder:text-[#867a68] focus:border-[#1a1612] focus:outline-none"
                        style={{
                          backgroundImage:
                            "repeating-linear-gradient(transparent, transparent 27px, rgba(44,36,28,0.12) 28px)",
                          lineHeight: "28px"
                        }}
                      />

                      <button
                        type="submit"
                        className="cursor-pointer border border-[#1a1612] px-5 py-2 font-chivo text-[10px] font-bold uppercase tracking-[0.18em] text-[#1a1612] transition-colors hover:bg-[#1a1612] hover:text-[#f7f2e7]"
                      >
                        {noteSent ? "Stamped & Recorded ✓" : "Send Correspondence →"}
                      </button>
                    </form>
                  )}
                </div>

                {/* Bottom Folio Footer + Interactive Left Page Curl */}
                <div className="relative z-10 flex items-center justify-between border-t border-[#2c241c]/15 pt-2 text-[10px] text-[#665b4d] mix-blend-multiply">
                  {spreadIdx > 0 ? (
                    <button
                      type="button"
                      onClick={() => goToSpread(spreadIdx - 1)}
                      className="cursor-pointer font-chivo uppercase tracking-wider hover:text-[#1a1612]"
                    >
                      ← Prev Page
                    </button>
                  ) : (
                    <span className="font-editorial italic">Ex Libris · Jazz</span>
                  )}
                  <span className="font-editorial tabular-nums">{leftFolio}</span>
                </div>

                {spreadIdx > 0 && (
                  <button
                    type="button"
                    aria-label="Turn to previous page"
                    onClick={() => goToSpread(spreadIdx - 1)}
                    className="nb-curl-btn group pointer-events-auto absolute bottom-0 left-0 z-30 h-12 w-12 cursor-pointer focus:outline-none"
                  >
                    <span className="nb-curl-left pointer-events-none block h-8 w-8" />
                  </button>
                )}
              </div>

              {/* ================= RIGHT PAGE WITH SEWN GUTTER SEAM ================= */}
              <div className="nb-page-right-real nb-paper-scroll relative flex h-full min-h-0 flex-col justify-between overflow-y-auto px-6 py-6 text-[#1e1914] sm:px-8 sm:py-7 md:pl-9 md:pr-8">
                {/* Real Cellulose Paper Grain Overlay */}
                <div
                  aria-hidden="true"
                  className="nb-paper-grain pointer-events-none absolute inset-0 z-20"
                />

                {/* Real Smyth-Sewn Center Gutter Seam, Thread Stitches & Woven Headbands */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 z-30 hidden w-[10px] md:block"
                >
                  {/* Top Bookbinding Headband Cloth */}
                  <div
                    className="h-[7px] w-full rounded-b-[1px] shadow-sm"
                    style={{
                      background:
                        "repeating-linear-gradient(90deg, #7f201d 0px, #7f201d 2px, #e6dcc7 2px, #e6dcc7 4px)"
                    }}
                  />
                  {/* Center Vertical Sewn Thread Stitch Marks */}
                  <div className="flex h-[calc(100%-14px)] flex-col items-start justify-around pl-[1px] opacity-55">
                    {Array.from({ length: 12 }, (_, idx) => (
                      <span key={idx} className="h-3 w-[1.5px] rounded-full bg-[#3a2f24]" />
                    ))}
                  </div>
                  {/* Bottom Bookbinding Tailband Cloth */}
                  <div
                    className="h-[7px] w-full rounded-t-[1px] shadow-sm"
                    style={{
                      background:
                        "repeating-linear-gradient(90deg, #7f201d 0px, #7f201d 2px, #e6dcc7 2px, #e6dcc7 4px)"
                    }}
                  />
                </div>

                {/* Mobile Horizontal Crease Separator */}
                <div
                  aria-hidden="true"
                  className="mb-3 h-[2px] w-full bg-gradient-to-r from-transparent via-[#3a2e22]/45 to-transparent md:hidden"
                />

                {/* Top Running Head */}
                <div className="relative z-10 flex items-baseline justify-between border-b border-[#2c241c]/15 pb-2 mix-blend-multiply">
                  <span className="font-editorial text-[11px] italic text-[#665b4d]">
                    Notes &amp; Plates
                  </span>
                  <span className="font-chivo text-[9px] tracking-[0.2em] uppercase text-[#665b4d]">
                    FOLIO {rightFolio} / 10
                  </span>
                </div>

                {/* RIGHT PAGE CONTENT */}
                <div className="relative z-10 my-auto py-4 mix-blend-multiply">
                  {/* SPREAD I · RIGHT: Wireframe Figure Sketch + Contents */}
                  {spreadIdx === 0 && (
                    <div className="space-y-5">
                      <div className="border border-[#2c241c]/25 p-4">
                        <div className="flex items-baseline justify-between border-b border-[#2c241c]/18 pb-1.5">
                          <span className="font-chivo text-[9px] font-semibold tracking-[0.18em] uppercase text-[#3b3126]">
                            WIREFRAME STUDY · FIG. 02
                          </span>
                          <span className="font-handwriting text-[16px] text-[#3d4c66]/85">
                            layout proportions
                          </span>
                        </div>
                        <div className="mt-3.5 grid grid-cols-3 gap-2.5">
                          {[0, 1, 2].map((b) => (
                            <div
                              key={b}
                              className="aspect-[4/3] border border-[#2c241c]/45 bg-[#ebe3d2]/55"
                            >
                              <svg viewBox="0 0 40 30" className="h-full w-full text-[#3a3025]/70">
                                <line x1="1" y1="1" x2="39" y2="29" stroke="currentColor" strokeWidth="0.8" />
                                <line x1="39" y1="1" x2="1" y2="29" stroke="currentColor" strokeWidth="0.8" />
                              </svg>
                            </div>
                          ))}
                        </div>
                        <p className="font-handwriting mt-3 text-[16.5px] text-[#3a3128]/90">
                          • User Research &nbsp; • Design Systems &nbsp; • Interactive UI
                        </p>
                      </div>

                      <div>
                        <p className="font-chivo mb-1.5 text-[9px] tracking-[0.2em] uppercase text-[#665b4d]">
                          Table of Contents
                        </p>
                        <div className="divide-y divide-dotted divide-[#2c241c]/35 border-y border-[#2c241c]/25">
                          {SPREADS.slice(1).map((sp) => (
                            <button
                              key={sp.id}
                              type="button"
                              onClick={() => goToSpread(sp.id)}
                              className="flex w-full cursor-pointer items-baseline justify-between py-2 text-left transition-all hover:pl-1.5"
                            >
                              <span className="font-editorial text-[13.5px] font-medium text-[#1a1612]">
                                <span className="mr-2 italic text-[#665b4d]">{sp.roman}.</span>
                                {sp.title}
                              </span>
                              <span className="font-chivo text-[9.5px] text-[#665b4d]">
                                p. {String(sp.id * 2 + 1).padStart(2, "0")} →
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SPREAD II · RIGHT: Printed Tools & Process Steps */}
                  {spreadIdx === 1 && (
                    <div className="space-y-5">
                      <div>
                        <p className="font-handwriting text-[18px] text-[#3d4c66]/85">
                          instruments &amp; workflow
                        </p>
                        <h3 className="font-editorial text-2xl font-semibold text-[#1a1612]">
                          Tools I Design With
                        </h3>
                        <div className="mt-2.5 grid grid-cols-3 gap-x-4 gap-y-2 border-y border-[#2c241c]/22 py-3">
                          {tools.map((tool, i) => (
                            <div key={tool.id} className="flex items-baseline gap-1.5">
                              <span className="font-editorial text-[11px] italic text-[#665b4d]">
                                {i + 1}.
                              </span>
                              <span className="font-chivo text-[10.5px] font-semibold text-[#1a1612]">
                                {tool.name}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="font-chivo mb-2 text-[9px] tracking-[0.2em] uppercase text-[#665b4d]">
                          Four-Stage Studio Process
                        </p>
                        <div className="space-y-2.5">
                          {processSteps.map((st, idx) => (
                            <div
                              key={st.title}
                              className="border-l border-[#2c241c]/30 pl-3"
                            >
                              <p className="font-editorial text-[13px] font-semibold text-[#1a1612]">
                                0{idx + 1}. {st.title}{" "}
                                <span className="font-chivo font-normal text-[9.5px] text-[#665b4d]">
                                  — {st.time}
                                </span>
                              </p>
                              <p className="font-editorial mt-0.5 text-[11.5px] leading-snug text-[#3a3128]">
                                {st.desc}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SPREAD III · RIGHT: Full Editorial Project Plate */}
                  {spreadIdx === 2 && activeWork && (
                    <div className="space-y-3.5">
                      <div className="relative bg-[#e6decb] p-1.5 shadow-[0_4px_12px_rgba(30,22,14,0.18)]">
                        <PhotoCornerMounts />
                        <img
                          src={activeWork.image}
                          alt={activeWork.alt}
                          className="aspect-[16/9] w-full object-cover"
                        />
                      </div>

                      <div className="flex items-baseline justify-between border-b border-[#2c241c]/22 pb-1.5">
                        <h3 className="font-editorial text-2xl font-semibold text-[#1a1612]">
                          {activeWork.name}
                        </h3>
                        <span className="font-chivo text-[9.5px] uppercase tracking-wider text-[#665b4d]">
                          {activeWork.category} · {activeWork.year}
                        </span>
                      </div>

                      <p className="font-editorial text-[13px] leading-[1.68] text-[#2a231c]">
                        {activeWork.summary}
                      </p>

                      <p className="font-handwriting border-t border-dotted border-[#2c241c]/30 pt-2 text-[16.5px] leading-snug text-[#3d4c66]/90">
                        margin note: {activeWork.alt}
                      </p>
                    </div>
                  )}

                  {/* SPREAD IV · RIGHT: Printed Service Scope Ledger */}
                  {spreadIdx === 3 && (
                    <div className="space-y-3.5">
                      <div>
                        <p className="font-handwriting text-[18px] text-[#3d4c66]/85">
                          capabilities &amp; timelines
                        </p>
                        <h3 className="font-editorial text-2xl font-semibold text-[#1a1612]">
                          Studio Scope Ledger
                        </h3>
                      </div>

                      <div className="divide-y divide-dotted divide-[#2c241c]/30 border-y border-[#2c241c]/25">
                        {services.map((srv) => (
                          <div key={srv.title} className="py-2.5">
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="font-editorial text-[14.5px] font-semibold text-[#1a1612]">
                                {srv.title}
                              </span>
                              <span className="font-chivo text-[9.5px] text-[#665b4d]">
                                {srv.price} · {srv.time}
                              </span>
                            </div>
                            <p className="font-editorial mt-0.5 text-[11.5px] leading-snug text-[#3a3128]">
                              {srv.desc}
                            </p>
                            <p className="font-handwriting mt-0.5 text-[14.5px] text-[#3d4c66]/85">
                              {srv.items.join(" · ")}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* SPREAD V · RIGHT: Colophon Page */}
                  {spreadIdx === 4 && (
                    <div className="space-y-5">
                      <div>
                        <p className="font-handwriting text-[18px] text-[#3d4c66]/85">
                          colophon &amp; credits
                        </p>
                        <h3 className="font-editorial text-3xl font-semibold text-[#1a1612]">
                          Studio Colophon
                        </h3>
                      </div>

                      <div className="space-y-2 border-y border-[#2c241c]/25 py-4">
                        <p className="font-editorial text-lg font-semibold text-[#1a1612]">
                          Jasmin Rathod
                        </p>
                        <p className="font-chivo text-[10px] tracking-[0.18em] uppercase text-[#665b4d]">
                          UI/UX Designer · KOKO STUDIO · 1+ Year
                        </p>
                        <p className="font-editorial pt-1 text-[12.5px] leading-relaxed text-[#3a3128]">
                          Specialized in user interfaces, wireframing, interactive prototyping,
                          and visual craft across Figma, Adobe XD, Framer, Photoshop &amp;
                          Illustrator.
                        </p>
                        <p className="font-chivo pt-1 text-[10px] text-[#4c4237]">
                          Instagram · Behance · LinkedIn
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-2 text-[#4c4237]/85">
                          <MarginInkCurve className="w-6" />
                          <span className="font-handwriting text-[18px]">
                            hand-bound desk folio
                          </span>
                        </div>
                        <span className="font-handwriting -rotate-2 text-2xl text-[#1a1612]">
                          — Jazz
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Folio Footer + Interactive Right Page Curl */}
                <div className="relative z-10 flex items-center justify-between border-t border-[#2c241c]/15 pt-2 text-[10px] text-[#665b4d] mix-blend-multiply">
                  <span className="font-editorial tabular-nums">{rightFolio}</span>
                  {spreadIdx < SPREADS.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => goToSpread(spreadIdx + 1)}
                      className="cursor-pointer font-chivo uppercase tracking-wider hover:text-[#1a1612]"
                    >
                      Next Page →
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => goToSpread(0)}
                      className="cursor-pointer font-chivo uppercase tracking-wider hover:text-[#1a1612]"
                    >
                      ↺ Back to Cover
                    </button>
                  )}
                </div>

                {spreadIdx < SPREADS.length - 1 && (
                  <button
                    type="button"
                    aria-label="Turn to next page"
                    onClick={() => goToSpread(spreadIdx + 1)}
                    className="nb-curl-btn group pointer-events-auto absolute right-0 bottom-0 z-30 h-12 w-12 cursor-pointer focus:outline-none"
                  >
                    <span className="nb-curl-right pointer-events-none ml-auto mt-auto block h-8 w-8" />
                  </button>
                )}
              </div>

              {/* Right Stacked Page Thickness Edge */}
              <div aria-hidden="true" className="nb-page-deckle-right hidden md:block" />
            </div>

            {/* Bottom Stacked Page Thickness Slab Across Both Pages */}
            <div
              aria-hidden="true"
              className="nb-page-deckle-bottom mx-[9px] hidden h-[7px] md:block"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
