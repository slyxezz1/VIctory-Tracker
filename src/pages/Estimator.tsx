import { useState } from "react";
import { AlertCircle, BrainCircuit, CheckCircle2, CircleHelp } from "lucide-react";
import type { Commit, HardwareProfile, Language } from "../types";
import { getT } from "../i18n/translations";
import { analyzeCommit } from "../engine/localAnalysis";
export default function Estimator({lang,commits,profile}:{lang:Language;commits:Commit[];profile:HardwareProfile}) {
  const t=getT(lang); const [run,setRun]=useState(false);
  return <div className="page-stack">
    <div className="page-title"><div className="eyebrow">04 / RULE-BASED EVALUATION</div><h1>{t.estimator}</h1><p>{t.estimatorSub}</p></div>
    <section className="estimator-hero panel"><div className="estimator-icon"><BrainCircuit size={27}/></div><div><div className="eyebrow">PROFILE MATCH</div><h2>{profile.gpu}</h2><p>{profile.cpu} · {profile.ram} · {profile.os}</p></div><button className="primary-btn" onClick={()=>setRun(true)}>{t.estimate}</button></section>
    {run&&<div className="analysis-list">{commits.slice(0,15).map(c=>{const a=analyzeCommit(c,profile);return <article className="panel analysis-card" key={c.sha}><div className="analysis-card-head"><div><span className="commit-sha">{c.shortSha}</span><h3>{c.message}</h3></div><span className="unknown-pill">{t.unknownImpact}</span></div><div className="category-pills">{a.categories.map(cat=><span key={cat.key}>{cat.label}</span>)}</div><p>{a.relevance}. {a.fpsNote}</p>{a.platformNote&&<p className="muted-copy">{a.platformNote}</p>}<div className="analysis-footer"><span><CircleHelp size={14}/>{t.confidence}: {a.confidence}</span><span><AlertCircle size={14}/>{t.notMeasured}</span></div></article>})}</div>}
    {!run&&<section className="panel empty-state"><CircleHelp size={28}/><p>{lang==="fr"?"Lancez l'analyse pour examiner les commits récents selon votre matériel.":"Run the evaluation to review recent commits against your hardware."}</p></section>}
  </div>;
}
