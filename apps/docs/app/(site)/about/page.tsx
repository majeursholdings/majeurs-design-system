import { marked } from "marked";
import { readDoc } from "@/lib/registry";

export default function About() {
  return <div className="wrap doc" dangerouslySetInnerHTML={{ __html: marked.parse(readDoc("DESIGN_SYSTEM.md")) as string }} />;
}
