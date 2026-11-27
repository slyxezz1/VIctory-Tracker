import { GitBranch, ExternalLink } from "lucide-react";
import type { Language } from "../types";
import { getT } from "../i18n/translations";
export default function History({lang,versions}:{lang:Language;versions:{name:string;sha:string;url?:string}[]}) {
  const t=getT(lang);
  return <div className="page-stack"><div className="page-title"><div className="eyebrow">05 / RELEASE TIMELINE</div><h1>{t.history}</h1><p>{t.historySub}</p></div><section className="panel timeline">
    {versions.length?versions.map((v,i)=><div className="timeline-item" key={v.name}><div className="timeline-marker"><GitBranch size={15}/></div><div className="timeline-content"><div className="eyebrow">RELEASE {String(i+1).padStart(2,"0")}</div><h3>{v.name}</h3><code>{v.sha.slice(0,10)}</code></div>{v.url&&<a href={v.url} target="_blank" rel="noreferrer" className="subtle-btn">{t.openGithub}<ExternalLink size={13}/></a>}</div>):<div className="empty-state">{t.noData}</div>}
  </section></div>;
}
