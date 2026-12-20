import Link from "next/link";
import { META, SYSTEM_IDS, readDoc, renderPlainDoc } from "@/lib/registry";

export const metadata = { title: "Brand guide" };

// The overview across all three systems, with a link to each full guide.
export default function Brand() {
  return (
    <div className="wrap">
      <div className="cards">
        {SYSTEM_IDS.map((id) => (
          <Link key={id} href={`/${id}/brand`} className="card">
            <div className="sw">{META[id].swatches.map((c) => <i key={c} style={{ background: c }} />)}</div>
            <h2>{META[id].title}</h2>
            <p className="muted">{META[id].surface}</p>
            <p>Full brand guide with dos and don&apos;ts →</p>
          </Link>
        ))}
      </div>
      <div className="doc" dangerouslySetInnerHTML={{ __html: renderPlainDoc(readDoc("BRAND_GUIDE.md")) }} />
    </div>
  );
}
