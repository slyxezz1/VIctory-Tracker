import { Cpu, HardDrive, Monitor, Save, ShieldCheck } from "lucide-react";
import type { HardwareProfile, Language } from "../types";
import { getT } from "../i18n/translations";
export default function Hardware({ lang, profile, setProfile }: { lang:Language; profile:HardwareProfile; setProfile:(p:HardwareProfile)=>void }) {
  const t=getT(lang);
  const fields: {key:keyof HardwareProfile; label:string; placeholder:string}[] = [
    {key:"name",label:t.profileName,placeholder:"My gaming PC"},
    {key:"cpu",label:t.cpu,placeholder:"AMD Ryzen 7 5700X"},
    {key:"gpu",label:t.gpu,placeholder:"NVIDIA GeForce RTX 5050"},
    {key:"vram",label:t.vram,placeholder:"8 GB"},
    {key:"ram",label:t.ram,placeholder:"16 GB DDR4"},
    {key:"os",label:t.os,placeholder:"Windows 11 Pro"},
    {key:"resolution",label:t.resolution,placeholder:"1080p → 1440p"},
    {key:"upscaling",label:t.upscaling,placeholder:"DLSS Performance"},
    {key:"frameGeneration",label:t.frameGen,placeholder:"Off"},
  ];
  return <div className="page-stack">
    <div className="page-title"><div className="eyebrow">01 / HARDWARE IDENTITY</div><h1>{t.hardwareTitle}</h1><p>{t.hardwareSub}</p></div>
    <div className="hardware-layout">
      <section className="panel form-panel">
        <div className="panel-heading"><div><div className="eyebrow">CONFIGURATION</div><h3>{profile.name}</h3></div><span className="local-pill"><ShieldCheck size={13}/> {t.localOnly}</span></div>
        <div className="form-grid">
          {fields.map(f=><label className="field" key={f.key}><span>{f.label}</span><input value={profile[f.key]} placeholder={f.placeholder} onChange={e=>setProfile({...profile,[f.key]:e.target.value})}/></label>)}
        </div>
        <div className="form-footer"><span><ShieldCheck size={15}/>{t.saved}</span><button className="primary-btn" onClick={()=>localStorage.setItem("vt-profile",JSON.stringify(profile))}><Save size={16}/>{t.save}</button></div>
      </section>
      <aside className="panel hardware-side">
        <div className="eyebrow">PROFILE SUMMARY</div><div className="gpu-visual"><div className="gpu-orbit"><Cpu size={42}/></div><span>GPU / NVIDIA</span><strong>{profile.gpu}</strong><small>{profile.vram} dedicated memory</small></div>
        <div className="spec-tile"><HardDrive size={17}/><div><span>MEMORY</span><b>{profile.ram}</b></div></div>
        <div className="spec-tile"><Monitor size={17}/><div><span>DISPLAY MODE</span><b>{profile.resolution}</b></div></div>
        <p className="muted-copy">{lang==="fr"?"Ces informations servent uniquement à personnaliser les règles d'analyse dans ce navigateur.":"These details only personalize analysis rules in this browser."}</p>
      </aside>
    </div>
  </div>;
}
