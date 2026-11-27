import { Bell, Globe2, Menu, Search } from "lucide-react";
import type { Language } from "../types";
import { getT } from "../i18n/translations";
export default function Topbar({ lang, setLang, openMenu, title }: {
  lang: Language; setLang: (l: Language) => void; openMenu: () => void; title: string;
}) {
  const t = getT(lang);
  return <header className="topbar">
    <button className="icon-btn menu-toggle" onClick={openMenu} aria-label="Menu"><Menu size={20}/></button>
    <div className="crumb"><span>VICTORY TRACKER</span><b>/</b>{title}</div>
    <div className="top-actions">
      <div className="live-indicator"><i/> LIVE DATA FEED</div>
      <button className="language-toggle" onClick={() => setLang(lang === "en" ? "fr" : "en")} title={t.language}><Globe2 size={15}/>{lang.toUpperCase()}</button>
      <div className="avatar">VT</div>
    </div>
  </header>;
}
