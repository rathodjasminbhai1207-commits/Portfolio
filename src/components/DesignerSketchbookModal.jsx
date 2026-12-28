import { useEffect, useState } from "react";

const SPREAD_TABS = [
  { id: 0, label: "01 · Intro" },
  { id: 1, label: "02 · Craft & Tools" },
  { id: 2, label: "03 · Work" },
  { id: 3, label: "04 · Diary & Services" },
  { id: 4, label: "05 · Contact" }
];

const WIRE_LOOPS = Array.from({ length: 16 }, (_, idx) => idx);

function TapeStrip({ className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={`nb-tape pointer-events-none block h-4 w-12 rounded-[1px] border border-[#b9a77e]/35 ${className}`}
    />
  );
}

function MarginArrowSvg({ className = "" }) {
  return (
    <svg
      viewBox="0 0 42 22"
      aria-hidden="true"
      className={`pointer-events-none shrink-0 ${className}`}
    >
      <path
        d="M3 16 C12 4, 24 4, 36 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M31 7 L37 12.5 L30 14.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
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

  // Interactive contact note state inside notebook spread 5
  const [noteFrom, setNoteFrom] = useState("");
  const [noteEmail, setNoteEmail] = useState("");
  const [noteTopic, setNoteTopic] = useState("UI/UX Design");
  const [noteMsg, setNoteMsg] = useState("");
  const [noteSent, setNoteSent] = useState(false);

  const goToSpread = (targetIdx) => {
    const clamped = Math.max(0, Math.min(SPREAD_TABS.length - 1, targetIdx));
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
  const leftPageNum = String(spreadIdx * 2 + 1).padStart(2, "0");
  const rightPageNum = String(spreadIdx * 2 + 2).padStart(2, "0");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Jasmin Rathod UI/UX Designer Sketchbook"
      onClick={() => {
        onPlaySound?.("click");
        onClose();
      }}
      className="nb-book-backdrop pointer-events-auto fixed inset-0 z-[45] flex items-center justify-center p-3 sm:p-6 md:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="nb-modal-pop relative flex w-full max-w-[1060px] flex-col"
      >
        {/* Top Bookmark Tabs & Close Stamp */}
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {SPREAD_TABS.map((tab) => {
              const active = spreadIdx === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => goToSpread(tab.id)}
                  className={`cursor-pointer rounded-t-[4px] border border-b-0 px-2.5 py-1 font-mono-code text-[10px] tracking-wide transition-all sm:px-3 sm:text-[11px] ${
                    active
                      ? "translate-y-[2px] border-[#cbbba0] bg-[#f7f2e7] font-bold text-[#1f1a14] shadow-[0_-2px_8px_rgba(0,0,0,0.3)]"
                      : "border-[#4b3e31] bg-[#2a221b]/90 text-[#d8cbb5] hover:bg-[#3a2f25] hover:text-[#fff7e8]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              onPlaySound?.("click");
              onClose();
            }}
            aria-label="Close sketchbook"
            className="flex cursor-pointer items-center gap-1.5 rounded-[4px] border border-[#d6c9b2]/45 bg-[#1a1510]/95 px-3 py-1 font-mono-code text-[11px] text-[#f5efe2] shadow-[0_4px_14px_rgba(0,0,0,0.45)] transition-colors hover:bg-[#f5efe2] hover:text-[#18130e]"
          >
            <span>Close Desk Book</span>
            <span className="text-sm leading-none">×</span>
          </button>
        </div>

        {/* Physical Skeuomorphic Leather Cover + Stacked Page Edges + Twin-Wire Notebook */}
        <div className="nb-leather-cover relative rounded-[10px] p-2 sm:p-3.5 md:p-4">
          {/* Crimson silk ribbon bookmark peeking out bottom-right */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-14 -bottom-4 z-0 hidden h-8 w-5 rotate-[-3deg] bg-gradient-to-b from-[#962d26] to-[#6b1a15] shadow-[0_4px_8px_rgba(0,0,0,0.5)] md:block"
            style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 76%, 0 100%)" }}
          />

          <div
            key={`${spreadIdx}-${turnDir}`}
            className={`relative z-10 grid min-h-[70dvh] max-h-[82dvh] grid-cols-1 overflow-hidden rounded-[6px] md:h-[min(78dvh,610px)] md:min-h-[540px] md:grid-cols-[1fr_28px_1fr] ${
              turnDir === "next" ? "nb-turn-next" : "nb-turn-prev"
            }`}
          >
            {/* ================= LEFT PAGE ================= */}
            <div className="relative flex min-h-0 flex-col">
              {/* Outer left stacked paper thickness slab */}
              <div
                aria-hidden="true"
                className="nb-page-deckle-left pointer-events-none absolute inset-y-1 left-0 z-20 hidden w-[5px] border-r border-[#c8b99e] md:block"
              />
              <div className="nb-paper-sheet nb-page-left-shadow nb-paper-scroll relative flex h-full flex-col justify-between overflow-y-auto px-5 py-5 text-[#221c15] sm:px-7 sm:py-6 md:pl-8 md:pr-7">
                {/* Faint Red Vertical Margin Rule */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-6 hidden w-[1px] bg-[#c95348]/22 sm:block md:left-9"
                />

                {/* Top Margin Metadata */}
                <div className="relative z-10 flex items-center justify-between border-b border-[#3a3026]/15 pb-2 text-[10px] text-[#5e5142]">
                  <span className="font-mono-code uppercase tracking-[0.16em]">
                    JAZZ · STUDIO LOGBOOK
                  </span>
                  <span className="font-handwriting text-[17px] leading-none text-[#8d362b]">
                    vol. 2026 / p.{leftPageNum}
                  </span>
                </div>

                {/* LEFT PAGE CONTENT BY SPREAD */}
                <div className="relative z-10 my-auto py-4">
                  {/* SPREAD 0 · LEFT: Editorial Masthead, Portrait & Bio */}
                  {spreadIdx === 0 && (
                    <div className="space-y-4">
                      <div className="relative">
                        <p className="font-handwriting text-xl text-[#b23b2e]">
                          notebook · edition iv
                        </p>
                        <h2 className="font-editorial text-4xl leading-[0.95] font-bold tracking-tight text-[#1a1510] sm:text-5xl">
                          UI / UX
                          <span className="block italic font-normal text-[#463a2e]">Designer</span>
                        </h2>
                        <span className="font-handwriting mt-1 inline-block -rotate-2 bg-[#f5e37c]/65 px-2 py-0.5 text-lg font-semibold text-[#1f1a14]">
                          Hey, I&apos;m Jasmin Rathod (Jazz)
                        </span>
                      </div>

                      <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
                        <div className="relative sm:col-span-5">
                          <TapeStrip className="absolute -top-2.5 left-1/2 z-10 -translate-x-1/2 -rotate-3" />
                          <div className="-rotate-2 border border-[#cabba0] bg-[#fffcf5] p-1.5 shadow-[0_6px_14px_rgba(32,24,14,0.18)]">
                            <img
                              src="/about-jasmin.jpg"
                              alt="Jasmin Rathod — UI/UX Designer"
                              className="aspect-[4/4.6] w-full object-cover object-top grayscale contrast-110 transition-all duration-300 hover:grayscale-0"
                            />
                            <p className="font-handwriting mt-1 text-center text-sm leading-tight text-[#3f352b]">
                              Jasmin · KOKO STUDIO
                            </p>
                          </div>
                        </div>

                        <div className="space-y-2.5 sm:col-span-7">
                          <p className="font-editorial text-[13.5px] leading-relaxed text-[#2c241c]">
                            I&apos;m a passionate UI/UX Designer with{" "}
                            <strong className="underline decoration-[#b23b2e]/70 decoration-wavy underline-offset-4">
                              1+ year of experience at KOKO STUDIO
                            </strong>
                            . I enjoy transforming ideas into meaningful digital experiences through
                            creative thinking, user-focused design, and sharp attention to detail.
                          </p>
                          <div className="rounded-[2px] border border-dashed border-[#6e5d4a]/45 bg-[#efe7d4]/65 px-3 py-2">
                            <p className="font-mono-code text-[9.5px] uppercase tracking-wider text-[#5b4d3c]">
                              {heroBio}
                            </p>
                            <p className="font-handwriting mt-0.5 text-[19px] leading-snug text-[#1b1611]">
                              {heroPoints.join(" · ")}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SPREAD 1 · LEFT: Experience, Expertise & My Focus */}
                  {spreadIdx === 1 && (
                    <div className="space-y-4">
                      <div className="flex items-end justify-between border-b border-[#3a3026]/20 pb-2">
                        <div>
                          <p className="font-handwriting text-lg text-[#b23b2e]">
                            field notes &amp; background
                          </p>
                          <h2 className="font-editorial text-3xl font-bold text-[#1a1510]">
                            Experience &amp; Craft
                          </h2>
                        </div>
                        <span className="font-handwriting -rotate-3 rounded-full border border-[#b23b2e]/65 px-2.5 py-0.5 text-sm font-semibold text-[#b23b2e]">
                          1+ Year Pro
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        {experienceRows.map((row, idx) => (
                          <div
                            key={row.id}
                            className="relative rounded-[3px] border border-[#b9aa90] bg-[#fbf7ed]/90 px-3.5 py-2.5 shadow-[0_2px_6px_rgba(32,24,14,0.08)]"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <h3 className="font-editorial text-base font-bold text-[#1a1510]">
                                0{idx + 1}. {row.title}
                              </h3>
                              <span className="font-mono-code rounded-[2px] border border-[#4a3e31]/30 bg-[#ede4cf] px-1.5 py-0.5 text-[9.5px] font-semibold text-[#3f3428]">
                                {row.period}
                              </span>
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-[#463a2e]">
                              {row.subtitle}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 pt-1 text-[#9e3328]">
                        <MarginArrowSvg className="w-8 rotate-180 scale-y-[-1]" />
                        <p className="font-handwriting text-[17px] leading-tight">
                          note: always prototype real interactions before shipping polish!
                        </p>
                      </div>
                    </div>
                  )}

                  {/* SPREAD 2 · LEFT: Selected Work Grid */}
                  {spreadIdx === 2 && (
                    <div className="space-y-3">
                      <div className="flex items-baseline justify-between">
                        <div>
                          <p className="font-handwriting text-lg text-[#b23b2e]">
                            studio index · click any card
                          </p>
                          <h2 className="font-editorial text-3xl font-bold text-[#1a1510]">
                            Selected Work
                          </h2>
                        </div>
                        <span className="font-mono-code text-[10px] text-[#5e5142]">
                          {projects.length} pieces
                        </span>
                      </div>

                      <div className="grid max-h-[370px] grid-cols-2 gap-2.5 overflow-y-auto pr-1 nb-paper-scroll">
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
                              className={`group relative cursor-pointer border p-1.5 text-left transition-all ${
                                isSelected
                                  ? "border-[#1a1510] bg-[#fffcf4] shadow-[3px_3px_0_#2b2219]"
                                  : "border-[#c7b89c] bg-[#f4ecda]/70 hover:border-[#5f503f] hover:bg-[#fbf7ed]"
                              }`}
                            >
                              <div className="aspect-[16/10] w-full overflow-hidden bg-[#ded4c0]">
                                <img
                                  src={proj.image}
                                  alt={proj.alt}
                                  loading="lazy"
                                  className={`h-full w-full object-cover transition-all duration-300 ${
                                    isSelected
                                      ? "grayscale-0"
                                      : "grayscale group-hover:scale-105 group-hover:grayscale-0"
                                  }`}
                                />
                              </div>
                              <div className="mt-1.5 flex items-baseline justify-between gap-1">
                                <span className="font-editorial text-xs font-bold text-[#1a1510]">
                                  {proj.name}
                                </span>
                                <span className="font-mono-code text-[9px] text-[#5e5142]">
                                  {proj.year}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* SPREAD 3 · LEFT: Memories Polaroid Scrapbook */}
                  {spreadIdx === 3 && (
                    <div className="space-y-3">
                      <div>
                        <p className="font-handwriting text-lg text-[#b23b2e]">
                          visual diary · life off-screen
                        </p>
                        <h2 className="font-editorial text-3xl font-bold text-[#1a1510]">
                          Moments &amp; Inspiration
                        </h2>
                      </div>
                      <div className="grid grid-cols-3 gap-2.5 pt-1">
                        {memories.map((src, idx) => {
                          const captions = [
                            "Pine trail",
                            "Ridge mist",
                            "Creek walk",
                            "Sky study",
                            "Summit air"
                          ];
                          const tilts = [
                            "-rotate-2",
                            "rotate-1",
                            "-rotate-1",
                            "rotate-2",
                            "-rotate-2"
                          ];
                          return (
                            <div
                              key={src}
                              className={`relative border border-[#c7b89c] bg-[#fffcf5] p-1 pb-2 shadow-[0_4px_10px_rgba(32,24,14,0.16)] transition-transform duration-200 hover:z-10 hover:rotate-0 hover:scale-105 ${tilts[idx % tilts.length]}`}
                            >
                              <TapeStrip className="mx-auto -mt-2.5 mb-1 h-2.5 w-8" />
                              <img
                                src={src}
                                alt={captions[idx] || "Memory"}
                                loading="lazy"
                                className="aspect-square w-full object-cover grayscale contrast-110 transition-all duration-300 hover:grayscale-0"
                              />
                              <p className="font-handwriting mt-1 text-center text-xs text-[#3b3126]">
                                {captions[idx] || `Frame 0${idx + 1}`}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                      <p className="font-handwriting text-right text-[16px] text-[#5c4d3c]">
                        hover any frame to reveal full colour ↗
                      </p>
                    </div>
                  )}

                  {/* SPREAD 4 · LEFT: Interactive Postcard Contact Form */}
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
                      className="space-y-2.5"
                    >
                      <div>
                        <p className="font-handwriting text-lg text-[#b23b2e]">
                          write a page · let&apos;s collaborate
                        </p>
                        <h2 className="font-editorial text-3xl font-bold text-[#1a1510]">
                          Send a Note
                        </h2>
                      </div>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <input
                          type="text"
                          placeholder="Your name"
                          value={noteFrom}
                          onChange={(e) => setNoteFrom(e.target.value)}
                          className="border-b border-[#5b4b3a]/45 bg-transparent px-1 py-1.5 font-handwriting text-lg text-[#1d1711] placeholder:text-[#867661] focus:border-[#b23b2e] focus:outline-none"
                        />
                        <input
                          type="email"
                          placeholder="Your email"
                          value={noteEmail}
                          onChange={(e) => setNoteEmail(e.target.value)}
                          className="border-b border-[#5b4b3a]/45 bg-transparent px-1 py-1.5 font-handwriting text-lg text-[#1d1711] placeholder:text-[#867661] focus:border-[#b23b2e] focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {["UI/UX Design", "Product", "Webflow / Framer", "Branding"].map((topic) => (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => setNoteTopic(topic)}
                            className={`cursor-pointer rounded-[2px] border px-2 py-0.5 font-mono-code text-[9.5px] transition-colors ${
                              noteTopic === topic
                                ? "border-[#1a1510] bg-[#1a1510] font-bold text-[#f7f2e7]"
                                : "border-[#8d7c66]/50 text-[#4b3e30] hover:border-[#1a1510]"
                            }`}
                          >
                            {topic}
                          </button>
                        ))}
                      </div>
                      <textarea
                        rows={3}
                        placeholder="Write your idea or brief here..."
                        value={noteMsg}
                        onChange={(e) => setNoteMsg(e.target.value)}
                        className="w-full resize-none border border-[#8d7c66]/45 bg-[#fcf8ee]/80 px-2.5 py-2 font-handwriting text-lg leading-snug text-[#1d1711] placeholder:text-[#867661] focus:border-[#1a1510] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="w-full cursor-pointer border border-[#1a1510] bg-[#1a1510] py-2 font-mono-code text-[11px] font-bold uppercase tracking-wider text-[#f7f2e7] shadow-[3px_3px_0_#9b8970] transition-transform hover:-translate-y-0.5"
                      >
                        {noteSent ? "✓ Note Stamped & Sent to Jazz" : "Stamp & Send Note →"}
                      </button>
                    </form>
                  )}
                </div>

                {/* Bottom Footer + Left Page Curl Corner */}
                <div className="relative z-10 flex items-center justify-between border-t border-[#3a3026]/15 pt-2 text-[10px] text-[#5e5142]">
                  {spreadIdx > 0 ? (
                    <button
                      type="button"
                      onClick={() => goToSpread(spreadIdx - 1)}
                      className="cursor-pointer font-mono-code font-semibold text-[#3f3428] underline-offset-2 hover:text-[#b23b2e] hover:underline"
                    >
                      ← Prev Spread
                    </button>
                  ) : (
                    <span className="font-handwriting text-sm text-[#786855]">
                      front cover inner
                    </span>
                  )}
                  <span className="font-mono-code tabular-nums">p. {leftPageNum}</span>
                </div>

                {spreadIdx > 0 && (
                  <button
                    type="button"
                    aria-label="Previous page curl"
                    onClick={() => goToSpread(spreadIdx - 1)}
                    className="nb-curl-btn group pointer-events-auto absolute bottom-0 left-0 z-30 h-11 w-11 cursor-pointer focus:outline-none"
                  >
                    <span className="nb-curl-left pointer-events-none block h-7 w-7" />
                  </button>
                )}
              </div>
            </div>

            {/* ================= CENTER TWIN-WIRE SPIRAL SPINE ================= */}
            <div
              aria-hidden="true"
              className="relative hidden flex-col items-center justify-between bg-gradient-to-r from-[#d2c3a8] via-[#4a3e31] to-[#d2c3a8] py-3 md:flex"
            >
              {WIRE_LOOPS.map((ring) => (
                <div key={ring} className="relative flex w-full items-center justify-center">
                  {/* Punched paper holes on left & right pages */}
                  <span className="absolute -left-[5px] h-2 w-2 rounded-full bg-[#241c14] shadow-inner" />
                  <span className="absolute -right-[5px] h-2 w-2 rounded-full bg-[#241c14] shadow-inner" />
                  {/* Twin metallic wire coil */}
                  <div className="h-[5px] w-[36px] rounded-full border border-[#2a241d]/60 bg-gradient-to-b from-[#d9d6cf] via-[#757069] to-[#231f1b] shadow-[0_2px_3px_rgba(0,0,0,0.45)]" />
                </div>
              ))}
            </div>

            {/* Mobile horizontal spiral divider */}
            <div
              aria-hidden="true"
              className="flex h-3 w-full items-center justify-around bg-[#2a221b] md:hidden"
            >
              {WIRE_LOOPS.slice(0, 10).map((ring) => (
                <span
                  key={ring}
                  className="h-3.5 w-1.5 rounded-full bg-gradient-to-r from-[#e2ded7] to-[#615b53] shadow"
                />
              ))}
            </div>

            {/* ================= RIGHT PAGE ================= */}
            <div className="relative flex min-h-0 flex-col">
              {/* Outer right stacked paper thickness slab */}
              <div
                aria-hidden="true"
                className="nb-page-deckle-right pointer-events-none absolute inset-y-1 right-0 z-20 hidden w-[5px] border-l border-[#c8b99e] md:block"
              />
              <div className="nb-paper-sheet nb-page-right-shadow nb-paper-scroll relative flex h-full flex-col justify-between overflow-y-auto px-5 py-5 text-[#221c15] sm:px-7 sm:py-6 md:pl-7 md:pr-8">
                {/* Top Margin Metadata */}
                <div className="relative z-10 flex items-center justify-between border-b border-[#3a3026]/15 pb-2 text-[10px] text-[#5e5142]">
                  <span className="font-handwriting text-[17px] leading-none text-[#3d4d6b]">
                    sketches &amp; annotations
                  </span>
                  <span className="font-mono-code tabular-nums">p.{rightPageNum} / 10</span>
                </div>

                {/* RIGHT PAGE CONTENT BY SPREAD */}
                <div className="relative z-10 my-auto py-4">
                  {/* SPREAD 0 · RIGHT: Hand-Sketched Wireframe + Table of Contents */}
                  {spreadIdx === 0 && (
                    <div className="space-y-4">
                      {/* Wireframe Sketch Card matching desk notebook illustration */}
                      <div className="relative border border-[#3a3026]/35 bg-[#fbf7ed]/90 p-3.5 shadow-[0_3px_10px_rgba(32,24,14,0.08)]">
                        <div className="flex items-center justify-between border-b border-[#3a3026]/20 pb-1.5">
                          <span className="font-mono-code text-[10px] font-bold tracking-widest uppercase text-[#1a1510]">
                            WIREFRAME &amp; SYSTEMS SKETCH
                          </span>
                          <span className="font-handwriting text-base text-[#b23b2e]">fig. 01</span>
                        </div>
                        <div className="mt-3 grid grid-cols-3 gap-2">
                          {[0, 1, 2].map((box) => (
                            <div
                              key={box}
                              className="flex aspect-[4/3] items-center justify-center border border-[#3a3026]/45 bg-[#f2e9d6]/70"
                            >
                              <svg viewBox="0 0 40 30" className="h-full w-full text-[#4d4134]/75">
                                <line x1="2" y1="2" x2="38" y2="28" stroke="currentColor" strokeWidth="1" />
                                <line x1="38" y1="2" x2="2" y2="28" stroke="currentColor" strokeWidth="1" />
                              </svg>
                            </div>
                          ))}
                        </div>
                        <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 font-handwriting text-[17px] text-[#2a221a]">
                          <span>• User Research</span>
                          <span>• Design Systems</span>
                          <span>• Interactive UI</span>
                        </div>
                      </div>

                      {/* Quick Index Tabs inside Page 02 */}
                      <div className="space-y-1.5">
                        <p className="font-mono-code text-[10px] uppercase tracking-widest text-[#6b5c49]">
                          Inside This Sketchbook
                        </p>
                        {SPREAD_TABS.slice(1).map((tab) => (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => goToSpread(tab.id)}
                            className="flex w-full cursor-pointer items-center justify-between border-b border-dashed border-[#6b5c49]/35 py-1.5 text-left transition-colors hover:border-[#1a1510] hover:pl-1.5"
                          >
                            <span className="font-editorial text-sm font-semibold text-[#1a1510]">
                              {tab.label}
                            </span>
                            <span className="font-handwriting text-base text-[#b23b2e]">
                              turn page →
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* SPREAD 1 · RIGHT: Tools & How Projects Run */}
                  {spreadIdx === 1 && (
                    <div className="space-y-4">
                      <div>
                        <p className="font-handwriting text-lg text-[#b23b2e]">
                          everyday kit · software stamps
                        </p>
                        <h3 className="font-editorial text-2xl font-bold text-[#1a1510]">
                          Tools I Design With
                        </h3>
                        <div className="mt-2.5 grid grid-cols-3 gap-2">
                          {tools.map((tool) => (
                            <div
                              key={tool.id}
                              className="flex items-center justify-center border border-[#3a3026]/35 bg-[#fbf7ed] px-2 py-2 text-center shadow-[2px_2px_0_rgba(34,26,18,0.14)]"
                            >
                              <span className="font-mono-code text-[10.5px] font-bold text-[#1d1711]">
                                {tool.name}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="border-t border-[#3a3026]/20 pt-3">
                        <p className="font-mono-code text-[10px] uppercase tracking-widest text-[#5e5142]">
                          4-Stage Workflow
                        </p>
                        <div className="mt-2 space-y-2">
                          {processSteps.map((st, idx) => (
                            <div
                              key={st.title}
                              className="flex items-start gap-2.5 border-l-2 border-[#b23b2e]/55 pl-2.5"
                            >
                              <span className="font-handwriting text-lg leading-none font-bold text-[#b23b2e]">
                                {idx + 1}.
                              </span>
                              <div>
                                <p className="font-editorial text-xs font-bold text-[#1a1510]">
                                  {st.title}{" "}
                                  <span className="font-mono-code font-normal text-[10px] text-[#6b5c49]">
                                    ({st.time})
                                  </span>
                                </p>
                                <p className="text-[11px] leading-snug text-[#463a2e]">{st.desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SPREAD 2 · RIGHT: Active Project Case Study Sheet */}
                  {spreadIdx === 2 && activeWork && (
                    <div className="space-y-3">
                      <div className="relative">
                        <TapeStrip className="absolute -top-2 right-5 z-10 rotate-3" />
                        <div className="border border-[#c7b89c] bg-[#fffcf5] p-2 shadow-[0_6px_14px_rgba(32,24,14,0.16)]">
                          <img
                            src={activeWork.image}
                            alt={activeWork.alt}
                            className="aspect-[16/9] w-full object-cover"
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#3a3026]/20 pb-1.5">
                        <h3 className="font-editorial text-2xl font-bold text-[#1a1510]">
                          {activeWork.name}
                        </h3>
                        <span className="font-mono-code rounded-[2px] border border-[#4a3e31]/40 bg-[#efe7d4] px-2 py-0.5 text-[10px] text-[#3a3026]">
                          {activeWork.category} · {activeWork.year}
                        </span>
                      </div>

                      <p className="font-editorial text-[13.5px] leading-relaxed text-[#2c241c]">
                        {activeWork.summary}
                      </p>

                      <div className="flex items-start gap-2 rounded-[2px] bg-[#f5e37c]/35 px-3 py-2">
                        <span className="font-handwriting text-lg font-bold text-[#9e3328]">
                          note:
                        </span>
                        <p className="font-handwriting text-[17px] leading-tight text-[#2a2219]">
                          {activeWork.alt}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* SPREAD 3 · RIGHT: Design Services Ledger */}
                  {spreadIdx === 3 && (
                    <div className="space-y-3">
                      <div>
                        <p className="font-handwriting text-lg text-[#b23b2e]">
                          studio menu · clear scopes
                        </p>
                        <h3 className="font-editorial text-2xl font-bold text-[#1a1510]">
                          Capabilities &amp; Services
                        </h3>
                      </div>

                      <div className="divide-y divide-dashed divide-[#6b5c49]/40 border-y border-[#3a3026]/25">
                        {services.map((srv) => (
                          <div key={srv.title} className="py-2.5">
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="font-editorial text-base font-bold text-[#1a1510]">
                                {srv.title}
                              </span>
                              <span className="font-mono-code text-[10px] font-bold text-[#3d4d6b]">
                                {srv.price} · {srv.time}
                              </span>
                            </div>
                            <p className="mt-0.5 text-[11.5px] text-[#463a2e]">{srv.desc}</p>
                            <p className="font-handwriting mt-0.5 text-sm text-[#6b5c49]">
                              {srv.items.join(" · ")}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* SPREAD 4 · RIGHT: Studio Colophon & Direct Details */}
                  {spreadIdx === 4 && (
                    <div className="space-y-4">
                      <div>
                        <p className="font-handwriting text-lg text-[#b23b2e]">
                          colophon · keep in touch
                        </p>
                        <h3 className="font-editorial text-3xl font-bold text-[#1a1510]">
                          Jazz · Studio Card
                        </h3>
                      </div>

                      <div className="relative -rotate-1 border border-[#c7b89c] bg-[#fffcf5] p-4 shadow-[4px_6px_14px_rgba(32,24,14,0.16)]">
                        <TapeStrip className="absolute -top-2.5 left-1/2 -translate-x-1/2 rotate-2" />
                        <p className="font-editorial text-lg font-bold text-[#1a1510]">
                          Jasmin Rathod
                        </p>
                        <p className="font-mono-code text-[10.5px] uppercase tracking-widest text-[#b23b2e]">
                          UI/UX Designer · KOKO STUDIO
                        </p>
                        <div className="mt-3 space-y-1.5 border-t border-dashed border-[#8d7c66]/45 pt-3 text-xs text-[#3b3126]">
                          <p>
                            <strong>Focus:</strong> Product UI, Wireframing &amp; Interactive
                            Prototypes
                          </p>
                          <p>
                            <strong>Tools:</strong> Figma · Adobe XD · Framer · Photoshop ·
                            Illustrator
                          </p>
                          <p>
                            <strong>Elsewhere:</strong> Instagram · Behance · LinkedIn
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-2 text-[#3d4d6b]">
                          <MarginArrowSvg className="w-7" />
                          <span className="font-handwriting text-xl">
                            crafted inside Retro Desk
                          </span>
                        </div>
                        <span className="font-handwriting -rotate-3 text-2xl font-bold text-[#1a1510]">
                          — Jazz
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Footer + Interactive Right Page Curl Corner */}
                <div className="relative z-10 flex items-center justify-between border-t border-[#3a3026]/15 pt-2 text-[10px] text-[#5e5142]">
                  <span className="font-mono-code tabular-nums">p. {rightPageNum}</span>
                  {spreadIdx < SPREAD_TABS.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => goToSpread(spreadIdx + 1)}
                      className="cursor-pointer font-mono-code font-semibold text-[#3f3428] underline-offset-2 hover:text-[#b23b2e] hover:underline"
                    >
                      Next Spread →
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => goToSpread(0)}
                      className="cursor-pointer font-mono-code font-semibold text-[#3f3428] underline-offset-2 hover:text-[#b23b2e] hover:underline"
                    >
                      ↺ Back to Cover
                    </button>
                  )}
                </div>

                {spreadIdx < SPREAD_TABS.length - 1 && (
                  <button
                    type="button"
                    aria-label="Next page curl"
                    onClick={() => goToSpread(spreadIdx + 1)}
                    className="nb-curl-btn group pointer-events-auto absolute right-0 bottom-0 z-30 h-11 w-11 cursor-pointer focus:outline-none"
                  >
                    <span className="nb-curl-right pointer-events-none ml-auto mt-auto block h-7 w-7" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
