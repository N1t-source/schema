import { SectionHeading } from "./SectionHeading";

const phases = [
  { n: "0", label: "Phase 0", title: "Proof", copy: "Fictional catalog", goal: "Premium prototype + partner conversations" },
  { n: "1", label: "Phase 1", title: "Curated launch", copy: "Indie shorts + pilots", goal: "Rights-safe AVOD/freemium launch" },
  { n: "2", label: "Phase 2", title: "Catalog depth", copy: "Older + regional rights", goal: "Retention and unit economics" },
  { n: "3", label: "Phase 3", title: "Programming", copy: "Festivals + studio events", goal: "Repeatable partner operations" },
  { n: "4", label: "Phase 4", title: "Originals", copy: "Co-productions", goal: "Data-informed creative investment" },
  { n: "5", label: "Phase 5", title: "Scale", copy: "Strategic licenses", goal: "Institutional capital or public path" },
];

export function CompanyRoadmap() {
  return (
    <section id="roadmap" className="section-pad panel-section py-16 md:py-24">
      <SectionHeading
        eyebrow="10 · Company roadmap"
        title="Begin small without thinking small."
        copy="Each phase earns the right to take on the next layer of catalog cost, operational complexity, and capital."
      />

      <div className="relative grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-6 md:gap-6">
        <div
          className="pointer-events-none absolute inset-x-0 top-[22px] hidden h-px bg-[var(--border)] md:block"
          aria-hidden="true"
        />
        {phases.map((phase) => (
          <article
            key={phase.n}
            className="relative flex flex-col gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-5"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full border border-[var(--border)] bg-[var(--muted)] font-display text-xs font-bold text-[var(--primary)]">
              {phase.n}
            </span>
            <small className="font-display text-[10px] font-bold uppercase tracking-[.1em] text-[var(--muted-foreground)]">
              {phase.label}
            </small>
            <h3 className="m-0 text-lg font-semibold text-[var(--foreground)]">{phase.title}</h3>
            <p className="m-0 text-sm leading-relaxed text-[var(--muted-foreground)]">{phase.copy}</p>
            <em className="mt-auto text-xs font-medium not-italic text-[var(--primary)]">{phase.goal}</em>
          </article>
        ))}
      </div>
    </section>
  );
}
