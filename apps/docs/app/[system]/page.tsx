import Link from "next/link";
import { notFound } from "next/navigation";
import { META, SYSTEM_IDS, getSystem, readDoc, renderDoc, type SystemId } from "@/lib/registry";

export function generateStaticParams() { return SYSTEM_IDS.map((system) => ({ system })); }

export default async function SystemPage({ params }: { params: Promise<{ system: string }> }) {
  const { system } = await params;
  if (!SYSTEM_IDS.includes(system as SystemId)) notFound();
  const m = META[system as SystemId]; const idx = getSystem(system);
  const groups: Record<string, NonNullable<typeof idx>["components"]> = {};
  idx?.components.forEach((c) => (groups[c.group] ??= []).push(c));
  return (
    <div className="wrap">
      <p className="muted">{m.surface}</p>
      <h1>{m.title}</h1>
      <p className="lede">{m.tagline}</p>
      <pre>{`node packages/cli/bin/majeurs-ds.mjs init ${system}\nnode packages/cli/bin/majeurs-ds.mjs add ${system} <Component> [...]`}</pre>
      <h2>Components</h2>
      {!idx && <p className="muted">Registry not built. Run npm run registry.</p>}
      {Object.entries(groups).map(([g, cs]) => (
        <section key={g}>
          <h3>{g} <span className="muted">({cs.length})</span></h3>
          <div className="grid">
            {cs.map((c) => (
              <Link key={c.name} href={`/${system}/${c.name}`} className="item">
                <b>{c.name}</b><span>{c.description}</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
      <h2 id="document">System document</h2>
      <div className="doc" dangerouslySetInnerHTML={{ __html: renderDoc(readDoc(`${system}.md`)) }} />
    </div>
  );
}
