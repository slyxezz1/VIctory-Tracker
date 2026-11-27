import { BellRing, ShieldCheck } from "lucide-react";
import type { Language } from "../types";
import { getT } from "../i18n/translations";
export default function Notifications({lang}:{lang:Language}) {
 const t=getT(lang);
 return <div className="page-stack"><div className="page-title"><div className="eyebrow">06 / ALERT CENTER</div><h1>{t.notifications}</h1><p>{t.notificationsSub}</p></div>
 <section className="panel notification-settings"><div className="notification-big"><BellRing size={25}/></div><div><h3>{lang==="fr"?"Notifications navigateur":"Browser notifications"}</h3><p>{lang==="fr"?"Les notifications peuvent être activées depuis votre navigateur. Le site ne peut pas envoyer d'alertes lorsqu'il est fermé sans service supplémentaire.":"Browser notifications can be enabled. This static site cannot reliably deliver alerts while closed without an additional push service."}</p></div><button className="outline-btn" onClick={async()=>{if("Notification" in window){const result=await Notification.requestPermission();alert(`Notification permission: ${result}`)}else alert("Notifications are not supported in this browser.")}}>{lang==="fr"?"Autoriser":"Enable"}</button></section>
 <section className="panel"><div className="panel-heading"><h3>{lang==="fr"?"Types d'alertes":"Alert categories"}</h3><span className="local-pill">{t.localOnly}</span></div>{["Shader and translation changes","Memory and VRAM changes","DLSS / FSR / Frame Generation","Stability and crash fixes","Runtime compatibility"].map((x,i)=><div className="toggle-row" key={x}><span>{x}</span><span className="toggle-static">{lang==="fr"?"Règles actives":"Rules active"}</span></div>)}</section>
 <p className="disclaimer-line"><ShieldCheck size={14}/> {t.disclaimer}</p></div>;
}
