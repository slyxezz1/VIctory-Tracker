import { ArrowUpRight, GitCommit } from "lucide-react";
import type { Commit } from "../types";
import type { Language } from "../types";
import { getT } from "../i18n/translations";
export default function CommitRow({ commit, lang }: { commit: Commit; lang: Language }) {
  const t = getT(lang);
  const categories = commit.analysis?.categories || [];
  const category = categories[0]?.label || t.unknownImpact;
  return <a className="commit-row" href={commit.url} target="_blank" rel="noreferrer">
    <div className="commit-icon"><GitCommit size={17}/></div>
    <div className="commit-main"><strong>{commit.message}</strong><div className="commit-meta"><code>{commit.shortSha}</code><span>{commit.author}</span><span>{new Date(commit.date).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-US")}</span></div></div>
    <div className="commit-tag">{category}</div>
    <ArrowUpRight size={16} className="commit-arrow"/>
  </a>;
}
