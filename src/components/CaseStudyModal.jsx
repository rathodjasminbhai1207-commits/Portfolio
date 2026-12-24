import { useEffect, useRef } from "react";
import gsap from "gsap";
import { X } from "lucide-react";
import BeforeAfterSlider from "./BeforeAfterSlider";
import { DESIGNER_INFO } from "../data/portfolioData";

export default function CaseStudyModal({ project, showResume, onClose }) {
  const modalRef = useRef(null);

  useEffect(() => {
    if ((!project && !showResume) || !modalRef.current) return;
    gsap.fromTo(
      modalRef.current,
      { opacity: 0, y: 18, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, duration: 0.25, ease: "power3.out" }
    );
  }, [project, showResume]);

  if (!project && !showResume) return null;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        className="max-h-[90vh] w-full max-w-[660px] overflow-y-auto rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-bg)] text-[var(--ui-text)] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--ui-border)] px-6 py-3.5">
          <span className="font-mono-code text-[11px] text-[var(--ui-muted)]">
            {showResume
              ? "CURRICULUM VITAE · 2026"
              : `${project.num} / ${project.category} · ${project.year}`}
          </span>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--ui-muted)] transition hover:bg-[var(--ui-hover)] hover:text-[var(--ui-text)]"
          >
            <X size={16} />
          </button>
        </div>

        {showResume ? (
          <div className="p-6 sm:p-7">
            <h2 className="text-[24px] font-semibold tracking-tight">{DESIGNER_INFO.name}</h2>
            <p className="text-[14px] text-[var(--ui-muted)]">
              {DESIGNER_INFO.role} · {DESIGNER_INFO.city}
            </p>
            <p className="mt-4 text-[13.5px] leading-relaxed text-[var(--ui-muted)]">
              {DESIGNER_INFO.bio}
            </p>

            <div className="mt-5 space-y-2.5">
              {[
                ["Sr. UX Designer", "Studio Kinetix", "2024 — Present"],
                ["UI/UX Designer", "FinScale Labs", "2022 — 2024"],
                ["Visual & UI Intern", "CraftHouse", "2021 — 2022"]
              ].map(([role, co, yrs]) => (
                <div
                  key={co}
                  className="flex items-center justify-between rounded-xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)] px-4 py-2.5 text-[13px]"
                >
                  <div>
                    <span className="font-semibold">{role}</span>
                    <span className="text-[var(--ui-muted)]"> · {co}</span>
                  </div>
                  <span className="font-mono-code text-[11px] text-[var(--ui-muted)]">{yrs}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-7">
            <h2 className="mb-1 text-[24px] font-semibold tracking-tight">{project.title}</h2>
            <p className="mb-4 text-[14px] text-[var(--ui-muted)]">{project.subtitle}</p>

            <div className="mb-4 flex flex-wrap gap-2">
              {[
                `Role: ${project.role}`,
                `Timeline: ${project.timeline}`,
                `Platform: ${project.platform}`
              ].map((meta) => (
                <span
                  key={meta}
                  className="font-mono-code rounded-full border border-[var(--ui-border)] bg-[var(--ui-tabbar)] px-2.5 py-0.5 text-[11px] text-[var(--ui-muted)]"
                >
                  {meta}
                </span>
              ))}
            </div>

            <BeforeAfterSlider project={project} />

            <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)] p-4">
                <h4 className="mb-1 text-[13px] font-semibold">The Problem</h4>
                <p className="text-[13px] leading-relaxed text-[var(--ui-muted)]">
                  {project.problem}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--ui-border)] bg-[var(--ui-tabbar)] p-4">
                <h4 className="mb-1 text-[13px] font-semibold">The Solution</h4>
                <p className="text-[13px] leading-relaxed text-[var(--ui-muted)]">
                  {project.solution}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[#FF4D00] bg-[var(--ui-tabbar)] p-4">
              <span className="font-mono-code text-[11px] font-semibold text-[#FF4D00]">
                OUTCOME
              </span>
              <p className="mt-1 text-[14px] font-medium">{project.impactText}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
