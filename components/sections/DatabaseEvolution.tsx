import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";
import { SectionHeading } from "./SectionHeading";

const targetDomains = [
  "Identity adapter",
  "Catalog",
  "Viewer library",
  "Rights + territory",
  "Media + playback",
  "Partners",
  "Editorial",
  "Audit + finance",
];

const versionLane = [
  { version: "V1", title: "Foundation", copy: "Accounts, catalog, lists, progress", color: "var(--chart-1)" },
  { version: "V2", title: "Streaming", copy: "Rights, plans, entitlements, packages", color: "var(--chart-3)" },
  { version: "V3", title: "Operations", copy: "Media jobs, partners, review", color: "var(--chart-4)" },
  { version: "V4", title: "Programming", copy: "Collections, slots, audit", color: "var(--chart-2)" },
  { version: "V5", title: "Growth", copy: "Ratings, follows, comments—optional", color: "var(--chart-5)" },
];

export function DatabaseEvolution() {
  return (
    <section id="database" className="section-pad panel-section py-16 md:py-24">
      <SectionHeading
        eyebrow="04 · Database evolution"
        title="Preserve the prototype. Change the center of gravity."
        copy="The original schema remains intact. Useful catalog and library concepts migrate; rights and protected media become first-class."
      />

      <div className="flex flex-col gap-6 md:flex-row md:items-stretch">
        <Card className="p-7 md:max-w-sm">
          <p className="m-0 font-display text-[11px] font-bold uppercase tracking-[.14em] text-[var(--muted-foreground)]">
            Legacy · 21 tables
          </p>
          <h3 className="m-0 mt-3 text-xl font-semibold text-[var(--foreground)]">Anime social prototype</h3>
          <p className="m-0 mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
            Anime · seasons · episodes · lists · favorites · history · ratings · follows · comments
          </p>
          <Badge variant="outline" className="mt-4">
            Preserved read-only
          </Badge>
        </Card>

        <div className="flex items-center justify-center gap-2 py-2 text-[var(--muted-foreground)] md:flex-col md:py-0">
          <span className="font-display text-[10px] font-bold uppercase tracking-[.14em]">Map</span>
          <span aria-hidden="true" className="rotate-90 text-2xl leading-none md:rotate-0">
            →
          </span>
        </div>

        <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {targetDomains.map((item, i) => (
            <Card key={item} className="flex items-center gap-3 p-4">
              <span className="font-display text-[11px] font-bold text-[var(--primary)]">{`0${i + 1}`}</span>
              <span className="text-sm font-medium text-[var(--foreground)]">{item}</span>
            </Card>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {versionLane.map((lane) => (
          <Card
            key={lane.version}
            className="border-t-4 p-6"
            style={{ borderTopColor: lane.color }}
          >
            <p className="m-0 font-display text-[11px] font-bold uppercase tracking-[.14em] text-[var(--muted-foreground)]">
              {lane.version}
            </p>
            <strong className="mt-2 block text-base font-semibold text-[var(--foreground)]">{lane.title}</strong>
            <span className="mt-2 block text-sm leading-relaxed text-[var(--muted-foreground)]">{lane.copy}</span>
          </Card>
        ))}
      </div>
    </section>
  );
}
