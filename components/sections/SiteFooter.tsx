export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--card)]">
      <div className="section-pad flex flex-col items-start gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="brand-mark">V</span>
          <div>
            <strong className="block text-sm font-semibold text-[var(--foreground)]">VOYAGE</strong>
            <small className="block text-xs text-[var(--muted-foreground)]">Journey ahead.</small>
          </div>
        </div>
        <p className="m-0 text-xs text-[var(--muted-foreground)]">Founder Atlas · Scaffold v1.0 · July 2026</p>
        <a
          href="#top"
          className="font-display text-xs font-bold uppercase tracking-[.1em] text-[var(--primary)] hover:text-[#1e3a8a]"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
