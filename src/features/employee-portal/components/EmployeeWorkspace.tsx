"use client";
import { useState } from "react";
import { SectionCard } from "@/components/ui/WorkspaceTable";

type View = { label: string; columns: string[]; action?: string };
export function EmployeeWorkspace({ title, views, metrics = [] }: { title: string; views: View[]; metrics?: string[] }) {
  const [selected, setSelected] = useState(0);
  const view = views[selected];
  return <section className="space-y-4">
    <header className="flex flex-wrap items-center justify-between gap-3"><div><h1 className="text-xl font-semibold">{title}</h1><p className="text-sm text-muted-foreground">Business data is not connected yet.</p></div>{view.action && <button disabled className="rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground opacity-50" title="Available when the business module is connected">{view.action}</button>}</header>
    {metrics.length > 0 && <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{metrics.map(label => <div key={label} className="wt-surface p-3"><p className="text-xs text-muted-foreground">{label}</p><p className="mt-1 text-xl font-semibold">—</p></div>)}</div>}
    {views.length > 1 && <div className="flex flex-wrap gap-1 border-b border-border">{views.map((v,i) => <button key={v.label} type="button" aria-pressed={selected === i} onClick={() => setSelected(i)} className={`px-3 py-2 text-sm ${selected === i ? "border-b-2 border-primary text-primary" : "text-muted-foreground"}`}>{v.label}</button>)}</div>}
    <SectionCard title={view.label}><div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="border-b border-border">{view.columns.map(c => <th key={c} scope="col" className="whitespace-nowrap px-3 py-2 text-left text-xs font-medium text-muted-foreground">{c}</th>)}</tr></thead><tbody><tr><td colSpan={view.columns.length} className="px-4 py-10 text-center text-sm text-muted-foreground">Records will be available when this module is connected.</td></tr></tbody></table></div></SectionCard>
  </section>;
}
