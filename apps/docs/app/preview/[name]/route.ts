import previews from "@/lib/previews.generated.json";

// Wraps a legacy preview.html with the same shell the artifact used (tokens, bundle css, React, bundle.js).
export async function GET(req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  if (!/^[A-Za-z0-9]+$/.test(name)) return new Response("Bad name", { status: 400 });
  const raw = (previews as Record<string, string>)[name];
  if (!raw) return new Response("Not found", { status: 404 });
  const body = raw.replace(/^<!--.*?-->\s*/, "");
  // ?system=<id> restricts the reference preview to that system: other systems' themed blocks and theme tabs are removed.
  const system = new URL(req.url).searchParams.get("system");
  const ALLOWED: Record<string, { themes: string[]; tabs: string[] }> = {
    majeurs: { themes: ["majeurs"], tabs: ["Majeurs site"] },
    mande: { themes: ["mande"], tabs: ["Mande platform"] },
    internal: { themes: ["internal", "internal-dark"], tabs: ["Internal tool", "Internal dark"] },
  };
  const rule = system && ALLOWED[system];
  const restrict = rule
    ? `<style>#root .g{grid-template-columns:repeat(auto-fit,minmax(300px,1fr))!important}</style><script>(function(){var A=${JSON.stringify(rule)};
function run(){var r=document.getElementById("root");if(!r)return;
var tabs=r.querySelector(".tabs");
if(tabs){var bs=[].slice.call(tabs.querySelectorAll("button"));var keep=bs.filter(function(b){return A.tabs.indexOf(b.textContent.trim())>=0});
bs.forEach(function(b){if(keep.indexOf(b)<0)b.style.display="none"});
if(keep.length&&!keep.some(function(b){return b.classList.contains("on")}))keep[0].click();
if(keep.length<2)tabs.style.display="none"}
else r.querySelectorAll("[data-theme]").forEach(function(e){if(A.themes.indexOf(e.getAttribute("data-theme"))<0&&!e.querySelector("[data-theme='"+A.themes.join("'],[data-theme='")+"']"))e.style.display="none"})}
new MutationObserver(run).observe(document,{childList:true,subtree:true});window.addEventListener("load",run)})();</script>`
    : "";
  const shell = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="/ds/legacy-tokens.css"><link rel="stylesheet" href="/legacy/bundle.css">
<script src="https://cdn.jsdelivr.net/npm/react@18/umd/react.production.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/react-dom@18/umd/react-dom.production.min.js"></script>
<script src="/legacy/bundle.js"></script>
${body}${restrict}`;
  return new Response(shell, { headers: { "content-type": "text/html; charset=utf-8" } });
}
