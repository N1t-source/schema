import type { CSSProperties, ComponentType } from "react";
import { ListMusic, PlayCircle, Sparkles, Users } from "lucide-react";
import { Card } from "../ui/Card";
import { SectionHeading } from "./SectionHeading";

type Accent = "cyan" | "violet" | "coral" | "gold";

const toneVar: Record<Accent, string> = {
  cyan: "var(--chart-1)",
  violet: "var(--chart-4)",
  coral: "var(--chart-2)",
  gold: "var(--chart-5)",
};

const accentIcons: Record<
  Accent,
  ComponentType<{ size?: number; strokeWidth?: number; "aria-hidden"?: boolean | "true" | "false" }>
> = {
  cyan: Sparkles,
  violet: PlayCircle,
  coral: ListMusic,
  gold: Users,
};

const boundaries = [
  { label: "PUBLIC + VIEWER", title: "Browse · Play · Save · Share", copy: "No ingestion or rights controls" },
  { label: "APPROVED PARTNER", title: "Submit · Review · Report", copy: "Only authorized projects" },
  { label: "INTERNAL OPERATIONS", title: "Rights · Media · Editorial · Finance", copy: "Server-enforced, least privilege, audited" },
];

function Pillar({ number, title, copy, accent }: { number: string; title: string; copy: string; accent: Accent }) {
  const Icon = accentIcons[accent];
  return (
    <Card
      style={{ "--tone": toneVar[accent] } as CSSProperties}
      className="grid gap-4 p-6 transition-colors duration-150 hover:border-[var(--tone)]"
    >
      <div className="flex items-center justify-between">
        <span className="font-display text-[11px] font-bold uppercase tracking-[.12em] text-[var(--muted-foreground)]">
          {number}
        </span>
        <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--muted)] text-[var(--tone)]">
          <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
        </span>
      </div>
      <h3 className="m-0 text-lg font-semibold text-[var(--foreground)]">{title}</h3>
      <p className="m-0 text-[14px] leading-relaxed text-[var(--muted-foreground)]">{copy}</p>
    </Card>
  );
}

export function ProductPillars() {
  return (
    <section id="product" className="section-pad panel-section py-16 md:py-24">
      <SectionHeading
        eyebrow="02 · Product pillars"
        title="Viewer first. Rights underneath."
        copy="The public experience stays cinematic and simple while operational complexity remains behind protected role boundaries."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Pillar
          number="01"
          title="Discover"
          copy="Editorial journeys, mood, genre, format, duration, region, and explainable recommendations."
          accent="cyan"
        />
        <Pillar
          number="02"
          title="Watch"
          copy="Fast HLS startup, progress, subtitles, audio, accessibility, and calm failure recovery."
          accent="violet"
        />
        <Pillar
          number="03"
          title="Collect"
          copy="Private, unlisted, and public anime playlists with stable share links and ordering."
          accent="coral"
        />
        <Pillar
          number="04"
          title="Partner"
          copy="Curated creator onboarding, rights review, release controls, analytics, and statements."
          accent="gold"
        />
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {boundaries.map((boundary) => (
          <div key={boundary.label} className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-6">
            <small className="font-display text-[10px] font-bold uppercase tracking-[.1em] text-[var(--muted-foreground)]">
              {boundary.label}
            </small>
            <strong className="mt-2 block text-[15px] font-semibold text-[var(--foreground)]">{boundary.title}</strong>
            <span className="mt-1 block text-[13px] text-[var(--muted-foreground)]">{boundary.copy}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
