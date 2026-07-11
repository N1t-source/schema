import { ArrowUpRight } from "lucide-react";
import { officialSources } from "../../app/data";
import { SectionHeading } from "./SectionHeading";

export function SourceRegistry() {
  return (
    <section id="sources" className="section-pad py-16 md:py-24">
      <SectionHeading
        eyebrow="11 · Source registry"
        title="Current facts need dates and owners."
        copy="Official sources support the legal and business overview. Strategic recommendations remain interpretations, not professional advice."
      />

      <div className="grid gap-3">
        {officialSources.map((source, index) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] px-5 py-4 transition-colors duration-150 hover:border-[var(--primary)]"
          >
            <small className="font-display text-xs font-bold text-[var(--muted-foreground)]">
              {String(index + 1).padStart(2, "0")}
            </small>
            <span className="flex-1">
              <strong className="block text-sm font-semibold text-[var(--foreground)]">{source.label}</strong>
              <em className="mt-1 block text-xs not-italic text-[var(--muted-foreground)]">{source.use}</em>
            </span>
            <ArrowUpRight size={16} className="shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />
          </a>
        ))}
      </div>

      <div className="mt-8 rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--card)] p-6">
        <strong className="block font-display text-[11px] font-bold uppercase tracking-[.1em] text-[var(--accent)]">
          Educational blueprint—not legal, tax, securities, or investment advice.
        </strong>
        <span className="mt-2 block text-sm leading-relaxed text-[var(--muted-foreground)]">
          Fees, filing rules, tax treatment, qualification triggers, exchange standards, and securities laws can change. Confirm
          decisions with licensed counsel and a CPA who understand your facts.
        </span>
      </div>
    </section>
  );
}
