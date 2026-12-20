import { notFound } from "next/navigation";
import { META, SYSTEM_IDS, readDoc, type SystemId } from "@/lib/registry";
import { renderBrandDoc } from "@/lib/brand";

export function generateStaticParams() { return SYSTEM_IDS.map((system) => ({ system })); }

export async function generateMetadata({ params }: { params: Promise<{ system: string }> }) {
  const { system } = await params;
  const m = META[system as SystemId];
  return { title: m ? `${m.title} brand guide` : "Brand guide" };
}

// One system's brand guide. Only that system's document is read, so nothing of the other two can appear.
export default async function BrandPage({ params }: { params: Promise<{ system: string }> }) {
  const { system } = await params;
  if (!SYSTEM_IDS.includes(system as SystemId)) notFound();
  const m = META[system as SystemId];
  const md = readDoc(`brand/${system}.md`).replace(/^# .*\n/, "");
  return (
    <div className="wrap">
      <p className="muted">{m.surface}</p>
      <h1>{m.title} brand guide</h1>
      <div className="doc" dangerouslySetInnerHTML={{ __html: renderBrandDoc(md, system) }} />
    </div>
  );
}
