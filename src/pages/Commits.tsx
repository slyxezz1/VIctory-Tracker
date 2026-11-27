import { useMemo, useState } from "react";
import { ExternalLink, Search, SlidersHorizontal } from "lucide-react";
import type { Commit, Language } from "../types";
import { getT } from "../i18n/translations";
import CommitRow from "../components/CommitRow";
export default function Commits({lang,commits}:{lang:Language;commits:Commit[]}) {
  const t=getT(lang); const [query,setQuery]=useState(""); const [category,setCategory]=useState("all");
  const categories=Array.from(new Set(commits.flatMap(c=>(c.analysis?.categories||[]).map(x=>x.key))));
  const filtered=useMemo(()=>commits.filter(c=>{
    const hay=`${c.message} ${c.sha} ${(c.files||[]).join(" ")}`.toLowerCase();
    const matches=hay.includes(query.toLowerCase());
    const cat=category==="all"||(c.analysis?.categories||[]).some(x=>x.key===category);
    return matches&&cat;
  }),[commits,query,category]);
  return <div className="page-stack">
    <div className="page-title"><div className="eyebrow">02 / SOURCE INTELLIGENCE</div><h1>{t.commits}</h1><p>{t.commitSub}</p></div>
    <section className="panel">
      <div className="filter-bar"><div className="search-box"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/></div><div className="select-box"><SlidersHorizontal size={15}/><select value={category} onChange={e=>setCategory(e.target.value)}><option value="all">{t.all}</option>{categories.map(c=><option key={c} value={c}>{c}</option>)}</select></div></div>
      <div className="results-caption">{filtered.length} {lang==="fr"?"commits affichés":"commits displayed"}</div>
      {filtered.length?filtered.map(c=><div key={c.sha}><CommitRow commit={c} lang={lang}/><div className="commit-detail"><span>{t.files}: {(c.files||[]).length ? c.files!.slice(0,5).join(" · ") : "—"}</span><a href={c.url} target="_blank" rel="noreferrer">{t.openGithub} <ExternalLink size={12}/></a></div></div>):<div className="empty-state">{t.empty}</div>}
    </section>
  </div>;
}
