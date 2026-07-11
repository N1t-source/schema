"use client";

import { useState } from "react";
import { Card } from "../ui/Card";
import { Input } from "../ui/Input";
import { cn } from "../../lib/utils";
import { states } from "../../app/data";
import { SectionHeading } from "./SectionHeading";

export function StatesNavigator() {
  const [selectedState, setSelectedState] = useState("ND");
  const [stateQuery, setStateQuery] = useState("");

  const stateInfo = states.find(([code]) => code === selectedState) ?? states[34];
  const stateMatches = states.filter(([, name]) => name.toLowerCase().includes(stateQuery.toLowerCase()));

  return (
    <section id="states" className="section-pad py-16 md:py-24">
      <SectionHeading
        eyebrow="07 · Nationwide navigator"
        title="Form once. Qualify where you operate."
        copy="Every state and D.C. is represented. Use the navigator as a decision index, then confirm current fees and rules through the linked official directory."
      />
      <div className="grid gap-6 md:grid-cols-[1.2fr_.8fr] md:items-start">
        <Card className="p-6 md:p-8">
          <label
            htmlFor="state-search"
            className="mb-2.5 block font-display text-[10px] font-bold uppercase tracking-[.13em] text-[var(--muted-foreground)]"
          >
            Find a jurisdiction
          </label>
          <Input
            id="state-search"
            value={stateQuery}
            onChange={(e) => setStateQuery(e.target.value)}
            placeholder="Search all 50 states + D.C."
            aria-label="Search all 50 states and D.C."
          />
          <div className="mt-5 grid grid-cols-6 gap-1.5 sm:grid-cols-8 md:grid-cols-9">
            {stateMatches.map(([code, name]) => (
              <button
                key={code}
                aria-label={name}
                title={name}
                onClick={() => setSelectedState(code)}
                className={cn(
                  "aspect-square rounded-[calc(var(--radius)-4px)] border text-[11px] font-medium transition-colors duration-150",
                  selectedState === code
                    ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                    : "border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:border-[var(--primary)] hover:text-[var(--foreground)]",
                )}
              >
                {code}
              </button>
            ))}
          </div>
        </Card>

        <Card className="p-6 md:p-8" aria-live="polite">
          <p className="m-0 font-display text-[11px] font-bold uppercase tracking-[.13em] text-[var(--primary)]">
            {stateInfo[2]} jurisdiction
          </p>
          <h3 className="m-0 mt-3 text-[32px] font-semibold leading-tight tracking-tight text-[var(--foreground)] md:text-[36px]">
            {stateInfo[1]}
          </h3>

          {selectedState === "ND" ? (
            <>
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--muted)] p-3.5">
                  <small className="block font-display text-[10px] uppercase tracking-wide text-[var(--muted-foreground)]">
                    Domestic LLC
                  </small>
                  <strong className="mt-2 block text-[13px] text-[var(--foreground)]">$135 formation</strong>
                  <em className="mt-1 block text-[10px] not-italic text-[var(--muted-foreground)]">$50 annual · Nov 15</em>
                </div>
                <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--muted)] p-3.5">
                  <small className="block font-display text-[10px] uppercase tracking-wide text-[var(--muted-foreground)]">
                    Domestic corporation
                  </small>
                  <strong className="mt-2 block text-[13px] text-[var(--foreground)]">$100 formation</strong>
                  <em className="mt-1 block text-[10px] not-italic text-[var(--muted-foreground)]">$25 annual · Aug 1</em>
                </div>
              </div>
              <p className="mt-5 min-h-[4.5rem] text-[13px] leading-relaxed text-[var(--muted-foreground)]">
                Your home-state baseline. A Delaware entity operating here may also need North Dakota authority and ongoing filings.
              </p>
            </>
          ) : selectedState === "DE" ? (
            <>
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--muted)] p-3.5">
                  <small className="block font-display text-[10px] uppercase tracking-wide text-[var(--muted-foreground)]">
                    Corporation
                  </small>
                  <strong className="mt-2 block text-[13px] text-[var(--foreground)]">Annual report</strong>
                  <em className="mt-1 block text-[10px] not-italic text-[var(--muted-foreground)]">Due March 1</em>
                </div>
                <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--muted)] p-3.5">
                  <small className="block font-display text-[10px] uppercase tracking-wide text-[var(--muted-foreground)]">
                    Franchise tax
                  </small>
                  <strong className="mt-2 block text-[13px] text-[var(--foreground)]">$175 minimum*</strong>
                  <em className="mt-1 block text-[10px] not-italic text-[var(--muted-foreground)]">Method-dependent</em>
                </div>
              </div>
              <p className="mt-5 min-h-[4.5rem] text-[13px] leading-relaxed text-[var(--muted-foreground)]">
                A common venture path, not a universal default. If the real operation is in North Dakota, expect foreign qualification and two-state maintenance.
              </p>
            </>
          ) : (
            <>
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--muted)] p-3.5">
                  <small className="block font-display text-[10px] uppercase tracking-wide text-[var(--muted-foreground)]">
                    Home-state path
                  </small>
                  <strong className="mt-2 block text-[13px] text-[var(--foreground)]">Usually simpler</strong>
                  <em className="mt-1 block text-[10px] not-italic text-[var(--muted-foreground)]">One primary filing system</em>
                </div>
                <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--muted)] p-3.5">
                  <small className="block font-display text-[10px] uppercase tracking-wide text-[var(--muted-foreground)]">
                    Out-of-state entity
                  </small>
                  <strong className="mt-2 block text-[13px] text-[var(--foreground)]">May qualify here</strong>
                  <em className="mt-1 block text-[10px] not-italic text-[var(--muted-foreground)]">If transacting business</em>
                </div>
              </div>
              <p className="mt-5 min-h-[4.5rem] text-[13px] leading-relaxed text-[var(--muted-foreground)]">
                Use this state as a comparison point. Formation fees, annual reports, franchise taxes, publication rules, and foreign-qualification triggers vary and change.
              </p>
            </>
          )}

          <a
            href="https://www.nass.org/initiatives/business-services"
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block border-b border-[var(--primary)] pb-0.5 text-[12px] font-medium text-[var(--primary)]"
          >
            Open official state-services directory ↗
          </a>
          <small className="mt-5 block text-[11px] text-[var(--muted-foreground)]">
            Snapshot reviewed July 10, 2026 · *Delaware method and filer status matter
          </small>
        </Card>
      </div>
    </section>
  );
}
