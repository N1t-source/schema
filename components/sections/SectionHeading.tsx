export function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return (
    <div className="mb-10 grid gap-4 md:mb-14 md:grid-cols-[160px_1fr] md:gap-10">
      <p className="m-0 font-display text-[11px] font-bold uppercase tracking-[.14em] text-[var(--primary)] md:pt-2">
        {eyebrow}
      </p>
      <div className="grid gap-4 md:grid-cols-[minmax(280px,.9fr)_minmax(260px,.8fr)] md:items-end md:gap-12">
        <h2 className="m-0 text-[clamp(28px,4vw,42px)] font-semibold leading-tight tracking-tight text-[var(--foreground)]">
          {title}
        </h2>
        <p className="m-0 max-w-[60ch] text-[15px] leading-relaxed text-[var(--muted-foreground)]">{copy}</p>
      </div>
    </div>
  );
}
