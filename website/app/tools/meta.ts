import type { MetaDescriptor } from "react-router";
import { faqJsonLd } from "~/components/site/faq";
import { SITE_URL } from "~/content/site";
import { equipmentMeta } from "~/equipment/utils/seo";
import { OG_IMAGE } from "~/lib/seo";
import { breadcrumbList } from "~/serves/utils/seo";
import { slugOf, type Tool } from "./tools";

export type FaqItem = { q: string; a: string };

/** Title, description, share picture and structured data of a tool page. */
export function toolMeta(tool: Tool, { faq, jsonLd = [], app = true }: { faq?: FaqItem[]; jsonLd?: Record<string, unknown>[]; /** The page is an interactive tool, not a list. */ app?: boolean } = {}): MetaDescriptor[] {
  const crumbs = tool.path.startsWith("/tools/") ? [{ name: "Free tools", path: "/tools" }, { name: tool.name, path: tool.path }] : [{ name: tool.name, path: tool.path }];
  const image = { src: `/og/tools/${slugOf(tool)}.jpg`, ...OG_IMAGE, alt: `${tool.name}: ${tool.hint}` };
  const data: Record<string, unknown>[] = [
    breadcrumbList("en", "Home", crumbs),
    ...(app
      ? [{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: tool.seoTitle,
          description: tool.description,
          url: `${SITE_URL}${tool.path}`,
          image: `${SITE_URL}${image.src}`,
          applicationCategory: "SportsApplication",
          operatingSystem: "Any",
          browserRequirements: "Requires JavaScript",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }]
      : []),
    ...(faq ? [faqJsonLd(faq)] : []),
    ...jsonLd,
  ];
  return equipmentMeta({ title: tool.seoTitle, description: tool.description, path: tool.path, image, jsonLd: data });
}
