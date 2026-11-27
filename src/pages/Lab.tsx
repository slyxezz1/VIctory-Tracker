import { useState } from "react";
import { Activity, Plus, Trash2 } from "lucide-react";
import type { Benchmark, Language } from "../types";
import { getT } from "../i18n/translations";
export default function Lab({lang,benchmarks,setBenchmarks}:{lang:Language;benchmarks:Benchmark[];setBenchmarks:(b:Benchmark[])=>void}) {
  const t=getT(lang); const [form,setForm]=useState({version:"",scene:"",averageFps:"",onePercentLow:"",frametime:"",gpu:"",resolution:"1080p",notes:""});
  const [show,setShow]=useState(false);
  function add(){ if(!form.version||!form.averageFps||!form.scene)return; const item:Benchmark={...form,id:crypto.randomUUID(),profile:"Local profile",averageFps:Number(form.averageFps),onePercentLow:Number(form.onePercentLow)||0,frametime:Number(form.frametime)||0,createdAt:new Date().toISOString()}; const next=[item,...benchmarks];setBenchmarks(next);localStorage.setItem("vt-benchmarks",JSON.stringify(next));setForm({version:"",scene:"",averageFps:"",onePercentLow:"",frametime:"",gpu:"",resolution:"1080p",notes:""});setShow(false);}
  const max=Math.max(1,...benchmarks.map(b=>b.averageFps));
  return <div className="page-stack">
    <div className="page-title"><div className="eyebrow">03 / REAL-WORLD MEASUREMENTS</div><h1>{t.lab}</h1><p>{t.labSub}</p></div>
    <div className="lab-toolbar"><div className="measurement-note"><Activity size={18}/><span>{lang==="fr"?"Mesures saisies localement — aucune donnée envoyée.":"Measurements are stored locally — nothing is uploaded."}</span></div><button className="primary-btn" onClick={()=>setShow(!show)}><Plus size={16}/>{t.addBenchmark}</button></div>
    {show&&<section className="panel"><div className="panel-heading"><h3>{t.addBenchmark}</h3></div><div className="form-grid">
      {(["version","scene","averageFps","onePercentLow","frametime","gpu","resolution","notes"] as const).map(key=><label className="field" key={key}><span>{({version:t.version,scene:t.scene,averageFps:t.avgFps,onePercentLow:t.lowFps,frametime:t.frametime,gpu:"GPU",resolution:t.resolution,notes:t.notes})[key]}</span><input value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})} type={["averageFps","onePercentLow","frametime"].includes(key)?"number":"text"}/></label>)}
    </div><div className="form-footer"><span className="muted-copy">{lang==="fr"?"Utilisez toujours la même scène et les mêmes réglages.":"Use the same scene and settings each time."}</span><button className="primary-btn" onClick={add}>{t.add}</button></div></section>}
    {benchmarks.length===0?<section className="panel empty-state"><Activity size={30}/><p>{t.noBenchmarks}</p></section>:<section className="panel"><div className="panel-heading"><div><div className="eyebrow">LOCAL DATASET</div><h3>{t.benchmarkCount}</h3></div><span className="local-pill">{benchmarks.length} RECORDS</span></div><div className="benchmark-bars">{benchmarks.map(b=><div className="benchmark-bar-row" key={b.id}><div className="benchmark-label"><b>{b.version}</b><span>{b.scene} · {b.resolution}</span></div><div className="bar-track"><i style={{width:`${Math.max(3,b.averageFps/max*100)}%`}}/></div><strong>{b.averageFps} FPS</strong><button className="icon-btn danger-icon" onClick={()=>{const next=benchmarks.filter(x=>x.id!==b.id);setBenchmarks(next);localStorage.setItem("vt-benchmarks",JSON.stringify(next));}} aria-label="Delete"><Trash2 size={15}/></button></div>)}</div></section>}
    <p className="disclaimer-line">{t.disclaimer}</p>
  </div>;
}
