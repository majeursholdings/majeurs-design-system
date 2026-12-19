import Link from "next/link";
import { notFound } from "next/navigation";
import { META, SYSTEM_IDS, getComponent, getSystem, type SystemId } from "@/lib/registry";

export function generateStaticParams() {
  return SYSTEM_IDS.flatMap((system) => (getSystem(system)?.components ?? []).map((c) => ({ system, component: c.name })));
}

export default async function ComponentPage({ params }: { params: Promise<{ system: string; component: string }> }) {
  const { system, component } = await params;
  const c = getComponent(system, component);
  if (!c) notFound();
  const m = META[system as SystemId];
  const flat = [c.name, ...c.registryDependencies].filter((v, i, a) => a.indexOf(v) === i);
  return (
    <div className="wrap">
      <p className="muted"><Link href={`/${system}`}>{m.title}</Link> / {c.group}</p>
      <h1>{c.name}</h1>
      <p className="lede">{c.description}</p>
      <h2>Install</h2>
      <pre>{`node packages/cli/bin/majeurs-ds.mjs add ${system} ${c.name}`}</pre>
      {c.registryDependencies.length > 0 && <p className="muted">Also installs: {c.registryDependencies.join(", ")}</p>}
      <h2>Usage</h2>
      <pre>{c.usage || `import { ${c.name} } from "@/design-system/${system}/components/${c.name}/${c.name}";`}</pre>
      {c.dependencies.length > 0 && <p className="muted">npm packages: <code>npm install {c.dependencies.join(" ")}</code></p>}
      <h2>Live demo</h2>
      <p className="muted">The real component, rendered with its own tokens.</p>
      <iframe className="frame" src={`/demo/${system}/${c.name}`} title={`${c.name} live demo`} />
      <details className="ref">
        <summary>Reference preview from the v0 artifact (hand-written, not the TSX below)</summary>
        <iframe className="frame" src={`/preview/${c.name}?system=${system}`} title={`${c.name} reference preview`} />
      </details>
      <h2>Source</h2>
      {c.files.map((f) => (
        <details key={f.path}><summary>{f.path}</summary><pre className="src">{f.content}</pre></details>
      ))}
      <p className="muted">Files: {flat.length} component(s) in the install set.</p>
    </div>
  );
}
