import { ArrowRight, Activity, Cpu, GitCommit, ShieldCheck, Sparkles, Zap } from "lucide-react";
import type { Commit, Language, HardwareProfile } from "../types";
import { getT } from "../i18n/translations";
import StatCard from "../components/StatCard";
import CommitRow from "../components/CommitRow";
import { sourceRepo } from "../data/defaults";
export default function Dashboard({ lang, commits, versions, profile, setPage, updated }: {
  lang: Language; commits: Commit[]; versions: {name:string}[]; profile: HardwareProfile;
  setPage: (p:string)=>void; updated: string | null;
}) {
  const t = getT(lang);
  const latest = commits[0];
  const version = versions[0]?.name || "Awaiting feed";
  return <div className="page-stack">
    <section className="hero-panel">
      <div className="hero-bg-orb orb-one"/><div className="hero-bg-orb orb-two"/>
      <div className="hero-content">
        <div className="eyebrow"><span className="eyebrow-line"/> {t.heroTag}</div>
        <h1>{t.welcome.split(".")[0]}.<br/><em>{t.welcome.split(".").slice(1).join(".").trim()}</em></h1>
        <p>{t.welcomeSub}</p>
        <div className="hero-actions"><button className="primary-btn" onClick={()=>setPage("commits")}>{lang === "fr" ? "Explorer les commits" : "Explore commits"} <ArrowRight size={16}/></button><a className="text-link" href={sourceRepo} target="_blank" rel="noreferrer">{lang === "fr" ? "Dépôt source" : "Source repository"} ↗</a></div>
      </div>
      <div className="hero-stamp"><span>VICTORY</span><b>TRACKER</b><small>LEONIDA / 01</small></div>
      <div className="hero-footer"><span><i className="pulse-dot"/> {t.online}</span><span>{t.profile}: {profile.name}</span><span>{updated ? `${t.updated}: ${new Date(updated).toLocaleString()}` : t.noData}</span></div>
    </section>
    <div className="section-heading"><div><div className="eyebrow">01 / OVERVIEW</div><h2>{t.overview}</h2></div><span className="section-caption">HARDWARE-AWARE MONITORING</span></div>
    <div className="stats-grid">
      <StatCard label={t.latestVersion} value={version.replace("v","")} note="Upstream release tag" icon={<GitCommit size={18}/>} tone="pink"/>
      <StatCard label={t.trackedCommits} value={String(commits.length)} note="Latest upstream feed" icon={<Activity size={18}/>} tone="violet"/>
      <StatCard label={t.profiles} value="01" note={profile.gpu} icon={<Cpu size={18}/>} tone="orange"/>
      <StatCard label={t.benchmarkCount} value="—" note={lang==="fr"?"Aucune mesure importée":"No measurements added"} icon={<Zap size={18}/>} tone="blue"/>
    </div>
    <div className="content-grid">
      <section className="panel recent-panel">
        <div className="panel-heading"><div><div className="eyebrow">02 / DEVELOPMENT FEED</div><h3>{t.recent}</h3></div><button className="subtle-btn" onClick={()=>setPage("commits")}>{t.viewAll} <ArrowRight size={14}/></button></div>
        {commits.length ? commits.slice(0,5).map(c=><CommitRow key={c.sha} commit={c} lang={lang}/>) : <div className="empty-state"><GitCommit size={24}/><p>{t.noData}</p></div>}
      </section>
      <section className="panel profile-panel">
        <div className="panel-heading"><div><div className="eyebrow">03 / HARDWARE PROFILE</div><h3>{profile.name}</h3></div><div className="profile-chip"><Cpu size={14}/></div></div>
        <div className="hardware-highlight"><span>GPU</span><strong>{profile.gpu}</strong><small>{profile.vram} VRAM</small></div>
        <div className="spec-list"><div><span>CPU</span><b>{profile.cpu}</b></div><div><span>RAM</span><b>{profile.ram}</b></div><div><span>DISPLAY</span><b>{profile.resolution}</b></div><div><span>UPSCALE</span><b>{profile.upscaling}</b></div></div>
        <button className="outline-btn full-btn" onClick={()=>setPage("hardware")}>{lang==="fr"?"Modifier le matériel":"Edit hardware"} <ArrowRight size={15}/></button>
      </section>
    </div>
    <section className="notice-strip"><div className="notice-icon"><ShieldCheck size={19}/></div><div><strong>{lang==="fr"?"Des données honnêtes, pas des FPS inventés":"Evidence first. No invented FPS."}</strong><p>{t.disclaimer}</p></div><span className="notice-mark">VT / INTEL</span></section>
  </div>;
}
