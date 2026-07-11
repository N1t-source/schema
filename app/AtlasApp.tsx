"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Compass, Database, Layers3, ListMusic, Network, PlayCircle, Sparkles, Users } from "lucide-react";
import { Badge } from "../components/ui/Badge";
import { Button, buttonVariants } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { cn } from "../lib/utils";
import { atlasNodes, navItems, officialSources, states } from "./data";

const scenarioPresets = [
  { name: "Bootstrapped", founder: 100, investors: 0, multiplier: 1, founderBoard: 1, investorBoard: 0, independentBoard: 0 },
  { name: "Angel round", founder: 80, investors: 20, multiplier: 1, founderBoard: 2, investorBoard: 1, independentBoard: 0 },
  { name: "Investor-balanced", founder: 58, investors: 42, multiplier: 1, founderBoard: 2, investorBoard: 2, independentBoard: 1 },
  { name: "Dual-class", founder: 18, investors: 82, multiplier: 10, founderBoard: 2, investorBoard: 1, independentBoard: 2 },
  { name: "Public / one vote", founder: 12, investors: 88, multiplier: 1, founderBoard: 1, investorBoard: 0, independentBoard: 8 },
];

const architectureLayers = [
  ["Experiences", "Viewer web", "Partner portal", "Admin console"],
  ["API boundary", "/api/v1 catalog", "/api/v1 playback", "/api/v1 operations"],
  ["Domain core", "Identity", "Catalog", "Rights", "Entitlements", "Editorial"],
  ["Async systems", "Media worker", "Notifications", "Analytics projections"],
  ["Providers", "Managed auth", "PostgreSQL", "Object storage", "CDN + observability"],
];

const streamingSteps = ["Authorized upload", "Private raw storage", "Processing job", "FFmpeg HLS", "Quality control", "Protected package", "Rights gate", "Signed playback"];

const skillStages = [
  { stage: "Now", title: "Prove the journey", skills: ["Product discovery", "TypeScript web craft", "Postgres fundamentals", "Rights vocabulary", "Cash discipline"], hire: "Use advisors for contracts, tax, and security review." },
  { stage: "Launch", title: "Operate safely", skills: ["Playback reliability", "Creator onboarding", "Audience growth", "Support operations", "Unit economics"], hire: "First specialists: media/platform engineer and content-rights counsel." },
  { stage: "Traction", title: "Build the machine", skills: ["Team leadership", "Partner pipeline", "Financial controls", "Analytics", "Fundraising"], hire: "Add content operations, growth, finance, and engineering ownership." },
  { stage: "Scale", title: "Govern the company", skills: ["Board communication", "Portfolio strategy", "Risk systems", "Executive hiring", "Capital allocation"], hire: "Founder moves from task owner to system designer and chief allocator." },
];

export function AtlasApp() {
  const [selectedNode, setSelectedNode] = useState(atlasNodes[0]);
  const [selectedState, setSelectedState] = useState("ND");
  const [stateQuery, setStateQuery] = useState("");
  const [scenario, setScenario] = useState(scenarioPresets[2]);
  const [skillStage, setSkillStage] = useState(0);

  const stateInfo = states.find(([code]) => code === selectedState) ?? states[34];
  const stateMatches = states.filter(([, name]) => name.toLowerCase().includes(stateQuery.toLowerCase()));
  const founderVotes = scenario.founder * scenario.multiplier;
  const totalVotes = founderVotes + scenario.investors;
  const votingPower = totalVotes ? (founderVotes / totalVotes) * 100 : 0;
  const totalBoard = scenario.founderBoard + scenario.investorBoard + scenario.independentBoard;
  const boardPower = totalBoard ? (scenario.founderBoard / totalBoard) * 100 : 0;

  const relationNodes = useMemo(
    () => selectedNode.relations.map((id) => atlasNodes.find((node) => node.id === id)).filter(Boolean),
    [selectedNode],
  );

  const applyScenario = (name: string) => {
    const preset = scenarioPresets.find((item) => item.name === name);
    if (preset) setScenario({ ...preset });
  };

  return (
    <div className="app-shell">
      <a className="skip-link" href="#top">Skip to main content</a>
      <aside className="sidebar">
        <a className="brand" href="#top" aria-label="VOYAGE Founder Atlas home">
          <span className="brand-mark">V</span>
          <span><strong>VOYAGE</strong><small>Founder Atlas</small></span>
        </a>
        <nav aria-label="Atlas sections">
          {navItems.map(([id, label], index) => (
            <a href={`#${id}`} key={id}><span>{String(index + 1).padStart(2, "0")}</span>{label}</a>
          ))}
        </nav>
        <div className="sidebar-note">
          <Badge variant="success"><span className="status-dot" /> Live blueprint</Badge>
          <p><strong>Scaffold v1.0</strong><br />Research snapshot: July 2026</p>
        </div>
      </aside>

      <main id="top">
        <header className="mobile-header">
          <a className="brand" href="#top"><span className="brand-mark">V</span><strong>VOYAGE</strong></a>
          <a href="#atlas">Open atlas</a>
        </header>

        <section className="hero section-pad" aria-labelledby="hero-title">
          <div className="aurora aurora-one" /><div className="aurora aurora-two" />
          <div className="hero-copy">
            <p className="kicker"><span /> Journey ahead · the company behind the platform</p>
            <h1 id="hero-title">Build the world.<br /><em>Keep the compass.</em></h1>
            <p className="hero-lede">One connected operating blueprint for taking VOYAGE from a solo-founder prototype to a rights-aware global streaming company.</p>
            <div className="hero-actions">
              <a className={cn(buttonVariants({ variant: "primary", size: "lg" }), "primary-button")} href="#atlas">Enter the atlas <ArrowRight size={16} aria-hidden="true" /></a>
              <a className={cn(buttonVariants({ variant: "ghost", size: "lg" }), "text-button")} href="#governance">Model founder control <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="orbit" aria-hidden="true">
            <div className="orbit-ring ring-one" /><div className="orbit-ring ring-two" />
            <span className="orbit-core"><Compass size={34} strokeWidth={1.5} aria-hidden="true" /></span>
            <span className="orbit-label orbit-product">PRODUCT</span>
            <span className="orbit-label orbit-company">COMPANY</span>
            <span className="orbit-label orbit-founder">FOUNDER</span>
          </div>
          <div className="hero-stats">
            <div><strong>17</strong><span>connected systems</span></div>
            <div><strong>51</strong><span>jurisdictions</span></div>
            <div><strong>5</strong><span>schema stages</span></div>
            <div><strong>8</strong><span>control lenses</span></div>
          </div>
        </section>

        <section id="atlas" className="section-pad atlas-section">
          <SectionHeading eyebrow="01 · Master webtree" title="Everything affects something else." copy="Select any node to see its purpose, dependencies, and next destination. The product, company, and founder are one operating system." />
          <div className="atlas-workspace" data-diagram="webtree">
            <div className="node-grid" role="list" aria-label="VOYAGE systems">
              {atlasNodes.map((node) => (
                <button
                  className={`atlas-node ${node.tone} ${selectedNode.id === node.id ? "active" : ""}`}
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  aria-pressed={selectedNode.id === node.id}
                >
                  <span className="node-symbol"><NodeIcon tone={node.tone} /></span>
                  <span><small>{node.eyebrow}</small><strong>{node.title}</strong><em>{node.summary}</em></span>
                </button>
              ))}
            </div>
            <article className={`node-inspector ${selectedNode.tone}`} aria-live="polite">
              <p>{selectedNode.eyebrow}</p>
              <h3>{selectedNode.title}</h3>
              <blockquote>{selectedNode.summary}</blockquote>
              <span>{selectedNode.detail}</span>
              <div className="relation-list">
                <small>Connected to</small>
                {relationNodes.map((node) => node && <Button key={node.id} variant="ghost" size="sm" onClick={() => setSelectedNode(node)}><ArrowLeft size={13} aria-hidden="true" /> {node.title}</Button>)}
              </div>
              <a className="inspector-link" href={selectedNode.href}>Explore this system <ArrowUpRight size={14} aria-hidden="true" /></a>
            </article>
          </div>
        </section>

        <section id="product" className="section-pad panel-section">
          <SectionHeading eyebrow="02 · Product pillars" title="Viewer first. Rights underneath." copy="The public experience stays cinematic and simple while operational complexity remains behind protected role boundaries." />
          <div className="pillar-grid">
            <Pillar number="01" title="Discover" copy="Editorial journeys, mood, genre, format, duration, region, and explainable recommendations." accent="cyan" />
            <Pillar number="02" title="Watch" copy="Fast HLS startup, progress, subtitles, audio, accessibility, and calm failure recovery." accent="violet" />
            <Pillar number="03" title="Collect" copy="Private, unlisted, and public anime playlists with stable share links and ordering." accent="coral" />
            <Pillar number="04" title="Partner" copy="Curated creator onboarding, rights review, release controls, analytics, and statements." accent="gold" />
          </div>
          <div className="boundary-diagram diagram-card" data-diagram="roles">
            <div className="boundary viewer-boundary"><small>PUBLIC + VIEWER</small><strong>Browse · Play · Save · Share</strong><span>No ingestion or rights controls</span></div>
            <div className="boundary partner-boundary"><small>APPROVED PARTNER</small><strong>Submit · Review · Report</strong><span>Only authorized projects</span></div>
            <div className="boundary admin-boundary"><small>INTERNAL OPERATIONS</small><strong>Rights · Media · Editorial · Finance</strong><span>Server-enforced, least privilege, audited</span></div>
          </div>
        </section>

        <section id="architecture" className="section-pad">
          <SectionHeading eyebrow="03 · System architecture" title="A modular monolith with clear exits." copy="One API can move quickly at MVP scale. Domain boundaries, async media work, and provider adapters keep later separation possible." />
          <div className="architecture-stack diagram-card" data-diagram="architecture">
            {architectureLayers.map(([label, ...items], index) => (
              <div className="architecture-row" key={label}>
                <small>{String(index + 1).padStart(2, "0")} · {label}</small>
                <div>{items.map((item) => <span key={item}>{item}</span>)}</div>
              </div>
            ))}
          </div>
          <div className="api-versioning">
            <article><p>Today</p><h3>/api/v1</h3><span>Additive fields, new optional filters, stable error envelope, cursor pagination.</span></article>
            <i>→</i>
            <article><p>Deprecation window</p><h3>v1 + v2</h3><span>Breaking contract published, telemetry measures migration, sunset date communicated.</span></article>
            <i>→</i>
            <article><p>Later</p><h3>/api/v2</h3><span>Old clients rejected only after an explicit support window and verified adoption.</span></article>
          </div>
        </section>

        <section id="database" className="section-pad panel-section">
          <SectionHeading eyebrow="04 · Database evolution" title="Preserve the prototype. Change the center of gravity." copy="The original schema remains intact. Useful catalog and library concepts migrate; rights and protected media become first-class." />
          <div className="migration-flow diagram-card" data-diagram="database">
            <div className="legacy-card"><small>LEGACY · 21 TABLES</small><h3>Anime social prototype</h3><p>Anime · seasons · episodes · lists · favorites · history · ratings · follows · comments</p><span>Preserved read-only</span></div>
            <div className="migration-arrow"><span>MAP</span>→</div>
            <div className="target-domains">
              {['Identity adapter','Catalog','Viewer library','Rights + territory','Media + playback','Partners','Editorial','Audit + finance'].map((item, i) => <span key={item}><small>0{i + 1}</small>{item}</span>)}
            </div>
          </div>
          <div className="version-lane">
            {[['V1','Foundation','Accounts, catalog, lists, progress'],['V2','Streaming','Rights, plans, entitlements, packages'],['V3','Operations','Media jobs, partners, review'],['V4','Programming','Collections, slots, audit'],['V5','Growth','Ratings, follows, comments—optional']].map(([v,t,c]) => <article key={v}><small>{v}</small><strong>{t}</strong><span>{c}</span></article>)}
          </div>
        </section>

        <section id="streaming" className="section-pad">
          <SectionHeading eyebrow="05 · Media pipeline" title="Never hand the player a raw file." copy="Upload, processing, storage, rights, and playback authorization are separate responsibilities with observable failure states." />
          <div className="pipeline diagram-card" data-diagram="streaming">
            {streamingSteps.map((step, index) => <div key={step}><span>{String(index + 1).padStart(2, "0")}</span><strong>{step}</strong>{index < streamingSteps.length - 1 && <i>→</i>}</div>)}
          </div>
          <div className="gate-grid">
            {['Identity or guest','Profile maturity','Plan entitlement','Territory','Rights window','Release status','Device policy','Short-lived token'].map((gate, i) => <span key={gate}><b>{i + 1}</b>{gate}</span>)}
          </div>
        </section>

        <section id="business" className="section-pad panel-section">
          <SectionHeading eyebrow="06 · Business operating system" title="A streaming company is more than software." copy="The opening strategy ties each new obligation to a business proof point instead of building an expensive corporate shell too early." />
          <div className="business-paths">
            <article className="path-card recommended"><small>LEAN START</small><h3>North Dakota LLC</h3><p>Simple home-state operating shell while validating product, rights conversations, and audience.</p><ul><li>Lower governance overhead</li><li>Flexible tax treatment</li><li>Convert deliberately before institutional equity</li></ul></article>
            <article className="path-card"><small>LOCAL CORPORATION</small><h3>North Dakota corporation</h3><p>Corporate form without Delaware duplication; viable if outside venture capital is not the immediate path.</p><ul><li>Shares and board structure</li><li>Home-state filings</li><li>Less conventional for venture rounds</li></ul></article>
            <article className="path-card"><small>VENTURE / IPO PATH</small><h3>Delaware C corporation</h3><p>Common institutional-investor path, then foreign-qualify where VOYAGE actually transacts business.</p><ul><li>Flexible equity financing</li><li>Developed corporate law</li><li>Two-state compliance when operating in ND</li></ul></article>
          </div>
          <div className="tax-note"><strong>S-corp is a tax election—not a state entity.</strong><span>IRS rules generally limit it to one class of stock, no more than 100 shareholders, and qualifying domestic shareholders. That conflicts with many venture and dual-class plans.</span></div>
          <div className="business-pillars">
            {['Entity + governance','IP assignment','Content rights chain','Banking + accounting','Insurance','Privacy + trust','Hiring + equity','Capital strategy'].map((item, i) => <span key={item}><small>{String(i + 1).padStart(2, '0')}</small>{item}</span>)}
          </div>
        </section>

        <section id="states" className="section-pad">
          <SectionHeading eyebrow="07 · Nationwide navigator" title="Form once. Qualify where you operate." copy="Every state and D.C. is represented. Use the navigator as a decision index, then confirm current fees and rules through the linked official directory." />
          <div className="state-layout">
            <div className="state-picker">
              <label htmlFor="state-search">Find a jurisdiction</label>
              <Input id="state-search" value={stateQuery} onChange={(e) => setStateQuery(e.target.value)} placeholder="Search all 50 states + D.C." aria-label="Search all 50 states and D.C." />
              <div className="state-grid">
                {stateMatches.map(([code, name]) => <button key={code} aria-label={name} title={name} className={selectedState === code ? 'active' : ''} onClick={() => setSelectedState(code)}>{code}</button>)}
              </div>
            </div>
            <article className="state-detail">
              <p>{stateInfo[2]} jurisdiction</p><h3>{stateInfo[1]}</h3>
              {selectedState === 'ND' ? <>
                <div className="state-facts"><span><small>Domestic LLC</small><strong>$135 formation</strong><em>$50 annual · Nov 15</em></span><span><small>Domestic corporation</small><strong>$100 formation</strong><em>$25 annual · Aug 1</em></span></div>
                <p className="detail-copy">Your home-state baseline. A Delaware entity operating here may also need North Dakota authority and ongoing filings.</p>
              </> : selectedState === 'DE' ? <>
                <div className="state-facts"><span><small>Corporation</small><strong>Annual report</strong><em>Due March 1</em></span><span><small>Franchise tax</small><strong>$175 minimum*</strong><em>Method-dependent</em></span></div>
                <p className="detail-copy">A common venture path, not a universal default. If the real operation is in North Dakota, expect foreign qualification and two-state maintenance.</p>
              </> : <>
                <div className="state-facts"><span><small>Home-state path</small><strong>Usually simpler</strong><em>One primary filing system</em></span><span><small>Out-of-state entity</small><strong>May qualify here</strong><em>If transacting business</em></span></div>
                <p className="detail-copy">Use this state as a comparison point. Formation fees, annual reports, franchise taxes, publication rules, and foreign-qualification triggers vary and change.</p>
              </>}
              <a href="https://www.nass.org/initiatives/business-services" target="_blank" rel="noreferrer">Open official state-services directory ↗</a>
              <small className="source-stamp">Snapshot reviewed July 10, 2026 · *Delaware method and filer status matter</small>
            </article>
          </div>
        </section>

        <section id="governance" className="section-pad panel-section">
          <SectionHeading eyebrow="08 · Founder-control lab" title="Ownership is not the same as control." copy="Change the scenario to see how economics, votes, and board composition can point in different directions." />
          <div className="scenario-tabs" role="group" aria-label="Governance scenarios">
            {scenarioPresets.map((item) => <Button key={item.name} variant={scenario.name === item.name ? "primary" : "outline"} size="sm" className={scenario.name === item.name ? 'active' : ''} onClick={() => applyScenario(item.name)}>{item.name}</Button>)}
          </div>
          <div className="control-lab diagram-card" data-diagram="governance">
            <div className="control-inputs">
              <ControlInput label="Founder economic ownership" value={scenario.founder} max={100} suffix="%" onChange={(value) => setScenario({ ...scenario, name: 'Custom', founder: value, investors: 100 - value })} />
              <ControlInput label="Founder votes per share" value={scenario.multiplier} min={1} max={20} suffix="×" onChange={(value) => setScenario({ ...scenario, name: 'Custom', multiplier: value })} />
              <ControlInput label="Founder board seats" value={scenario.founderBoard} min={0} max={9} suffix="" onChange={(value) => setScenario({ ...scenario, name: 'Custom', founderBoard: value })} />
              <ControlInput label="Investor board seats" value={scenario.investorBoard} min={0} max={9} suffix="" onChange={(value) => setScenario({ ...scenario, name: 'Custom', investorBoard: value })} />
              <ControlInput label="Independent seats" value={scenario.independentBoard} min={0} max={9} suffix="" onChange={(value) => setScenario({ ...scenario, name: 'Custom', independentBoard: value })} />
            </div>
            <div className="control-results">
              <MetricRing label="Economic ownership" value={scenario.founder} tone="cyan" />
              <MetricRing label="Voting power" value={votingPower} tone="violet" />
              <MetricRing label="Founder board seats" value={boardPower} tone="coral" />
              <div className="control-reading"><small>READING</small><strong>{votingPower >= 50 ? 'Founder controls the shareholder vote.' : 'Founder lacks unilateral shareholder control.'}</strong><span>{boardPower > 50 ? 'Founder-appointed seats form a board majority in this simplified model.' : boardPower === 50 ? 'The board is evenly split; independents and negotiated rights become decisive.' : 'Board outcomes depend on other directors, reserved matters, and fiduciary duties.'}</span></div>
            </div>
          </div>
          <div className="case-grid">
            <article><small>CONTROLLED-COMPANY CASE</small><h3>Meta</h3><p>Its 2026 proxy reports Class B at ten votes per share and Mark Zuckerberg at about 60.8% of total voting power.</p><span>High voting control; meaningful governance tradeoffs.</span></article>
            <article><small>ONE-SHARE CASE</small><h3>Netflix</h3><p>Its 2026 proxy describes one class with one vote per share and annual director elections.</p><span>Public-company success does not require permanent founder voting control.</span></article>
            <article><small>VOYAGE DECISION</small><h3>Choose by stage</h3><p>Model dual-class, board rights, investor protections, sunsets, transfer conversion, and dilution before issuing shares.</p><span>Use startup counsel before adopting any control structure.</span></article>
          </div>
        </section>

        <section id="founder" className="section-pad">
          <SectionHeading eyebrow="09 · Solo-founder skill tree" title="Know the system. Don’t become every department." copy="The founder’s job evolves from proving the product to designing the company and allocating attention, people, and capital." />
          <div className="skill-tabs" role="tablist">
            {skillStages.map((item, index) => <Button role="tab" aria-selected={skillStage === index} variant={skillStage === index ? "primary" : "outline"} size="sm" className={skillStage === index ? 'active' : ''} onClick={() => setSkillStage(index)} key={item.stage}>{item.stage}</Button>)}
          </div>
          <div className="skill-panel">
            <div><p>STAGE {skillStage + 1}</p><h3>{skillStages[skillStage].title}</h3><span>{skillStages[skillStage].hire}</span></div>
            <ul>{skillStages[skillStage].skills.map((skill, index) => <li key={skill}><small>0{index + 1}</small>{skill}<i>{index < 2 ? 'BUILD' : 'UNDERSTAND'}</i></li>)}</ul>
          </div>
          <div className="red-line"><strong>Never solo these without qualified review:</strong><span>Content licenses · securities issuance · tax elections · privacy incidents · production security · public-company preparation</span></div>
        </section>

        <section id="roadmap" className="section-pad panel-section">
          <SectionHeading eyebrow="10 · Company roadmap" title="Begin small without thinking small." copy="Each phase earns the right to take on the next layer of catalog cost, operational complexity, and capital." />
          <div className="roadmap">
            {[['0','Proof','Fictional catalog','Premium prototype + partner conversations'],['1','Curated launch','Indie shorts + pilots','Rights-safe AVOD/freemium launch'],['2','Catalog depth','Older + regional rights','Retention and unit economics'],['3','Programming','Festivals + studio events','Repeatable partner operations'],['4','Originals','Co-productions','Data-informed creative investment'],['5','Scale','Strategic licenses','Institutional capital or public path']].map(([n,t,c,g]) => <article key={n}><span>{n}</span><small>PHASE {n}</small><h3>{t}</h3><p>{c}</p><em>{g}</em></article>)}
          </div>
        </section>

        <section id="sources" className="section-pad sources-section">
          <SectionHeading eyebrow="11 · Source registry" title="Current facts need dates and owners." copy="Official sources support the legal and business overview. Strategic recommendations remain interpretations, not professional advice." />
          <div className="source-list">
            {officialSources.map((source, index) => <a href={source.url} target="_blank" rel="noreferrer" key={source.url}><small>{String(index + 1).padStart(2, '0')}</small><span><strong>{source.label}</strong><em>{source.use}</em></span><b>↗</b></a>)}
          </div>
          <div className="disclaimer"><strong>Educational blueprint—not legal, tax, securities, or investment advice.</strong><span>Fees, filing rules, tax treatment, qualification triggers, exchange standards, and securities laws can change. Confirm decisions with licensed counsel and a CPA who understand your facts.</span></div>
        </section>

        <footer><span className="brand-mark">V</span><div><strong>VOYAGE</strong><small>Journey ahead.</small></div><p>Founder Atlas · Scaffold v1.0 · July 2026</p><a href="#top">Back to top ↑</a></footer>
      </main>
    </div>
  );
}

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return <div className="section-heading"><p>{eyebrow}</p><div><h2>{title}</h2><span>{copy}</span></div></div>;
}

function Pillar({ number, title, copy, accent }: { number: string; title: string; copy: string; accent: string }) {
  const icons = { cyan: <Sparkles />, violet: <PlayCircle />, coral: <ListMusic />, gold: <Users /> };
  return <Card className={`pillar ${accent}`}><small>{number}</small><span className="pillar-icon">{icons[accent as keyof typeof icons]}</span><h3>{title}</h3><p>{copy}</p></Card>;
}

function NodeIcon({ tone }: { tone: string }) {
  const Icon = tone === "cyan" ? Network : tone === "coral" ? Database : Layers3;
  return <Icon size={20} strokeWidth={1.7} aria-hidden="true" />;
}

function ControlInput({ label, value, min = 0, max, suffix, onChange }: { label: string; value: number; min?: number; max: number; suffix: string; onChange: (value: number) => void }) {
  return <label><span>{label}<strong>{value}{suffix}</strong></span><input type="range" min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} /></label>;
}

function MetricRing({ label, value, tone }: { label: string; value: number; tone: string }) {
  const rounded = Math.round(value * 10) / 10;
  return <div className="metric"><div className={`metric-ring ${tone}`} style={{ '--value': `${Math.min(100, value) * 3.6}deg` } as React.CSSProperties}><span>{rounded}%</span></div><strong>{label}</strong></div>;
}
