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
      {filtered.length?filtered.map(c=>{
        const ai=c.analysis?.ai;
        const fr=lang==="fr";
        return <div key={c.sha}>
          <CommitRow commit={c} lang={lang}/>
          <div className="commit-detail"><span>{t.files}: {(c.files||[]).length ? c.files!.slice(0,5).join(" · ") : "—"}</span><a href={c.url} target="_blank" rel="noreferrer">{t.openGithub} <ExternalLink size={12}/></a></div>
          {ai&&<section className="ai-commit-analysis">
            <div className="ai-commit-head"><span className="ai-label">✦ GEMINI · {ai.model}</span><span className="ai-confidence">{fr?"Confiance":"Confidence"}: {ai.confidence}</span></div>
            <p className="ai-summary">{fr?ai.summaryFr:ai.summaryEn}</p>
            <div className="ai-analysis-grid">
              <div><b>{fr?"Impact technique":"Technical impact"}</b><p>{fr?ai.technicalImpactFr:ai.technicalImpactEn}</p></div>
              <div><b>{fr?"Pertinence matérielle":"Hardware relevance"}</b><p>{fr?ai.hardwareRelevanceFr:ai.hardwareRelevanceEn}</p></div>
            </div>
            {(fr?ai.testSuggestionsFr:ai.testSuggestionsEn).length>0&&<div className="ai-tests"><b>{fr?"Vérifications conseillées":"Suggested checks"}</b><ul>{(fr?ai.testSuggestionsFr:ai.testSuggestionsEn).map((item,i)=><li key={i}>{item}</li>)}</ul></div>}
            <div className="ai-disclaimer">{fr?"FPS : aucun gain démontré · benchmark nécessaire":"FPS: no gain demonstrated · benchmark required"}</div>
          </section>}
        </div>;
      }):<div className="empty-state">{t.empty}</div>}
    </section>
  </div>;
}
