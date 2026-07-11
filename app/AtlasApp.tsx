import { Badge } from "../components/ui/Badge";
import { Hero } from "../components/sections/Hero";
import { AtlasWebtree } from "../components/sections/AtlasWebtree";
import { ProductPillars } from "../components/sections/ProductPillars";
import { SystemArchitecture } from "../components/sections/SystemArchitecture";
import { DatabaseEvolution } from "../components/sections/DatabaseEvolution";
import { StreamingPipeline } from "../components/sections/StreamingPipeline";
import { BusinessOS } from "../components/sections/BusinessOS";
import { StatesNavigator } from "../components/sections/StatesNavigator";
import { GovernanceLab } from "../components/sections/GovernanceLab";
import { FounderSkillTree } from "../components/sections/FounderSkillTree";
import { CompanyRoadmap } from "../components/sections/CompanyRoadmap";
import { SourceRegistry } from "../components/sections/SourceRegistry";
import { SiteFooter } from "../components/sections/SiteFooter";
import { navItems } from "./data";

export function AtlasApp() {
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

        <Hero />
        <AtlasWebtree />
        <ProductPillars />
        <SystemArchitecture />
        <DatabaseEvolution />
        <StreamingPipeline />
        <BusinessOS />
        <StatesNavigator />
        <GovernanceLab />
        <FounderSkillTree />
        <CompanyRoadmap />
        <SourceRegistry />
        <SiteFooter />
      </main>
    </div>
  );
}
