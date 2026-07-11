import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";
import { cn } from "../../lib/utils";
import { SectionHeading } from "./SectionHeading";

const businessPaths = [
  {
    tag: "Lean start",
    title: "North Dakota LLC",
    copy: "Simple home-state operating shell while validating product, rights conversations, and audience.",
    bullets: ["Lower governance overhead", "Flexible tax treatment", "Convert deliberately before institutional equity"],
    recommended: true,
  },
  {
    tag: "Local corporation",
    title: "North Dakota corporation",
    copy: "Corporate form without Delaware duplication; viable if outside venture capital is not the immediate path.",
    bullets: ["Shares and board structure", "Home-state filings", "Less conventional for venture rounds"],
    recommended: false,
  },
  {
    tag: "Venture / IPO path",
    title: "Delaware C corporation",
    copy: "Common institutional-investor path, then foreign-qualify where VOYAGE actually transacts business.",
    bullets: ["Flexible equity financing", "Developed corporate law", "Two-state compliance when operating in ND"],
    recommended: false,
  },
];

const businessPillars = [
  "Entity + governance",
  "IP assignment",
  "Content rights chain",
  "Banking + accounting",
  "Insurance",
  "Privacy + trust",
  "Hiring + equity",
  "Capital strategy",
];

export function BusinessOS() {
  return (
    <section id="business" className="section-pad panel-section py-16 md:py-24">
      <SectionHeading
        eyebrow="06 · Business operating system"
        title="A streaming company is more than software."
        copy="The opening strategy ties each new obligation to a business proof point instead of building an expensive corporate shell too early."
      />

      <div className="grid gap-5 md:grid-cols-3">
        {businessPaths.map((path) => (
          <Card
            key={path.title}
            className={cn("flex flex-col gap-4 p-7", path.recommended && "border-[var(--primary)]")}
          >
            <div className="flex items-center justify-between gap-2">
              <p className="m-0 font-display text-[11px] font-bold uppercase tracking-[.14em] text-[var(--muted-foreground)]">
                {path.tag}
              </p>
              {path.recommended && <Badge variant="secondary">Recommended</Badge>}
            </div>
            <h3 className="m-0 text-xl font-semibold text-[var(--foreground)]">{path.title}</h3>
            <p className="m-0 text-sm leading-relaxed text-[var(--muted-foreground)]">{path.copy}</p>
            <ul className="m-0 grid gap-2 pl-5 text-sm leading-relaxed text-[var(--muted-foreground)]">
              {path.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <Card className="mt-6 border-l-4 border-l-[var(--accent)] p-6">
        <strong className="block text-base font-semibold text-[var(--foreground)]">
          S-corp is a tax election—not a state entity.
        </strong>
        <span className="mt-2 block text-sm leading-relaxed text-[var(--muted-foreground)]">
          IRS rules generally limit it to one class of stock, no more than 100 shareholders, and qualifying domestic
          shareholders. That conflicts with many venture and dual-class plans.
        </span>
      </Card>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {businessPillars.map((item, i) => (
          <Card key={item} className="flex items-center gap-3 p-4">
            <span className="font-display text-[11px] font-bold text-[var(--primary)]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-sm font-medium text-[var(--foreground)]">{item}</span>
          </Card>
        ))}
      </div>
    </section>
  );
}
