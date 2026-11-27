import { Download, Languages, ShieldCheck, Trash2 } from "lucide-react";
import type { Benchmark, HardwareProfile, Language } from "../types";
import { getT } from "../i18n/translations";
export default function Settings({lang,setLang,profile,benchmarks}:{lang:Language;setLang:(l:Language)=>void;profile:HardwareProfile;benchmarks:Benchmark[]}) {
 const t=getT(lang);
 function exportData(){const payload={profile,benchmarks,exportedAt:new Date().toISOString()};const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="victory-tracker-data.json";a.click();URL.revokeObjectURL(url);}
 function clear(){if(confirm(t.deleteConfirm)){["vt-profile","vt-benchmarks","vt-lang"].forEach(k=>localStorage.removeItem(k));location.reload();}}
 return <div className="page-stack"><div className="page-title"><div className="eyebrow">07 / CONTROL ROOM</div><h1>{t.settings}</h1><p>{t.settingsSub}</p></div>
 <section className="panel settings-section"><div className="settings-icon"><Languages size={20}/></div><div className="settings-copy"><h3>{t.language}</h3><p>{lang==="fr"?"Choisissez la langue de l'interface.":"Choose the interface language."}</p></div><select className="settings-select" value={lang} onChange={e=>{setLang(e.target.value as Language);localStorage.setItem("vt-lang",e.target.value)}}><option value="en">English</option><option value="fr">Français</option></select></section>
 <section className="panel settings-section"><div className="settings-icon"><Download size={20}/></div><div className="settings-copy"><h3>{t.export}</h3><p>{lang==="fr"?"Téléchargez votre profil et vos benchmarks locaux.":"Download your local profile and benchmark data."}</p></div><button className="outline-btn" onClick={exportData}>{t.export}</button></section>
 <section className="panel settings-section"><div className="settings-icon"><ShieldCheck size={20}/></div><div className="settings-copy"><h3>{lang==="fr"?"Confidentialité":"Privacy"}</h3><p>{lang==="fr"?"Le profil matériel et les benchmarks restent dans ce navigateur. Aucune télémétrie n'est envoyée.":"Hardware profile and benchmarks stay in this browser. No telemetry is sent."}</p></div><span className="local-pill">{t.localOnly}</span></section>
 <section className="panel settings-section danger-zone"><div className="settings-icon"><Trash2 size={20}/></div><div className="settings-copy"><h3>{lang==="fr"?"Effacer les données":"Clear local data"}</h3><p>{lang==="fr"?"Supprimez les profils et mesures de ce navigateur.":"Remove profiles and measurements from this browser."}</p></div><button className="danger-btn" onClick={clear}>{t.clear}</button></section>
 </div>;
}
