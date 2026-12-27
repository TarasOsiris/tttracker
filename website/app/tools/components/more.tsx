import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

/** A link to the next page, below a text. In its own file, so that other sections do not load the parts of a tool page. */
export function More({ to, children }: { to: string; children: React.ReactNode }) {
  return <Link to={to} className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">{children} <ArrowRight className="size-4" /></Link>;
}
