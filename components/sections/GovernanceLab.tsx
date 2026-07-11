"use client";

import { useState, type CSSProperties } from "react";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { cn } from "../../lib/utils";
import { SectionHeading } from "./SectionHeading";

const scenarioPresets = [
  { name: "Bootstrapped", founder: 100, investors: 0, multiplier: 1, founderBoard: 1, investorBoard: 0, independentBoard: 0 },
  { name: "Angel round", founder: 80, investors: 20, multiplier: 1, founderBoard: 2, investorBoard: 1, independentBoard: 0 },
  { name: "Investor-balanced", founder: 58, investors: 42, multiplier: 1, founderBoard: 2, investorBoard: 2, independentBoard: 1 },
  { name: "Dual-class", founder: 18, investors: 82, multiplier: 10, founderBoard: 2, investorBoard: 1, independentBoard: 2 },
  { name: "Public / one vote", founder: 12, investors: 88, multiplier: 1, founderBoard: 1, investorBoard: 0, independentBoard: 8 },
];

export function GovernanceLab() {
  const [scenario, setScenario] = useState(scenarioPresets[2]);

  const founderVotes = scenario.founder * scenario.multiplier;
  const totalVotes = founderVotes + scenario.investors;
  const votingPower = totalVotes ? (founderVotes / totalVotes) * 100 : 0;
  const totalBoard = scenario.founderBoard + scenario.investorBoard + scenario.independentBoard;
  const boardPower = totalBoard ? (scenario.founderBoard / totalBoard) * 100 : 0;

  const applyScenario = (name: string) => {
    const preset = scenarioPresets.find((item) => item.name === name);
    if (preset) setScenario({ ...preset });
  };

  return (
    <section id="governance" className="section-pad panel-section py-16 md:py-24">
      <SectionHeading
        eyebrow="08 · Founder-control lab"
        title="Ownership is not the same as control."
        copy="Change the scenario to see how economics, votes, and board composition can point in different directions."
      />

      <div className="flex flex-wrap gap-2" role="group" aria-label="Governance scenarios">
        {scenarioPresets.map((item) => (
          <Button
            key={item.name}
            variant={scenario.name === item.name ? "primary" : "outline"}
            size="sm"
            onClick={() => applyScenario(item.name)}
          >
            {item.name}
          </Button>
        ))}
      </div>

      <Card className="mt-6 grid gap-8 p-6 md:grid-cols-[.8fr_1.2fr] md:p-8">
        <div className="grid gap-6 md:border-r md:border-[var(--border)] md:pr-8">
          <ControlInput
            label="Founder economic ownership"
            value={scenario.founder}
            max={100}
            suffix="%"
            onChange={(value) => setScenario({ ...scenario, name: "Custom", founder: value, investors: 100 - value })}
          />
          <ControlInput
            label="Founder votes per share"
            value={scenario.multiplier}
            min={1}
            max={20}
            suffix="×"
            onChange={(value) => setScenario({ ...scenario, name: "Custom", multiplier: value })}
          />
          <ControlInput
            label="Founder board seats"
            value={scenario.founderBoard}
            min={0}
            max={9}
            suffix=""
            onChange={(value) => setScenario({ ...scenario, name: "Custom", founderBoard: value })}
          />
          <ControlInput
            label="Investor board seats"
            value={scenario.investorBoard}
            min={0}
            max={9}
            suffix=""
            onChange={(value) => setScenario({ ...scenario, name: "Custom", investorBoard: value })}
          />
          <ControlInput
            label="Independent seats"
            value={scenario.independentBoard}
            min={0}
            max={9}
            suffix=""
            onChange={(value) => setScenario({ ...scenario, name: "Custom", independentBoard: value })}
          />
        </div>

        <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-3">
          <MetricRing label="Economic ownership" value={scenario.founder} tone="cyan" />
          <MetricRing label="Voting power" value={votingPower} tone="violet" />
          <MetricRing label="Founder board seats" value={boardPower} tone="coral" />

          <div className="col-span-full border-t border-[var(--border)] pt-5">
            <small className="font-display text-[10px] font-bold uppercase tracking-[.14em] text-[var(--primary)]">
              READING
            </small>
            <strong className="mt-2.5 block text-[14px] font-semibold text-[var(--foreground)]">
              {votingPower >= 50 ? "Founder controls the shareholder vote." : "Founder lacks unilateral shareholder control."}
            </strong>
            <span className="mt-1.5 block text-[12px] leading-relaxed text-[var(--muted-foreground)]">
              {boardPower > 50
                ? "Founder-appointed seats form a board majority in this simplified model."
                : boardPower === 50
                  ? "The board is evenly split; independents and negotiated rights become decisive."
                  : "Board outcomes depend on other directors, reserved matters, and fiduciary duties."}
            </span>
          </div>
        </div>
      </Card>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Card className="p-6">
          <small className="font-display text-[10px] font-bold uppercase tracking-[.14em] text-[var(--secondary)]">
            CONTROLLED-COMPANY CASE
          </small>
          <h3 className="m-0 mt-4 text-xl font-semibold text-[var(--foreground)]">Meta</h3>
          <p className="mt-2 text-[13px] leading-relaxed text-[var(--muted-foreground)]">
            Its 2026 proxy reports Class B at ten votes per share and Mark Zuckerberg at about 60.8% of total voting power.
          </p>
          <span className="mt-4 block border-t border-[var(--border)] pt-3 text-[11px] text-[var(--muted-foreground)]">
            High voting control; meaningful governance tradeoffs.
          </span>
        </Card>
        <Card className="p-6">
          <small className="font-display text-[10px] font-bold uppercase tracking-[.14em] text-[var(--secondary)]">
            ONE-SHARE CASE
          </small>
          <h3 className="m-0 mt-4 text-xl font-semibold text-[var(--foreground)]">Netflix</h3>
          <p className="mt-2 text-[13px] leading-relaxed text-[var(--muted-foreground)]">
            Its 2026 proxy describes one class with one vote per share and annual director elections.
          </p>
          <span className="mt-4 block border-t border-[var(--border)] pt-3 text-[11px] text-[var(--muted-foreground)]">
            Public-company success does not require permanent founder voting control.
          </span>
        </Card>
        <Card className="p-6">
          <small className="font-display text-[10px] font-bold uppercase tracking-[.14em] text-[var(--secondary)]">
            VOYAGE DECISION
          </small>
          <h3 className="m-0 mt-4 text-xl font-semibold text-[var(--foreground)]">Choose by stage</h3>
          <p className="mt-2 text-[13px] leading-relaxed text-[var(--muted-foreground)]">
            Model dual-class, board rights, investor protections, sunsets, transfer conversion, and dilution before issuing shares.
          </p>
          <span className="mt-4 block border-t border-[var(--border)] pt-3 text-[11px] text-[var(--muted-foreground)]">
            Use startup counsel before adopting any control structure.
          </span>
        </Card>
      </div>
    </section>
  );
}

function ControlInput({
  label,
  value,
  min = 0,
  max,
  suffix,
  onChange,
}: {
  label: string;
  value: number;
  min?: number;
  max: number;
  suffix: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="grid gap-2.5">
      <span className="flex items-center justify-between text-[12px] text-[var(--muted-foreground)]">
        {label}
        <strong className="font-display text-[12px] font-semibold text-[var(--foreground)]">
          {value}
          {suffix}
        </strong>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[var(--primary)]"
      />
    </label>
  );
}

const ringTones: Record<string, string> = {
  cyan: "var(--chart-1)",
  violet: "var(--chart-4)",
  coral: "var(--chart-2)",
};

function MetricRing({ label, value, tone }: { label: string; value: number; tone: string }) {
  const rounded = Math.round(value * 10) / 10;
  const ringStyle = {
    "--value": `${Math.min(100, value) * 3.6}deg`,
    "--ring": ringTones[tone] ?? "var(--chart-1)",
    backgroundImage: "conic-gradient(var(--ring) var(--value), var(--border) 0)",
  } as CSSProperties;

  return (
    <div className="text-center">
      <div className={cn("relative mx-auto grid aspect-square w-24 place-items-center rounded-full sm:w-28")} style={ringStyle}>
        <div className="absolute inset-[8px] rounded-full bg-[var(--card)]" />
        <span className="relative z-10 font-display text-base font-semibold text-[var(--foreground)]">{rounded}%</span>
      </div>
      <strong className="mt-3 block text-[10px] font-medium uppercase tracking-wide text-[var(--muted-foreground)]">
        {label}
      </strong>
    </div>
  );
}
