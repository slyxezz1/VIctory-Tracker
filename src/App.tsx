import { useEffect, useMemo, useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./pages/Dashboard";
import Hardware from "./pages/Hardware";
import Commits from "./pages/Commits";
import Lab from "./pages/Lab";
import Estimator from "./pages/Estimator";
import History from "./pages/History";
import Notifications from "./pages/Notifications";
import Settings from "./pages/Settings";
import Benchmarks from "./pages/Benchmarks";
import { defaultProfile } from "./data/defaults";
import { getT } from "./i18n/translations";
import type { Benchmark, Commit, HardwareProfile, Language } from "./types";
import { Activity, RefreshCw } from "lucide-react";

const pages = ["dashboard","hardware","commits","lab","estimator","history","benchmarks","notifications","settings"];
const pageTitles: Record<string,string> = {dashboard:"dashboard",hardware:"hardware",commits:"commits",lab:"lab",estimator:"estimator",history:"history",benchmarks:"benchmarks",notifications:"notifications",settings:"settings"};
function useJson<T>(path:string, fallback:T) {
 const [data,setData]=useState<T>(fallback);
 useEffect(()=>{
  let active = true;
  const load = () => fetch(`${import.meta.env.BASE_URL}${path}?t=${Date.now()}`, { cache: "no-store" })
    .then(r=>r.ok?r.json():fallback).then(value=>{ if(active) setData(value); }).catch(()=>{});
  load();
  const timer = window.setInterval(load, 300000);
  return ()=>{ active = false; window.clearInterval(timer); };
 },[path]);
 return data;
}
export default function App() {
 const [lang,setLangState]=useState<Language>(()=>(localStorage.getItem("vt-lang") as Language)||"en");
 const setLang=(l:Language)=>{setLangState(l);localStorage.setItem("vt-lang",l)};
 const [page,setPage]=useState("dashboard");
 const [menuOpen,setMenuOpen]=useState(false);
 const [profile,setProfile]=useState<HardwareProfile>(()=>({...defaultProfile,...JSON.parse(localStorage.getItem("vt-profile")||"{}")}));
 const [benchmarks,setBenchmarks]=useState<Benchmark[]>(()=>JSON.parse(localStorage.getItem("vt-benchmarks")||"[]"));
 const feed=useJson<{updatedAt:string|null;commits:Commit[]}>("data/commits.json",{updatedAt:null,commits:[]});
 const versionsData=useJson<{updatedAt:string|null;versions:{name:string;sha:string;url:string}[]}>("data/versions.json",{updatedAt:null,versions:[]});
 const commits=feed.commits||[];
 const versions=versionsData.versions||[];
 const t=getT(lang);
 useEffect(()=>{localStorage.setItem("vt-profile",JSON.stringify(profile));},[profile]);
 useEffect(()=>{localStorage.setItem("vt-benchmarks",JSON.stringify(benchmarks));},[benchmarks]);
 useEffect(()=>{document.documentElement.lang=lang;},[lang]);
 useEffect(()=>{
  if (!commits.length) return;
  const newest = commits[0].sha;
  const previous = localStorage.getItem("vt-last-seen-commit");
  if (!previous) { localStorage.setItem("vt-last-seen-commit", newest); return; }
  if (previous !== newest) {
   if ("Notification" in window && Notification.permission === "granted") {
    new Notification("VIctory Tracker — new commit", { body: commits[0].message, icon: `${import.meta.env.BASE_URL}favicon.svg` });
   }
   localStorage.setItem("vt-last-seen-commit", newest);
  }
 },[commits]);
 const title=t[pageTitles[page] as keyof typeof t]||t.dashboard;
 const content=useMemo(()=>{
  switch(page){
   case "hardware":return <Hardware lang={lang} profile={profile} setProfile={setProfile}/>;
   case "commits":return <Commits lang={lang} commits={commits}/>;
   case "lab":return <Lab lang={lang} benchmarks={benchmarks} setBenchmarks={setBenchmarks}/>;
   case "estimator":return <Estimator lang={lang} commits={commits} profile={profile}/>;
   case "history":return <History lang={lang} versions={versions}/>;
   case "benchmarks":return <Benchmarks lang={lang} benchmarks={benchmarks}/>;
   case "notifications":return <Notifications lang={lang}/>;
   case "settings":return <Settings lang={lang} setLang={setLang} profile={profile} benchmarks={benchmarks}/>;
   default:return <Dashboard lang={lang} commits={commits} versions={versions} profile={profile} setPage={setPage} updated={feed.updatedAt}/>;
  }
 },[page,lang,profile,commits,versions,benchmarks,feed.updatedAt]);
 return <div className="app-shell"><Sidebar page={page} setPage={setPage} lang={lang} open={menuOpen} close={()=>setMenuOpen(false)}/><main className="main-area"><Topbar lang={lang} setLang={setLang} openMenu={()=>setMenuOpen(true)} title={title}/><div className="page-container">{content}<footer className="app-footer"><span>VICTORY TRACKER <i>×</i> LEONIDA EDITION</span><span>RULE-BASED INTELLIGENCE · NO FABRICATED BENCHMARKS</span></footer></div></main></div>;
}
