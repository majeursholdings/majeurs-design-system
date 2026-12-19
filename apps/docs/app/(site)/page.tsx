import Link from "next/link";
import { META, SYSTEM_IDS, getSystem } from "@/lib/registry";

export default function Home() {
  return (
    <div className="wrap">
      <h1>We build for scale.</h1>
      <p className="lede">Three design systems, one repo. Install only the components you need: each system is self-contained and ships its own tokens, fonts and favicons.</p>
      <div className="cards">
        {SYSTEM_IDS.map((id) => {
          const m = META[id]; const s = getSystem(id);
          return (
            <Link key={id} href={`/${id}`} className="card">
              <div className="sw">{m.swatches.map((c) => <i key={c} style={{ background: c }} />)}</div>
              <h2>{m.title}</h2>
              <p className="muted">{m.surface}</p>
              <p>{m.tagline}</p>
              <p className="muted">{s ? `${s.components.length} components` : "run npm run registry"}</p>
            </Link>
          );
        })}
      </div>
      <h2>Start in a Next.js app</h2>
      <pre>{`# 1. from the design-system repo, start the docs + registry
npm run dev

# 2. in your Next.js app
node <path-to>/majeurs-design-system/packages/cli/bin/majeurs-ds.mjs init mande
node <path-to>/majeurs-design-system/packages/cli/bin/majeurs-ds.mjs add mande Button Input Dialog

# 3. import the tokens once and set the theme
import "@/design-system/mande/tokens/mande.css";   // <html data-theme="mande">`}</pre>
    </div>
  );
}
