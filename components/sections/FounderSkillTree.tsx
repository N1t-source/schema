"use client";

import { useState } from "react";
import { Button } from "../ui/Button";
import { SectionHeading } from "./SectionHeading";

const skillStages = [
  {
    stage: "Now",
    title: "Prove the journey",
    skills: ["Product discovery", "TypeScript web craft", "Postgres fundamentals", "Rights vocabulary", "Cash discipline"],
    hire: "Use advisors for contracts, tax, and security review.",
  },
  {
    stage: "Launch",
    title: "Operate safely",
    skills: ["Playback reliability", "Creator onboarding", "Audience growth", "Support operations", "Unit economics"],
    hire: "First specialists: media/platform engineer and content-rights counsel.",
  },
  {
    stage: "Traction",
    title: "Build the machine",
    skills: ["Team leadership", "Partner pipeline", "Financial controls", "Analytics", "Fundraising"],
    hire: "Add content operations, growth, finance, and engineering ownership.",
  },
  {
    stage: "Scale",
    title: "Govern the company",
    skills: ["Board communication", "Portfolio strategy", "Risk systems", "Executive hiring", "Capital allocation"],
    hire: "Founder moves from task owner to system designer and chief allocator.",
  },
];

export function FounderSkillTree() {
  const [skillStage, setSkillStage] = useState(0);
  const current = skillStages[skillStage];

  return (
    <section id="founder" className="section-pad py-16 md:py-24">
      <SectionHeading
        eyebrow="09 · Solo-founder skill tree"
        title="Know the system. Don’t become every department."
        copy="The founder’s job evolves from proving the product to designing the company and allocating attention, people, and capital."
      />

      <div className="flex flex-wrap gap-3" role="tablist" aria-label="Founder skill stages">
        {skillStages.map((item, index) => (
          <Button
            key={item.stage}
            role="tab"
            aria-selected={skillStage === index}
            variant={skillStage === index ? "primary" : "outline"}
            size="sm"
            onClick={() => setSkillStage(index)}
          >
            {item.stage}
          </Button>
        ))}
      </div>

      <div className="mt-8 grid gap-8 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-7 md:grid-cols-[minmax(220px,.6fr)_1fr] md:p-10">
        <div>
          <p className="m-0 font-display text-[11px] font-bold uppercase tracking-[.14em] text-[var(--primary)]">
            Stage {skillStage + 1}
          </p>
          <h3 className="m-0 mt-3 text-2xl font-semibold text-[var(--foreground)]">{current.title}</h3>
          <p className="m-0 mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">{current.hire}</p>
        </div>
        <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
          {current.skills.map((skill, index) => (
            <li
              key={skill}
              className="flex items-center gap-3 rounded-[var(--radius)] border border-[var(--border)] px-4 py-3"
            >
              <span className="font-display text-xs font-bold text-[var(--muted-foreground)]">0{index + 1}</span>
              <span className="flex-1 text-sm font-medium text-[var(--foreground)]">{skill}</span>
              <span className="font-display text-[9px] font-bold uppercase tracking-[.1em] text-[var(--primary)]">
                {index < 2 ? "Build" : "Understand"}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--card)] p-6">
        <strong className="block font-display text-[11px] font-bold uppercase tracking-[.1em] text-[var(--accent)]">
          Never solo these without qualified review:
        </strong>
        <span className="mt-2 block text-sm leading-relaxed text-[var(--muted-foreground)]">
          Content licenses · securities issuance · tax elections · privacy incidents · production security · public-company preparation
        </span>
      </div>
    </section>
  );
}
