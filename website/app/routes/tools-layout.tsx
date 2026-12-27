import { Link, Outlet, useLocation } from "react-router";
import { CtaSection } from "~/components/site/cta-section";
import type { PageHandle } from "~/i18n/config";
import { useSelectedInView } from "~/lib/use-selected-in-view";
import { cn } from "~/lib/utils";
import { tools } from "~/tools/tools";

export const handle: PageHandle = { locales: ["en"] };

const tabs = [{ path: "/tools", name: "All tools", emoji: "🧰" }, ...tools];

export default function ToolsLayout() {
  const path = useLocation().pathname.replace(/\/$/, "");
  const tabRow = useSelectedInView<HTMLElement>(path);
  return (
    <div lang="en">
      <div className="relative">
        <div className="dot-grid no-print pointer-events-none absolute inset-x-0 top-0 h-80" />
        <div className="relative mx-auto max-w-6xl px-4 pt-24 pb-16 sm:px-6 sm:pt-28 print:max-w-none print:p-0">
          <nav ref={tabRow} aria-label="Free tools" className="no-print no-scrollbar -mx-4 mb-8 flex gap-1.5 overflow-x-auto px-4 sm:mx-0 sm:px-0 lg:flex-wrap">
            {tabs.map((tab) => (
              <Link
                key={tab.path}
                to={tab.path}
                aria-current={path === tab.path ? "page" : undefined}
                className={cn(
                  "flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                  path === tab.path ? "border-primary bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
                )}
              >
                <span aria-hidden="true">{tab.emoji}</span> {tab.name}
              </Link>
            ))}
          </nav>
          <Outlet />
        </div>
      </div>
      <div className="no-print">
        <CtaSection title="Keep your training in one place" subtitle="Log practice and matches in seconds, and see your progress in charts. Free, no account needed." />
      </div>
    </div>
  );
}
