import { Demo } from "@/demos/majeurs";
import { getSystem } from "@/lib/registry";

export const metadata = { robots: "noindex" };
export function generateStaticParams() { return (getSystem("majeurs")?.components ?? []).map((c) => ({ name: c.name })); }

export default async function Page({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  return <Demo name={name} />;
}
