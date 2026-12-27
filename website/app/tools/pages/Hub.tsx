import { JsonLd } from "~/components/site/faq";
import { APP_NAME, SITE_URL } from "~/content/site";
import { PageHeader } from "~/equipment/components/Parts";
import { OG_IMAGE, seo } from "~/lib/seo";
import { breadcrumbList } from "~/serves/utils/seo";
import { Explain, ToolCard } from "../components/tool-page";
import { tools } from "../tools";

export const meta = () =>
  seo({
    title: `Free Table Tennis Tools Online | ${APP_NAME}`, path: "/tools", locale: "en", localized: false,
    description: "Free table tennis tools in your browser: tournament generator, scoreboard, spin simulator, rating calculator, score sheets, room size and more. No sign-up.",
    image: { src: "/og/tools/tools.jpg", ...OG_IMAGE, alt: "Free table tennis tools" },
  });

export default function ToolsHub() {
  return (
    <>
      <JsonLd data={breadcrumbList("en", "Home", [{ name: "Free tools", path: "/tools" }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: tools.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: `${SITE_URL}${t.path}` })) }} />
      <PageHeader eyebrow="Free tools" title="Table tennis tools for players and clubs">For the match, the club night and your equipment. All tools are free and work in the browser, without an account.</PageHeader>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{tools.map((t) => <li key={t.key}><ToolCard tool={t} /></li>)}</ul>
      <div className="mt-14 grid gap-10 lg:grid-cols-2">
        <Explain title="Your data stays with you">
          <p>The tools save names and results only in your own browser. When you copy a link, the link holds the data after the “#” sign. Browsers do not send that part to a server, so we never receive it.</p>
        </Explain>
        <Explain title="Use them on your own site">
          <p>The spin simulator, the rating calculator, the room size and the racket weight tools have an “Embed” button. It gives you a line of code for your club site or blog. It is free, and the frame has no ads and no analytics.</p>
        </Explain>
      </div>
    </>
  );
}
