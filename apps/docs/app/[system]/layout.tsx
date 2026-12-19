import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import { META, SYSTEM_IDS, getSystem, type SystemId } from "@/lib/registry";

export default async function SystemLayout({ children, params }: { children: ReactNode; params: Promise<{ system: string }> }) {
  const { system } = await params;
  if (!SYSTEM_IDS.includes(system as SystemId)) notFound();
  const m = META[system as SystemId];
  const idx = getSystem(system);
  const groups: Record<string, { name: string }[]> = {};
  idx?.components.forEach((c) => (groups[c.group] ??= []).push({ name: c.name }));
  return (
    <div className="shell">
      <Sidebar system={system} title={m.title} surface={m.surface} theme={m.theme} groups={Object.entries(groups).map(([group, items]) => ({ group, items }))} />
      <main className="shell-main">{children}</main>
    </div>
  );
}
