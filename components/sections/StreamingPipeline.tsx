import { Card } from "../ui/Card";
import { SectionHeading } from "./SectionHeading";

const streamingSteps = [
  "Authorized upload",
  "Private raw storage",
  "Processing job",
  "FFmpeg HLS",
  "Quality control",
  "Protected package",
  "Rights gate",
  "Signed playback",
];

const gates = [
  "Identity or guest",
  "Profile maturity",
  "Plan entitlement",
  "Territory",
  "Rights window",
  "Release status",
  "Device policy",
  "Short-lived token",
];

export function StreamingPipeline() {
  return (
    <section id="streaming" className="section-pad py-16 md:py-24">
      <SectionHeading
        eyebrow="05 · Media pipeline"
        title="Never hand the player a raw file."
        copy="Upload, processing, storage, rights, and playback authorization are separate responsibilities with observable failure states."
      />

      <div className="overflow-x-auto pb-2">
        <div className="flex min-w-max items-center gap-2">
          {streamingSteps.map((step, index) => (
            <div key={step} className="flex items-center gap-2">
              <Card className="flex w-[132px] shrink-0 flex-col items-center gap-2 p-4 text-center">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--primary)] font-display text-xs font-bold text-[var(--primary-foreground)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <strong className="text-[13px] font-semibold leading-snug text-[var(--foreground)]">{step}</strong>
              </Card>
              {index < streamingSteps.length - 1 && (
                <span aria-hidden="true" className="shrink-0 text-lg text-[var(--muted-foreground)]">
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {gates.map((gate, i) => (
          <Card key={gate} className="flex items-center gap-3 p-4">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[var(--border)] font-display text-[11px] font-bold text-[var(--primary)]">
              {i + 1}
            </span>
            <span className="text-sm font-medium text-[var(--foreground)]">{gate}</span>
          </Card>
        ))}
      </div>
    </section>
  );
}
