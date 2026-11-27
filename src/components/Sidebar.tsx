import { Activity, Bell, ChartNoAxesCombined, Cpu, Database, Gauge, GitCommit, GitBranch, Info, LayoutDashboard, Settings, X } from "lucide-react";
import type { Language } from "../types";
import { getT } from "../i18n/translations";

const items = [
  { id: "dashboard", group: "overview", icon: LayoutDashboard },
  { id: "hardware", group: "performance", icon: Cpu },
  { id: "lab", group: "performance", icon: ChartNoAxesCombined },
  { id: "estimator", group: "performance", icon: Gauge },
  { id: "commits", group: "development", icon: GitCommit },
  { id: "history", group: "development", icon: GitBranch },
  { id: "benchmarks", group: "development", icon: Database },
  { id: "notifications", group: "system", icon: Bell },
  { id: "settings", group: "system", icon: Settings },
] as const;

export default function Sidebar({ page, setPage, lang, open, close }: {
  page: string; setPage: (p: string) => void; lang: Language; open: boolean; close: () => void;
}) {
  const t = getT(lang);
  const groups = ["overview", "performance", "development", "system"] as const;
  return <>
    {open && <button className="mobile-scrim" onClick={close} aria-label="Close menu" />}
    <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
      <div className="brand">
        <div className="brand-mark"><Activity size={21}/></div>
        <div><strong>VICTORY<span>TRACKER</span></strong><small>LEONIDA EDITION</small></div>
        <button className="icon-btn sidebar-close" onClick={close} aria-label="Close"><X size={18}/></button>
      </div>
      <div className="side-status"><span className="pulse-dot"/> {t.online}</div>
      <nav>
        {groups.map(group => <div className="nav-group" key={group}>
          <div className="nav-label">{t[group]}</div>
          {items.filter(item => item.group === group).map(item => {
            const Icon = item.icon;
            return <button key={item.id} className={`nav-item ${page === item.id ? "active" : ""}`} onClick={() => { setPage(item.id); close(); }}>
              <Icon size={17}/><span>{t[item.id as keyof typeof t]}</span>{page === item.id && <i/>}
            </button>;
          })}
        </div>)}
      </nav>
      <div className="sidebar-bottom">
        <div className="sidebar-mini"><span className="mini-orb"/> <div><b>UPSTREAM MONITOR</b><small>trustno1-coder / VIctory-NVIDIA</small></div></div>
        <small className="copyright">VICTORY TRACKER · 2026</small>
      </div>
    </aside>
  </>;
}
