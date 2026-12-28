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
        className="pointer-events-none absolute -top-[2px] -left-[2px] h-2 w-2 border-t-[1.5px] border-l-[1.5px] border-[#3b3126]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-[2px] -right-[2px] h-2 w-2 border-t-[1.5px] border-r-[1.5px] border-[#3b3126]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[2px] -left-[2px] h-2 w-2 border-b-[1.5px] border-l-[1.5px] border-[#3b3126]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[2px] -bottom-[2px] h-2 w-2 border-r-[1.5px] border-b-[1.5px] border-[#3b3126]/60"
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
  const [mobileSide, setMobileSide] = useState("left");

  const [noteFrom, setNoteFrom] = useState("");
  const [noteEmail, setNoteEmail] = useState("");
  const [noteTopic, setNoteTopic] = useState("UI/UX Design");
  const [noteMsg, setNoteMsg] = useState("");
  const [noteSent, setNoteSent] = useState(false);

  const goToSpread = (targetIdx, side = "left") => {
    const clamped = Math.max(0, Math.min(SPREADS.length - 1, targetIdx));
    if (clamped === spreadIdx && side === mobileSide) return;
    setTurnDir(clamped >= spreadIdx ? "next" : "prev");
    setSpreadIdx(clamped);
    setMobileSide(side);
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

  const renderLeftBody = () => (
    <>
      {/* SPREAD I · LEFT: Cover Titleplate & Portrait */}
      {spreadIdx === 0 && (
        <div className="space-y-3 lg:space-y-4">
          <div>
            <p className="font-handwriting text-[16px] leading-none text-[#3d4c66]/85 lg:text-[18px]">
              field monograph · 2026
            </p>
            <h2 className="font-editorial mt-1 text-3xl leading-[0.94] font-semibold tracking-tight text-[#1a1612] lg:text-[42px]">
              UI / UX
              <span className="block italic font-normal text-[#383028]">Designer</span>
            </h2>
            <div className="mt-1.5 h-[1px] w-14 bg-[#2c241c]/35" />
          </div>

          <div className="grid grid-cols-12 items-start gap-3.5 lg:gap-4">
            <div className="col-span-5">
              <div className="relative bg-[#e6decb]/85 p-1 shadow-[0_2px_8px_rgba(30,22,14,0.16)]">
                <PhotoCornerMounts />
                <img
                  src="/about-jasmin.jpg"
                  alt="Jasmin Rathod"
                  className="aspect-[4/4.7] w-full object-cover object-top grayscale contrast-110 transition-all duration-500 hover:grayscale-0"
                />
              </div>
              <p className="font-handwriting mt-1 text-center text-[13px] text-[#4c4237]/85 lg:text-[14px]">
                fig. 1 — Jasmin Rathod
              </p>
            </div>

            <div className="col-span-7 space-y-2 lg:space-y-2.5">
              <p className="font-editorial text-[13px] leading-snug font-semibold text-[#1a1612] lg:text-[14.5px]">
                Hello, I&apos;m Jasmin Rathod.
              </p>
              <p className="font-editorial text-[11px] leading-[1.6] text-[#2a231c] lg:text-[12px]">
                <span className="font-editorial float-left mr-1.5 text-2xl leading-[0.82] font-bold text-[#1a1612] lg:text-3xl">
                  I
                </span>
                &apos;m a passionate UI/UX Designer with 1+ year of experience at{" "}
                <span className="italic">KOKO STUDIO</span>. I enjoy transforming ideas into
                meaningful digital experiences through creative thinking, user-focused design, and
                quiet attention to detail.
              </p>

              <div className="border-l border-[#2c241c]/30 pl-2.5 pt-0.5">
                <p className="font-chivo text-[8px] tracking-[0.14em] uppercase text-[#665b4d] lg:text-[8.5px]">
                  {heroBio}
                </p>
                <p className="font-handwriting mt-0.5 text-[15px] leading-snug text-[#233247]/90 lg:text-[17px]">
                  {heroPoints.join(" · ")}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SPREAD II · LEFT: Experience & Craft */}
      {spreadIdx === 1 && (
        <div className="space-y-3.5 lg:space-y-4">
          <div>
            <p className="font-handwriting text-[16px] text-[#3d4c66]/85 lg:text-[18px]">
              practice &amp; background
            </p>
            <h2 className="font-editorial text-2xl font-semibold text-[#1a1612] lg:text-3xl">
              Experience &amp; Craft
            </h2>
          </div>

          <div className="divide-y divide-[#2c241c]/18 border-y border-[#2c241c]/25">
            {experienceRows.map((row, idx) => (
              <div key={row.id} className="py-2.5 lg:py-3">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-editorial text-[13.5px] font-semibold text-[#1a1612] lg:text-[14.5px]">
                    0{idx + 1}. {row.title}
                  </span>
                  <span className="font-chivo text-[8.5px] tracking-wider uppercase text-[#665b4d] lg:text-[9px]">
                    {row.period}
                  </span>
                </div>
                <p className="font-editorial mt-0.5 text-[11px] leading-relaxed text-[#3a3128] lg:text-[12px]">
                  {row.subtitle}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 text-[#4c4237]/85">
            <MarginInkCurve className="w-6 -scale-x-100" />
            <p className="font-handwriting text-[15px] leading-tight lg:text-[16.5px]">
              note: clarity in early flows prevents friction in production.
            </p>
          </div>
        </div>
      )}

      {/* SPREAD III · LEFT: Selected Work Index */}
      {spreadIdx === 2 && (
        <div className="space-y-2.5">
          <div className="flex items-baseline justify-between border-b border-[#2c241c]/20 pb-1">
            <h2 className="font-editorial text-2xl font-semibold text-[#1a1612] lg:text-3xl">
              Works Index
            </h2>
            <span className="font-handwriting text-[15px] text-[#3d4c66]/85">
              tap to inspect plate →
            </span>
          </div>

          <div className="nb-paper-scroll grid max-h-[290px] grid-cols-2 gap-x-3 gap-y-2.5 overflow-y-auto pr-1 lg:max-h-[345px]">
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
                  className={`group cursor-pointer border-b pb-1.5 text-left transition-all ${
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
                  <div className="mt-1 flex items-baseline justify-between gap-1">
                    <span
                      className={`font-editorial text-[11.5px] lg:text-[12px] ${
                        isSelected ? "font-bold underline" : "font-medium"
                      } text-[#1a1612]`}
                    >
                      {proj.name}
                    </span>
                    <span className="font-chivo text-[8.5px] text-[#665b4d]">{proj.year}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* SPREAD IV · LEFT: Visual Diary Photographic Plates */}
      {spreadIdx === 3 && (
        <div className="space-y-3">
          <div>
            <p className="font-handwriting text-[16px] text-[#3d4c66]/85 lg:text-[18px]">
              photographic plates · offline observations
            </p>
            <h2 className="font-editorial text-2xl font-semibold text-[#1a1612] lg:text-3xl">
              Memory Archive
            </h2>
          </div>
          <div className="grid grid-cols-3 gap-2.5 pt-1 lg:gap-3">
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
                  <div className="relative bg-[#e6decb]/85 p-1 shadow-[0_2px_6px_rgba(30,22,14,0.16)]">
                    <PhotoCornerMounts />
                    <img
                      src={src}
                      alt={captions[idx] || "Memory"}
                      loading="lazy"
                      className="aspect-square w-full object-cover grayscale contrast-110 transition-all duration-500 group-hover:grayscale-0"
                    />
                  </div>
                  <p className="font-handwriting mt-1 text-center text-[13px] text-[#4c4237]/85">
                    {captions[idx] || `plate 0${idx + 1}`}
                  </p>
                </div>
              );
            })}
          </div>
          <p className="font-handwriting text-right text-[14px] text-[#5e5244]/85">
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
          className="space-y-2.5"
        >
          <div>
            <p className="font-handwriting text-[16px] text-[#3d4c66]/85 lg:text-[18px]">
              direct correspondence
            </p>
            <h2 className="font-editorial text-2xl font-semibold text-[#1a1612] lg:text-3xl">
              Write a Letter
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <input
              type="text"
              placeholder="From (Your name)"
              value={noteFrom}
              onChange={(e) => setNoteFrom(e.target.value)}
              className="border-b border-[#2c241c]/35 bg-transparent py-1 font-handwriting text-[17px] text-[#1a1612] placeholder:text-[#867a68] focus:border-[#1a1612] focus:outline-none"
            />
            <input
              type="email"
              placeholder="Return email"
              value={noteEmail}
              onChange={(e) => setNoteEmail(e.target.value)}
              className="border-b border-[#2c241c]/35 bg-transparent py-1 font-handwriting text-[17px] text-[#1a1612] placeholder:text-[#867a68] focus:border-[#1a1612] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2.5 font-chivo text-[8.5px] uppercase tracking-wider lg:text-[9px]">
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
            className="w-full resize-none border-y border-[#2c241c]/25 bg-transparent py-1.5 font-handwriting text-[17px] text-[#1a1612] placeholder:text-[#867a68] focus:border-[#1a1612] focus:outline-none"
            style={{
              backgroundImage:
                "repeating-linear-gradient(transparent, transparent 25px, rgba(44,36,28,0.12) 26px)",
              lineHeight: "26px"
            }}
          />

          <button
            type="submit"
            className="cursor-pointer border border-[#1a1612] px-4 py-1.5 font-chivo text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#1a1612] transition-colors hover:bg-[#1a1612] hover:text-[#f7f2e7]"
          >
            {noteSent ? "Stamped & Recorded ✓" : "Send Correspondence →"}
          </button>
        </form>
      )}
    </>
  );

  const renderRightBody = () => (
    <>
      {/* SPREAD I · RIGHT: Wireframe Figure Sketch + Contents */}
      {spreadIdx === 0 && (
        <div className="space-y-4">
          <div className="border border-[#2c241c]/25 p-3 lg:p-3.5">
            <div className="flex items-baseline justify-between border-b border-[#2c241c]/18 pb-1">
              <span className="font-chivo text-[8.5px] font-semibold tracking-[0.18em] uppercase text-[#3b3126]">
                WIREFRAME STUDY · FIG. 02
              </span>
              <span className="font-handwriting text-[15px] text-[#3d4c66]/85">
                layout proportions
              </span>
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {[0, 1, 2].map((b) => (
                <div key={b} className="aspect-[4/3] border border-[#2c241c]/45 bg-[#ebe3d2]/45">
                  <svg viewBox="0 0 40 30" className="h-full w-full text-[#3a3025]/70">
                    <line x1="1" y1="1" x2="39" y2="29" stroke="currentColor" strokeWidth="0.8" />
                    <line x1="39" y1="1" x2="1" y2="29" stroke="currentColor" strokeWidth="0.8" />
                  </svg>
                </div>
              ))}
            </div>
            <p className="font-handwriting mt-2 text-[15px] text-[#3a3128]/90 lg:text-[16px]">
              • User Research &nbsp; • Design Systems &nbsp; • Interactive UI
            </p>
          </div>

          <div>
            <p className="font-chivo mb-1 text-[8.5px] tracking-[0.2em] uppercase text-[#665b4d]">
              Table of Contents
            </p>
            <div className="divide-y divide-dotted divide-[#2c241c]/35 border-y border-[#2c241c]/25">
              {SPREADS.slice(1).map((sp) => (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => goToSpread(sp.id, "left")}
                  className="flex w-full cursor-pointer items-baseline justify-between py-1.5 text-left transition-all hover:pl-1.5 lg:py-2"
                >
                  <span className="font-editorial text-[12.5px] font-medium text-[#1a1612] lg:text-[13.5px]">
                    <span className="mr-2 italic text-[#665b4d]">{sp.roman}.</span>
                    {sp.title}
                  </span>
                  <span className="font-chivo text-[9px] text-[#665b4d]">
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
        <div className="space-y-3.5 lg:space-y-4">
          <div>
            <p className="font-handwriting text-[16px] text-[#3d4c66]/85 lg:text-[18px]">
              instruments &amp; workflow
            </p>
            <h3 className="font-editorial text-xl font-semibold text-[#1a1612] lg:text-2xl">
              Tools I Design With
            </h3>
            <div className="mt-2 grid grid-cols-3 gap-x-3 gap-y-1.5 border-y border-[#2c241c]/22 py-2.5">
              {tools.map((tool, i) => (
                <div key={tool.id} className="flex items-baseline gap-1.5">
                  <span className="font-editorial text-[10.5px] italic text-[#665b4d]">
                    {i + 1}.
                  </span>
                  <span className="font-chivo text-[9.5px] font-semibold text-[#1a1612] lg:text-[10.5px]">
                    {tool.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="font-chivo mb-1.5 text-[8.5px] tracking-[0.2em] uppercase text-[#665b4d]">
              Four-Stage Studio Process
            </p>
            <div className="space-y-2">
              {processSteps.map((st, idx) => (
                <div key={st.title} className="border-l border-[#2c241c]/30 pl-2.5">
                  <p className="font-editorial text-[12px] font-semibold text-[#1a1612] lg:text-[12.5px]">
                    0{idx + 1}. {st.title}{" "}
                    <span className="font-chivo font-normal text-[9px] text-[#665b4d]">
                      — {st.time}
                    </span>
                  </p>
                  <p className="font-editorial mt-0.5 text-[10.5px] leading-snug text-[#3a3128] lg:text-[11px]">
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
        <div className="space-y-2.5 lg:space-y-3">
          <div className="relative bg-[#e6decb]/85 p-1 shadow-[0_4px_10px_rgba(30,22,14,0.16)]">
            <PhotoCornerMounts />
            <img
              src={activeWork.image}
              alt={activeWork.alt}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <div className="flex items-baseline justify-between border-b border-[#2c241c]/22 pb-1">
            <h3 className="font-editorial text-xl font-semibold text-[#1a1612] lg:text-2xl">
              {activeWork.name}
            </h3>
            <span className="font-chivo text-[8.5px] uppercase tracking-wider text-[#665b4d] lg:text-[9px]">
              {activeWork.category} · {activeWork.year}
            </span>
          </div>

          <p className="font-editorial text-[11.5px] leading-[1.62] text-[#2a231c] lg:text-[12.5px]">
            {activeWork.summary}
          </p>

          <p className="font-handwriting border-t border-dotted border-[#2c241c]/30 pt-1.5 text-[15px] leading-snug text-[#3d4c66]/90 lg:text-[16px]">
            margin note: {activeWork.alt}
          </p>
        </div>
      )}

      {/* SPREAD IV · RIGHT: Printed Service Scope Ledger */}
      {spreadIdx === 3 && (
        <div className="space-y-2.5 lg:space-y-3">
          <div>
            <p className="font-handwriting text-[16px] text-[#3d4c66]/85 lg:text-[18px]">
              capabilities &amp; timelines
            </p>
            <h3 className="font-editorial text-xl font-semibold text-[#1a1612] lg:text-2xl">
              Studio Scope Ledger
            </h3>
          </div>

          <div className="divide-y divide-dotted divide-[#2c241c]/30 border-y border-[#2c241c]/25">
            {services.map((srv) => (
              <div key={srv.title} className="py-2">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-editorial text-[13.5px] font-semibold text-[#1a1612] lg:text-[14px]">
                    {srv.title}
                  </span>
                  <span className="font-chivo text-[8.5px] text-[#665b4d] lg:text-[9px]">
                    {srv.price} · {srv.time}
                  </span>
                </div>
                <p className="font-editorial mt-0.5 text-[10.5px] leading-snug text-[#3a3128] lg:text-[11px]">
                  {srv.desc}
                </p>
                <p className="font-handwriting mt-0.5 text-[13.5px] text-[#3d4c66]/85">
                  {srv.items.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SPREAD V · RIGHT: Colophon Page */}
      {spreadIdx === 4 && (
        <div className="space-y-4">
          <div>
            <p className="font-handwriting text-[16px] text-[#3d4c66]/85 lg:text-[18px]">
              colophon &amp; credits
            </p>
            <h3 className="font-editorial text-2xl font-semibold text-[#1a1612] lg:text-3xl">
              Studio Colophon
            </h3>
          </div>

          <div className="space-y-1.5 border-y border-[#2c241c]/25 py-3">
            <p className="font-editorial text-base font-semibold text-[#1a1612] lg:text-lg">
              Jasmin Rathod
            </p>
            <p className="font-chivo text-[9px] tracking-[0.18em] uppercase text-[#665b4d] lg:text-[9.5px]">
              UI/UX Designer · KOKO STUDIO · 1+ Year
            </p>
            <p className="font-editorial pt-1 text-[11.5px] leading-relaxed text-[#3a3128] lg:text-[12px]">
              Specialized in user interfaces, wireframing, interactive prototyping, and visual
              craft across Figma, Adobe XD, Framer, Photoshop &amp; Illustrator.
            </p>
            <p className="font-chivo pt-1 text-[9.5px] text-[#4c4237]">
              Instagram · Behance · LinkedIn
            </p>
          </div>

          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-2 text-[#4c4237]/85">
              <MarginInkCurve className="w-6" />
              <span className="font-handwriting text-[16px] lg:text-[17px]">
                hand-bound desk folio
              </span>
            </div>
            <span className="font-handwriting -rotate-2 text-2xl text-[#1a1612]">— Jazz</span>
          </div>
        </div>
      )}
    </>
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Jasmin Rathod — UI/UX Designer Portfolio Book"
      onClick={() => {
        onPlaySound?.("click");
        onClose();
      }}
      className="nb-book-backdrop pointer-events-auto fixed inset-0 z-[45] flex items-center justify-center p-3 sm:p-5 md:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="nb-modal-pop relative w-full max-w-[1004px]"
      >
        {/* Minimal Desk Prompt Outside Book */}
        <div className="mb-1.5 flex items-center justify-between px-2 text-[#d7ccb8]/85">
          <span className="font-chivo text-[9.5px] tracking-[0.22em] uppercase">
            PRINTED MONOGRAPH · JASMIN RATHOD
          </span>
          <button
            type="button"
            onClick={() => {
              onPlaySound?.("click");
              onClose();
            }}
            className="cursor-pointer font-chivo text-[10px] tracking-wider uppercase text-[#e6dcc8] transition-colors hover:text-[#ffffff]"
          >
            Put Book Back (Esc) ×
          </button>
        </div>

        {/* DESKTOP / TABLET: 100% REAL PHOTOGRAPHED PHYSICAL HARDCOVER OPEN BOOK (open-book-photo.png) */}
        <div
          key={`${spreadIdx}-${turnDir}`}
          className={`relative hidden w-full aspect-[1004/636] sm:block ${
            turnDir === "next" ? "nb-turn-next" : "nb-turn-prev"
          }`}
        >
          {/* Protruding Stiff Paper Roman-Numeral Chapter Tabs Behind Right Hardcover */}
          <div
            aria-label="Book chapters"
            className="absolute top-[11%] -right-[14px] z-0 flex flex-col gap-2"
          >
            {SPREADS.map((sp) => {
              const active = spreadIdx === sp.id;
              return (
                <button
                  key={sp.id}
                  type="button"
                  title={sp.title}
                  onClick={() => goToSpread(sp.id)}
                  className={`flex h-8 w-7 cursor-pointer items-center justify-end pr-1.5 font-editorial text-[10.5px] font-semibold italic transition-all ${
                    active
                      ? "translate-x-1 rounded-r-[3px] border border-l-0 border-[#c9bba3] bg-[#f4ede0] text-[#1c1712] shadow-[4px_3px_8px_rgba(0,0,0,0.45)]"
                      : "rounded-r-[2px] border border-l-0 border-[#a99b83]/65 bg-[#cbbda6] text-[#3a3127] shadow-[2px_2px_5px_rgba(0,0,0,0.4)] hover:translate-x-0.5 hover:bg-[#e8decb]"
                  }`}
                >
                  {sp.roman}
                </button>
              );
            })}
          </div>

          {/* Woven Crimson Silk Bookmark Ribbon Tail Draped Below Center Spine */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[26px] left-[49.9%] z-0 h-9 w-[14px] -translate-x-1/2 rotate-[2deg] bg-gradient-to-b from-[#7f201d] via-[#6b1815] to-[#460d0b] shadow-[2px_6px_12px_rgba(0,0,0,0.65)]"
            style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 76%, 0 100%)" }}
          />

          {/* Photorealistic 8K Studio Hardcover Open Book Cutout */}
          <img
            src="/retro-pc/open-book-photo.png"
            alt="Open physical editorial book"
            draggable={false}
            className="pointer-events-none relative z-10 h-full w-full max-w-none select-none drop-shadow-[0_28px_46px_rgba(0,0,0,0.88)]"
          />

          {/* LEFT PRINTED PAGE (ink & photos blend into physical paper texture & spine shadow) */}
          <div
            style={{
              left: "7.0%",
              top: "4.6%",
              width: "41.1%",
              height: "88.2%"
            }}
            className="pointer-events-auto absolute z-20 px-4 py-3 text-[#1e1914] md:px-6 md:py-4 lg:px-7 lg:py-5"
          >
            <div className="flex h-full flex-col justify-between mix-blend-multiply">
              <div className="flex items-baseline justify-between border-b border-[#2c241c]/15 pb-1.5">
                <span className="font-chivo text-[8px] tracking-[0.2em] uppercase text-[#665b4d] lg:text-[9px]">
                  JASMIN RATHOD · KOKO STUDIO
                </span>
                <span className="font-editorial text-[10px] italic text-[#665b4d] lg:text-[11px]">
                  {SPREADS[spreadIdx].roman}. {SPREADS[spreadIdx].title}
                </span>
              </div>

              <div className="my-auto py-1">{renderLeftBody()}</div>

              <div className="flex items-center justify-between border-t border-[#2c241c]/15 pt-1.5 text-[9px] text-[#665b4d] lg:text-[10px]">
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
            </div>

            {spreadIdx > 0 && (
              <button
                type="button"
                aria-label="Turn to previous page"
                onClick={() => goToSpread(spreadIdx - 1)}
                className="nb-curl-btn group pointer-events-auto absolute bottom-0 left-0 z-30 h-11 w-11 cursor-pointer focus:outline-none"
              >
                <span className="nb-curl-left pointer-events-none block h-7 w-7" />
              </button>
            )}
          </div>

          {/* RIGHT PRINTED PAGE (mirrored curvature & ink absorption over real matte paper) */}
          <div
            style={{
              left: "51.1%",
              top: "4.6%",
              width: "40.7%",
              height: "88.2%"
            }}
            className="pointer-events-auto absolute z-20 px-4 py-3 text-[#1e1914] md:px-6 md:py-4 lg:px-7 lg:py-5"
          >
            <div className="flex h-full flex-col justify-between mix-blend-multiply">
              <div className="flex items-baseline justify-between border-b border-[#2c241c]/15 pb-1.5">
                <span className="font-editorial text-[10px] italic text-[#665b4d] lg:text-[11px]">
                  Notes &amp; Plates
                </span>
                <span className="font-chivo text-[8px] tracking-[0.2em] uppercase text-[#665b4d] lg:text-[9px]">
                  FOLIO {rightFolio} / 10
                </span>
              </div>

              <div className="my-auto py-1">{renderRightBody()}</div>

              <div className="flex items-center justify-between border-t border-[#2c241c]/15 pt-1.5 text-[9px] text-[#665b4d] lg:text-[10px]">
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
            </div>

            {spreadIdx < SPREADS.length - 1 && (
              <button
                type="button"
                aria-label="Turn to next page"
                onClick={() => goToSpread(spreadIdx + 1)}
                className="nb-curl-btn group pointer-events-auto absolute right-0 bottom-0 z-30 h-11 w-11 cursor-pointer focus:outline-none"
              >
                <span className="nb-curl-right pointer-events-none ml-auto mt-auto block h-7 w-7" />
              </button>
            )}
          </div>
        </div>

        {/* MOBILE VIEWPORT: Single Curved Linen Page View */}
        <div className="nb-leather-cover relative rounded-[4px] p-2 sm:hidden">
          <div className="nb-page-right-real nb-paper-scroll relative flex max-h-[80dvh] min-h-[64dvh] flex-col justify-between overflow-y-auto px-5 py-5 text-[#1e1914]">
            <div
              aria-hidden="true"
              className="nb-paper-grain pointer-events-none absolute inset-0 z-20"
            />
            <div className="relative z-10 flex items-center justify-between border-b border-[#2c241c]/15 pb-2 mix-blend-multiply">
              <span className="font-editorial text-xs italic text-[#665b4d]">
                {SPREADS[spreadIdx].roman}. {SPREADS[spreadIdx].title}
              </span>
              <div className="flex gap-2 font-chivo text-[9px] uppercase">
                <button
                  type="button"
                  onClick={() => setMobileSide("left")}
                  className={mobileSide === "left" ? "font-bold underline" : "text-[#665b4d]"}
                >
                  p.{leftFolio}
                </button>
                <button
                  type="button"
                  onClick={() => setMobileSide("right")}
                  className={mobileSide === "right" ? "font-bold underline" : "text-[#665b4d]"}
                >
                  p.{rightFolio}
                </button>
              </div>
            </div>

            <div className="relative z-10 my-auto py-4 mix-blend-multiply">
              {mobileSide === "left" ? renderLeftBody() : renderRightBody()}
            </div>

            <div className="relative z-10 flex items-center justify-between border-t border-[#2c241c]/15 pt-2 font-chivo text-[9.5px] uppercase text-[#665b4d] mix-blend-multiply">
              <button
                type="button"
                onClick={() => {
                  if (mobileSide === "right") setMobileSide("left");
                  else if (spreadIdx > 0) goToSpread(spreadIdx - 1, "right");
                }}
                disabled={spreadIdx === 0 && mobileSide === "left"}
                className="disabled:opacity-30"
              >
                ← Prev
              </button>
              <button
                type="button"
                onClick={() => {
                  if (mobileSide === "left") setMobileSide("right");
                  else if (spreadIdx < SPREADS.length - 1) goToSpread(spreadIdx + 1, "left");
                }}
                disabled={spreadIdx === SPREADS.length - 1 && mobileSide === "right"}
                className="disabled:opacity-30"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
