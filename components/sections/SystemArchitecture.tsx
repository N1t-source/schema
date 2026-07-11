import { Fragment } from "react";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const architectureLayers: string[][] = [
  ["Experiences", "Viewer web", "Partner portal", "Admin console"],
  ["API boundary", "/api/v1 catalog", "/api/v1 playback", "/api/v1 operations"],
  ["Domain core", "Identity", "Catalog", "Rights", "Entitlements", "Editorial"],
  ["Async systems", "Media worker", "Notifications", "Analytics projections"],
  ["Providers", "Managed auth", "PostgreSQL", "Object storage", "CDN + observability"],
];

const versioningSteps = [
  {
    phase: "Today",
    version: "/api/v1",
    copy: "Additive fields, new optional filters, stable error envelope, cursor pagination.",
  },
  {
    phase: "Deprecation window",
    version: "v1 + v2",
    copy: "Breaking contract published, telemetry measures migration, sunset date communicated.",
  },
  {
    phase: "Later",
    version: "/api/v2",
    copy: "Old clients rejected only after an explicit support window and verified adoption.",
  },
];

export function SystemArchitecture() {
  return (
    <section id="architecture" className="section-pad py-16 md:py-24">
      <SectionHeading
        eyebrow="03 · System architecture"
        title="A modular monolith with clear exits."
        copy="One API can move quickly at MVP scale. Domain boundaries, async media work, and provider adapters keep later separation possible."
      />

      <div className="grid gap-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-6">
        {architectureLayers.map(([label, ...items], index) => (
          <div
            key={label}
            className="grid gap-2 border-b border-[var(--border)] pb-4 last:border-b-0 last:pb-0 sm:grid-cols-[200px_1fr] sm:items-center sm:gap-4"
          >
            <small className="font-display text-[11px] font-bold uppercase tracking-[.1em] text-[var(--muted-foreground)]">
              {String(index + 1).padStart(2, "0")} · {label}
            </small>
            <div className="flex flex-wrap gap-2">
              {items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[var(--border)] bg-[var(--muted)] px-3 py-1 text-[12px] text-[var(--foreground)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch">
        {versioningSteps.map((step, index) => (
          <Fragment key={step.phase}>
            <article className="grid gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-5">
              <p className="m-0 font-display text-[11px] font-bold uppercase tracking-[.1em] text-[var(--muted-foreground)]">
                {step.phase}
              </p>
              <h3 className="m-0 text-lg font-semibold text-[var(--foreground)]">{step.version}</h3>
              <span className="text-[13px] leading-relaxed text-[var(--muted-foreground)]">{step.copy}</span>
            </article>
            {index < versioningSteps.length - 1 && (
              <ArrowRight
                size={20}
                strokeWidth={1.5}
                className="mx-auto shrink-0 rotate-90 self-center text-[var(--muted-foreground)] md:rotate-0"
                aria-hidden="true"
              />
            )}
          </Fragment>
        ))}
      </div>
    </section>
  );
}
