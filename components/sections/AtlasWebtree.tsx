"use client";

import type { CSSProperties } from "react";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowUpRight, Database, Layers3, Network } from "lucide-react";
import { Button } from "../ui/Button";
import { cn } from "../../lib/utils";
import { atlasNodes, type AtlasNode } from "../../app/data";
import { SectionHeading } from "./SectionHeading";

const toneVar: Record<AtlasNode["tone"], string> = {
  cyan: "var(--chart-1)",
  coral: "var(--chart-2)",
  violet: "var(--chart-4)",
};

function NodeIcon({ tone }: { tone: AtlasNode["tone"] }) {
  const Icon = tone === "cyan" ? Network : tone === "coral" ? Database : Layers3;
  return <Icon size={18} strokeWidth={1.7} aria-hidden="true" />;
}

export function AtlasWebtree() {
  const [selectedNode, setSelectedNode] = useState<AtlasNode>(atlasNodes[0]);

  const relationNodes = useMemo(
    () =>
      selectedNode.relations
        .map((id) => atlasNodes.find((node) => node.id === id))
        .filter((node): node is AtlasNode => Boolean(node)),
    [selectedNode],
  );

  return (
    <section id="atlas" className="section-pad py-16 md:py-24">
      <SectionHeading
        eyebrow="01 · Master webtree"
        title="Everything affects something else."
        copy="Select any node to see its purpose, dependencies, and next destination. The product, company, and founder are one operating system."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_360px] lg:items-start">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3" role="list" aria-label="VOYAGE systems">
          {atlasNodes.map((node) => {
            const active = selectedNode.id === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedNode(node)}
                aria-pressed={active}
                style={{ "--tone": toneVar[node.tone] } as CSSProperties}
                className={cn(
                  "flex items-start gap-3 rounded-[var(--radius)] border bg-[var(--card)] p-4 text-left transition-colors duration-150",
                  active ? "border-[var(--tone)] bg-[var(--muted)]" : "border-[var(--border)] hover:border-[var(--tone)]",
                )}
              >
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--muted)] text-[var(--tone)]">
                  <NodeIcon tone={node.tone} />
                </span>
                <span className="grid gap-1">
                  <small className="font-display text-[10px] font-bold uppercase tracking-[.1em] text-[var(--muted-foreground)]">
                    {node.eyebrow}
                  </small>
                  <strong className="text-[15px] font-semibold text-[var(--foreground)]">{node.title}</strong>
                  <em className="text-[13px] not-italic leading-snug text-[var(--muted-foreground)]">{node.summary}</em>
                </span>
              </button>
            );
          })}
        </div>

        <article
          aria-live="polite"
          style={{ "--tone": toneVar[selectedNode.tone] } as CSSProperties}
          className="sticky top-6 grid gap-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-6"
        >
          <p className="m-0 font-display text-[11px] font-bold uppercase tracking-[.12em] text-[var(--tone)]">
            {selectedNode.eyebrow}
          </p>
          <h3 className="m-0 text-xl font-semibold text-[var(--foreground)]">{selectedNode.title}</h3>
          <blockquote className="m-0 border-l-2 border-[var(--tone)] pl-3 text-[14px] leading-relaxed text-[var(--foreground)]">
            {selectedNode.summary}
          </blockquote>
          <span className="text-[13px] leading-relaxed text-[var(--muted-foreground)]">{selectedNode.detail}</span>
          <div className="grid gap-2">
            <small className="font-display text-[10px] font-bold uppercase tracking-[.1em] text-[var(--muted-foreground)]">
              Connected to
            </small>
            <div className="flex flex-wrap gap-2">
              {relationNodes.map(
                (node) =>
                  node && (
                    <Button key={node.id} variant="ghost" size="sm" onClick={() => setSelectedNode(node)}>
                      <ArrowLeft size={13} aria-hidden="true" /> {node.title}
                    </Button>
                  ),
              )}
            </div>
          </div>
          <a
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--primary)] hover:underline"
            href={selectedNode.href}
          >
            Explore this system <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </article>
      </div>
    </section>
  );
}
