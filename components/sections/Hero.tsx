import { ArrowRight, ArrowUpRight, Compass } from "lucide-react";
import { buttonVariants } from "../ui/Button";
import { cn } from "../../lib/utils";

const stats = [
  { value: "17", label: "connected systems" },
  { value: "51", label: "jurisdictions" },
  { value: "5", label: "schema stages" },
  { value: "8", label: "control lenses" },
];

const compassLabels = ["Product", "Company", "Founder"];

export function Hero() {
  return (
    <section className="section-pad grid gap-14 py-20 md:grid-cols-[1.15fr_.85fr] md:items-center md:py-28" aria-labelledby="hero-title">
      <div className="max-w-2xl">
        <p className="mb-6 flex items-center gap-2.5 font-display text-[11px] font-bold uppercase tracking-[.16em] text-[var(--muted-foreground)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          Journey ahead · the company behind the platform
        </p>
        <h1 id="hero-title" className="m-0 text-[clamp(38px,6vw,64px)] font-semibold leading-[1.05] tracking-tight text-[var(--foreground)]">
          Build the world.
          <br />
          <span className="text-[var(--accent)]">Keep the compass.</span>
        </h1>
        <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-[var(--muted-foreground)]">
          One connected operating blueprint for taking VOYAGE from a solo-founder prototype to a rights-aware global streaming company.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a className={cn(buttonVariants({ variant: "primary", size: "lg" }))} href="#atlas">
            Enter the atlas <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a className={cn(buttonVariants({ variant: "ghost", size: "lg" }))} href="#governance">
            Model founder control <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
        <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-[var(--border)] pt-7 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd className="m-0 text-2xl font-semibold text-[var(--foreground)]">{stat.value}</dd>
              <p className="m-0 mt-1 text-[10px] uppercase tracking-[.1em] text-[var(--muted-foreground)]">{stat.label}</p>
            </div>
          ))}
        </dl>
      </div>

      <div className="mx-auto flex flex-col items-center gap-6" aria-hidden="true">
        <div className="grid h-40 w-40 place-items-center rounded-full border border-[var(--border)] bg-[var(--card)]">
          <Compass size={56} strokeWidth={1.25} className="text-[var(--primary)]" />
        </div>
        <div className="flex gap-2">
          {compassLabels.map((label) => (
            <span
              key={label}
              className="rounded-full border border-[var(--border)] bg-[var(--muted)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[.12em] text-[var(--muted-foreground)]"
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
