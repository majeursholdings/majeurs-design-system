"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Group = { group: string; items: { name: string }[] };

// Sidebar for one system. It only ever receives that system's data, so nothing of the other two can appear.
export default function Sidebar({ system, title, surface, theme, groups }: { system: string; title: string; surface: string; theme: string; groups: Group[] }) {
  const path = usePathname();
  const link = (href: string, label: string, hash?: string) => {
    const active = path === href && !hash;
    return <Link key={href + (hash ?? "")} href={hash ? `${href}${hash}` : href} aria-current={active ? "page" : undefined} className={active ? "on" : undefined}>{label}</Link>;
  };
  const count = groups.reduce((n, g) => n + g.items.length, 0);
  return (
    <aside className="side" data-sys={theme}>
      <Link href="/" className="side-back">← All systems</Link>
      <div className="side-head">
        <p className="muted">{surface}</p>
        <Link href={`/${system}`} className="side-title">{title}</Link>
      </div>
      <details className="side-body" open>
        <summary>Menu · {count} components</summary>
        <nav aria-label={`${title} navigation`}>
          <div className="side-group">
            {link(`/${system}`, "Overview")}
            {link(`/${system}`, "System document", "#document")}
            {link(`/${system}/brand`, "Brand guide")}
          </div>
          {groups.map((g) => (
            <div key={g.group} className="side-group">
              <h3>{g.group}</h3>
              {g.items.map((c) => link(`/${system}/${c.name}`, c.name))}
            </div>
          ))}
        </nav>
      </details>
    </aside>
  );
}
