import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  ArrowUpRight,
  Copy,
  FileText,
  Layers,
  SlidersHorizontal,
  Sparkles
} from "lucide-react";
import BeforeAfterSlider from "./BeforeAfterSlider";
import {
  DESIGNER_INFO,
  EXPERIENCE_LEDGER,
  PROJECTS,
  THINKING_STEPS
} from "../data/portfolioData";

const FOCUS_FILTERS = ["All Work", "Mobile FinTech", "B2B SaaS", "Design System", "Travel UX"];

const IMPACT_PILLS = [
  { metric: "+34%", label: "Onboarding Lift" },
  { metric: "2.1×", label: "Insight Discovery" },
  { metric: "-40%", label: "Dev Handoff Time" },
  { metric: "120k+", label: "Active Users" }
];

/**
 * Editorial Minimalist Product Designer Portfolio:
 * Inspired by clean Wall-of-Portfolios minimalist storytelling paired with
 * original interactive UX diffs, role-focus filters, expandable thinking spine & experience ledger.
 */
export default function EditorialPortfolio({
  onHoverLayer,
  onOpenProject,
  onOpenResume,
  onCopyText,
  onShowToast
}) {
  const [activeFilter, setActiveFilter] = useState("All Work");
  const [diffProjId, setDiffProjId] = useState("finpay");
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [now, setNow] = useState(() => new Date());

  const containerRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".ed-reveal", {
        y: 14,
        opacity: 0,
        duration: 0.48,
        stagger: 0.06,
        ease: "power3.out"
      });
    }, containerRef);
    return () => ctx.revert();
  }, [activeFilter]);

  const filteredProjects =
    activeFilter === "All Work"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const formattedTime = now.toLocaleTimeString("en-GB", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit"
  });

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      ref={containerRef}
      className="bento-artboard rounded-2xl border border-[var(--ui-border)] bg-[var(--bg-page)] p-4 text-[var(--text-primary)] shadow-2xl sm:p-7"
    >
      {/* 1. CLEAN FLOATING EDITORIAL NAVBAR */}
      <header className="ed-reveal flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--ink-solid)] text-[11px] font-semibold text-[var(--ink-inverse)]">
            {DESIGNER_INFO.initials}
          </span>
          <div className="flex items-center gap-2 text-[12.5px]">
            <span className="font-semibold">{DESIGNER_INFO.name}</span>
            <span className="text-[var(--text-muted)]">·</span>
            <span className="text-[var(--text-secondary)]">Senior Product Designer</span>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-card)] p-1 text-[11.5px]">
          {[
            { label: "Work", target: "edWork" },
            { label: "Thinking", target: "edProcess" },
            { label: "Experience", target: "edExp" }
          ].map((nav) => (
            <button
              key={nav.target}
              type="button"
              onClick={() => scrollToSection(nav.target)}
              className="rounded-full px-3 py-1 text-[var(--text-secondary)] transition hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
            >
              {nav.label}
            </button>
          ))}
          <button
            type="button"
            onClick={onOpenResume}
            className="rounded-full bg-[var(--ink-solid)] px-3 py-1 font-medium text-[var(--ink-inverse)] transition hover:opacity-85"
          >
            Resume
          </button>
        </nav>
      </header>

      {/* 2. EDITORIAL HERO + INTERACTIVE FOCUS LENS */}
      <section
        id="edHero"
        onMouseEnter={() => onHoverLayer?.("edHero")}
        className="ed-reveal border-b border-[var(--border)] py-8 sm:py-10"
      >
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-3 py-1 text-[11px] text-[var(--text-secondary)]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
          <span>{DESIGNER_INFO.currentRole} @ {DESIGNER_INFO.currentCompany}</span>
          <span className="text-[var(--border-strong)]">|</span>
          <span className="font-mono-code tabular-nums text-[var(--text-muted)]">
            {DESIGNER_INFO.city} {formattedTime}
          </span>
        </div>

        <h1 className="max-w-3xl text-[28px] leading-[1.15] font-medium tracking-[-0.03em] sm:text-[40px]">
          Designing{" "}
          <span className="font-display-bento font-normal italic text-[var(--text-muted)]">
            calm clarity
          </span>{" "}
          for complex FinTech &amp; Agentic AI workflows.
        </h1>

        <p className="mt-4 max-w-2xl text-[13.5px] leading-relaxed text-[var(--text-secondary)] sm:text-[14.5px]">
          {DESIGNER_INFO.bio}
        </p>

        {/* Outcome Metrics + Focus Filter Strip */}
        <div className="mt-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-wrap gap-1.5">
            {FOCUS_FILTERS.map((tag) => {
              const active = activeFilter === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setActiveFilter(tag)}
                  className={`rounded-full border px-3 py-1 text-[11.5px] font-medium transition ${
                    active
                      ? "border-[var(--ink-solid)] bg-[var(--ink-solid)] text-[var(--ink-inverse)]"
                      : "border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-4 sm:flex sm:items-center sm:gap-6">
            {IMPACT_PILLS.map((item) => (
              <div key={item.label}>
                <div className="font-mono-code text-[15px] font-semibold text-[var(--text-primary)]">
                  {item.metric}
                </div>
                <div className="text-[10.5px] text-[var(--text-muted)]">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SELECTED WORK: OUTCOME-FIRST CASE STUDIES + INLINE WIREFRAME DIFF */}
      <section
        id="edWork"
        onMouseEnter={() => onHoverLayer?.("edWork")}
        className="ed-reveal border-b border-[var(--border)] py-8"
      >
        <div className="mb-5 flex items-center justify-between">
          <div>
            <span className="font-mono-code text-[10.5px] uppercase tracking-widest text-[var(--text-muted)]">
              Selected Case Studies
            </span>
            <h2 className="mt-0.5 text-[18px] font-semibold tracking-tight">
              Problems framed, systems shipped
            </h2>
          </div>
          <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
            {filteredProjects.length} Projects
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredProjects.map((proj) => {
            const isDiffOpen = diffProjId === proj.id;
            return (
              <article
                key={proj.id}
                className="bento-card group flex flex-col justify-between p-4 transition"
              >
                <div>
                  {/* Card Meta Header */}
                  <div className="mb-3 flex items-center justify-between gap-2 text-[11px]">
                    <div className="flex items-center gap-2 text-[var(--text-muted)]">
                      <span className="font-mono-code font-semibold text-[var(--text-primary)]">
                        {proj.num}
                      </span>
                      <span>·</span>
                      <span>{proj.category}</span>
                      <span>·</span>
                      <span>{proj.year}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="font-mono-code rounded-full bg-[#FF4D00]/12 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#FF4D00]">
                        {proj.impact}
                      </span>
                      <button
                        type="button"
                        onClick={() => setDiffProjId(isDiffOpen ? null : proj.id)}
                        title="Toggle Wireframe <-> UI Diff"
                        className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium transition ${
                          isDiffOpen
                            ? "border-[var(--ink-solid)] bg-[var(--ink-solid)] text-[var(--ink-inverse)]"
                            : "border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        <SlidersHorizontal size={10} />
                        {isDiffOpen ? "Preview" : "Diff"}
                      </button>
                    </div>
                  </div>

                  {/* Interactive Inline Before/After Diff OR Clean Showcase Image */}
                  {isDiffOpen ? (
                    <BeforeAfterSlider
                      project={proj}
                      heightClass="h-48"
                      fullColor={true}
                      hideHeader={true}
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenProject(proj)}
                      className="relative block h-48 w-full overflow-hidden rounded-xl border border-[var(--border)] bg-black"
                    >
                      <img
                        src={proj.image}
                        alt={proj.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                      />
                    </button>
                  )}

                  {/* Editorial Narrative */}
                  <h3 className="mt-3.5 text-[16px] font-semibold tracking-tight text-[var(--text-primary)]">
                    {proj.title}
                  </h3>
                  <p className="mt-1 text-[12px] leading-relaxed text-[var(--text-secondary)]">
                    {proj.subtitle}
                  </p>

                  {/* Scannable Challenge -> Outcome Micro Grid */}
                  <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/65 p-2.5 text-[10.5px]">
                    <div>
                      <span className="font-mono-code block text-[9.5px] uppercase text-[var(--text-muted)]">
                        Problem
                      </span>
                      <p className="mt-0.5 line-clamp-2 text-[var(--text-secondary)]">
                        {proj.problem}
                      </p>
                    </div>
                    <div>
                      <span className="font-mono-code block text-[9.5px] uppercase text-[var(--text-muted)]">
                        Outcome
                      </span>
                      <p className="mt-0.5 line-clamp-2 font-medium text-[var(--text-primary)]">
                        {proj.impactText}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="mt-3.5 flex items-center justify-between border-t border-[var(--border)] pt-2.5 text-[11px]">
                  <span className="text-[var(--text-muted)]">
                    {proj.role} · {proj.platform}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenProject(proj)}
                    className="inline-flex items-center gap-1 font-semibold text-[var(--text-primary)] transition hover:text-[#FF4D00]"
                  >
                    Read Case Study
                    <ArrowUpRight size={13} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. INTERACTIVE "HOW I THINK" CRAFT SPINE */}
      <section
        id="edProcess"
        onMouseEnter={() => onHoverLayer?.("edProcess")}
        className="ed-reveal border-b border-[var(--border)] py-7"
      >
        <div className="mb-4 flex items-center justify-between">
          <div>
            <span className="font-mono-code text-[10.5px] uppercase tracking-widest text-[var(--text-muted)]">
              Design Methodology
            </span>
            <h2 className="mt-0.5 text-[17px] font-semibold">How I go from ambiguity to shipped UI</h2>
          </div>
          <Layers size={15} className="text-[var(--text-muted)]" />
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {THINKING_STEPS.map((st, idx) => {
            const active = idx === activeStepIdx;
            return (
              <button
                key={st.num}
                type="button"
                onClick={() => setActiveStepIdx(idx)}
                className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition ${
                  active
                    ? "border-[var(--ink-solid)] bg-[var(--bg-card)] shadow-sm"
                    : "border-[var(--border)] bg-[var(--bg-card)]/60 opacity-80 hover:opacity-100"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono-code text-[11px] font-semibold ${
                        active ? "text-[#FF4D00]" : "text-[var(--text-muted)]"
                      }`}
                    >
                      {st.num}
                    </span>
                    {active && <Sparkles size={12} className="text-[#FF4D00]" />}
                  </div>
                  <div className="mt-1.5 text-[13.5px] font-semibold text-[var(--text-primary)]">
                    {st.title}
                  </div>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
                    {st.summary}
                  </p>
                </div>
                <div className="font-mono-code mt-3 border-t border-[var(--border)] pt-2 text-[10px] text-[var(--text-muted)]">
                  {st.deliverable}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 5. EXPERIENCE LEDGER & MINIMAL CONTACT FOOTER */}
      <section
        id="edExp"
        onMouseEnter={() => onHoverLayer?.("edExp")}
        className="ed-reveal pt-7"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Career Table */}
          <div className="lg:col-span-7">
            <span className="font-mono-code text-[10.5px] uppercase tracking-widest text-[var(--text-muted)]">
              Experience &amp; Education
            </span>
            <div className="mt-3 divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--bg-card)]">
              {EXPERIENCE_LEDGER.map((row) => (
                <div
                  key={row.company}
                  className="flex flex-col justify-between gap-1 px-4 py-3 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="text-[13px] font-semibold text-[var(--text-primary)]">
                      {row.role} · <span className="text-[var(--text-secondary)]">{row.company}</span>
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">{row.scope}</div>
                  </div>
                  <span className="font-mono-code shrink-0 text-[11px] text-[var(--text-muted)]">
                    {row.period}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Direct Contact & Brand Proof */}
          <div className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 lg:col-span-5">
            <div>
              <span className="font-mono-code text-[10.5px] uppercase tracking-widest text-[var(--text-muted)]">
                Let’s Collaborate
              </span>
              <h3 className="mt-1 font-display-bento text-[20px] font-medium italic">
                “Good systems feel invisible.”
              </h3>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {[
                  { name: "TikTok", p: PROJECTS[0] },
                  { name: "Nike", p: PROJECTS[1] },
                  { name: "Shiseido", p: PROJECTS[2] },
                  { name: "AXA", p: PROJECTS[3] }
                ].map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => onOpenProject(c.p)}
                    className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[10.5px] font-medium text-[var(--text-secondary)] transition hover:border-[var(--ink-solid)] hover:text-[var(--text-primary)]"
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-3">
              <button
                type="button"
                onClick={() => onCopyText(DESIGNER_INFO.email, "Copied email")}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[var(--ink-solid)] px-3 py-2 text-[11.5px] font-semibold text-[var(--ink-inverse)] transition hover:opacity-85"
              >
                <Copy size={12} />
                Copy Email
              </button>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-2 text-[11.5px] font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
              >
                <FileText size={12} />
                Resume
              </button>
              <button
                type="button"
                onClick={() => onShowToast("LinkedIn · Instagram · X copied")}
                className="inline-flex items-center rounded-lg border border-[var(--border)] px-2.5 py-2 text-[11px] text-[var(--text-muted)] transition hover:text-[var(--text-primary)]"
              >
                IN / X
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
