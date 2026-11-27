import type { Benchmark, Language } from "../types";
import { getT } from "../i18n/translations";
export default function Benchmarks({lang,benchmarks}:{lang:Language;benchmarks:Benchmark[]}) {
 const t=getT(lang);
 return <div className="page-stack"><div className="page-title"><div className="eyebrow">08 / COMMUNITY DATASET</div><h1>{t.benchmarks}</h1><p>{lang==="fr"?"Comparaisons issues de mesures réelles, avec leur contexte matériel.":"Comparisons from real measurements, with their hardware context."}</p></div>
 <section className="panel"><div className="panel-heading"><h3>{t.benchmarkCount}</h3><span className="local-pill">{t.localOnly}</span></div>{benchmarks.length?benchmarks.map(b=><div className="benchmark-card" key={b.id}><div><b>{b.version}</b><span>{b.scene} · {b.gpu} · {b.resolution}</span></div><strong>{b.averageFps} FPS</strong><small>{b.frametime} ms</small></div>):<div className="empty-state">{t.noBenchmarks}</div>}</section>
 <p className="disclaimer-line">{t.disclaimer}</p></div>;
}
