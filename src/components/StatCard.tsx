import type { ReactNode } from "react";
export default function StatCard({ label, value, note, icon, tone = "pink" }: {
  label: string; value: string; note: string; icon: ReactNode; tone?: string;
}) {
  return <div className={`stat-card tone-${tone}`}>
    <div className="stat-top"><span>{label}</span><div className="stat-icon">{icon}</div></div>
    <div className="stat-value">{value}</div><div className="stat-note">{note}</div>
  </div>;
}
