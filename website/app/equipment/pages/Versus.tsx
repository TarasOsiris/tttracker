import { data, Link } from "react-router";
import type { Route } from "./+types/Versus";
import { BrandLogo, PlayerAvatar } from "../components/Media";
import { Sources, slotsLabel } from "../components/Parts";
import { anchorId, formatDate } from "../labels";
import { versusPayload } from "../store.server";
import { absolute, breadcrumbs, equipmentMeta } from "../utils/seo";
import { Faq, faqJsonLd } from "~/components/site/faq";
import { inline } from "~/components/site/legal-page";
import { APP_NAME } from "~/content/site";
import { cn } from "~/lib/utils";

export function loader({ params }: Route.LoaderArgs) {
  const payload = versusPayload(params.slug);
  if (!payload) throw data("Comparison not found", { status: 404 });
  return payload;
}

export const meta: Route.MetaFunction = ({ loaderData }) => {
  if (!loaderData) return [];
  const { comparison: c, kind, a, b } = loaderData;
  const path = `/equipment/compare/${c.slug}`;
  const full = (s: typeof a) => `${s.brand.name} ${s.name}`;
  // Share and article images need a real photo; the spec drawings are SVG.
  const pictured = a.photo ? a : b.photo ? b : null;
  return equipmentMeta({
    title: c.title,
    description: c.description,
    path,
    image: pictured?.photo && {
      ...pictured.photo,
      alt: `${full(pictured)} ${kind}`,
    },
    jsonLd: [
      breadcrumbs([
        { name: "Compare", path: "/equipment/compare" },
        { name: `${a.name} vs ${b.name}`, path },
      ]),
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: c.title,
        description: c.description,
        datePublished: c.published,
        dateModified: c.updated,
        author: { "@type": "Organization", name: APP_NAME },
        url: absolute(path),
        ...(pictured?.photo
          ? { image: absolute(pictured.photo.src) }
          : {}),
        // Thing, not Product: a Product without offers, review or aggregateRating fails Google's Product snippet check.
        about: [a, b].map((s) => ({
          "@type": "Thing",
          name: full(s),
          url: absolute(s.href),
        })),
        publisher: { "@type": "Organization", name: APP_NAME },
      },
      faqJsonLd(c.faq),
    ],
  });
};

type Side = Route.ComponentProps["loaderData"]["a"];

function ProductHead({ side, kind }: { side: Side; kind: "blade" | "rubber" }) {
  return (
    <Link
      to={side.href}
      className="group flex flex-col items-center gap-3 text-center"
    >
      <span
        className={cn(
          "flex max-w-full items-center justify-center overflow-hidden rounded-2xl bg-white ring-1 ring-black/5",
          kind === "blade" ? "h-40 w-32 sm:h-52 sm:w-40" : "size-32 sm:size-48",
        )}
      >
        <img
          src={side.photo?.src ?? side.illustration}
          alt=""
          width={side.photo?.width ?? 56}
          height={side.photo?.height ?? 64}
          fetchPriority="high"
          className="h-full w-full object-contain p-2"
        />
      </span>
      <BrandLogo
        logo={side.brand.logo}
        name={side.brand.name}
        className="h-5"
      />
      <span className="font-display text-lg font-bold group-hover:text-primary group-hover:underline">
        {side.name}
      </span>
    </Link>
  );
}

function ProList({ side, kind }: { side: Side; kind: "blade" | "rubber" }) {
  if (side.pros.length === 0)
    return (
      <span className="text-muted-foreground">None of the tracked pros</span>
    );
  return (
    <ul className="flex flex-wrap gap-1.5 max-sm:flex-col max-sm:gap-0">
      {side.pros.map((p) => (
        <li key={p.id}>
          <Link
            to={`/equipment/pros/${p.id}`}
            className="inline-flex items-center gap-1.5 py-1 text-xs hover:text-primary sm:rounded-2xl sm:border sm:bg-background sm:px-2 sm:hover:border-primary/40"
          >
            <PlayerAvatar
              photo={p.photo}
              name={p.name}
              country={p.country}
              small
              className="size-5 shrink-0 text-[10px] max-sm:hidden"
            />
            <span>
              {p.name}
              {kind === "rubber" && (
                <span className="block text-muted-foreground">
                  {slotsLabel(p.slots)}
                </span>
              )}
            </span>
          </Link>
        </li>
      ))}
      {side.prosTotal > side.pros.length && (
        <li className="py-1 text-xs sm:self-center">
          <Link to={side.href} className="inline-block py-1 text-primary underline underline-offset-2">
            and {side.prosTotal - side.pros.length} more
          </Link>
        </li>
      )}
    </ul>
  );
}

/** Lets "European/Japanese" wrap after the slash in a narrow column. */
const softBreaks = (value: string) => value.replaceAll("/", "/\u200b");

/** Two values for each row, with the product names as column headings. */
function PairTable({
  a,
  b,
  labelHeading,
  children,
}: {
  a: string;
  b: string;
  labelHeading: string;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-3xl border bg-card">
      <table className="w-full table-fixed text-sm wrap-anywhere">
        <thead>
          <tr className="border-b text-left">
            <th
              scope="col"
              className="w-[30%] p-2 font-medium text-muted-foreground sm:p-3"
            >
              <span className="sr-only">{labelHeading}</span>
            </th>
            <th scope="col" className="p-2 font-semibold sm:p-3">
              {a}
            </th>
            <th scope="col" className="p-2 font-semibold sm:p-3">
              {b}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y">{children}</tbody>
      </table>
    </div>
  );
}

function PairRow({
  label,
  a,
  b,
}: {
  label: string;
  a: React.ReactNode;
  b: React.ReactNode;
}) {
  return (
    <tr>
      <th
        scope="row"
        className="py-2 ps-2 text-left align-top text-[11px] font-normal text-muted-foreground sm:p-3 sm:text-sm"
      >
        {label}
      </th>
      <td className="p-2 align-top font-medium sm:p-3">{a}</td>
      <td className="p-2 align-top font-medium sm:p-3">{b}</td>
    </tr>
  );
}

export default function Versus({ loaderData }: Route.ComponentProps) {
  const { comparison: c, kind, a, b, specs, hardnessNote, related } = loaderData;
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_260px]">
      <article className="max-w-3xl min-w-0">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/equipment/compare" className="hover:text-foreground">
            Compare
          </Link>{" "}
          / {a.name} vs {b.name}
        </nav>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
          {c.title}
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Updated {formatDate(c.updated)} · {c.sources.length} sources
        </p>

        <div className="mt-8 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
          <ProductHead side={a} kind={kind} />
          <span
            aria-hidden="true"
            className="font-display text-2xl font-extrabold text-muted-foreground"
          >
            vs
          </span>
          <ProductHead side={b} kind={kind} />
        </div>

        <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
          {inline(c.intro)}
        </p>

        <section
          aria-labelledby="verdict"
          className="mt-8 grid gap-3 sm:grid-cols-2"
        >
          <h2 id="verdict" className="sr-only">
            Quick verdict
          </h2>
          {[
            { side: a, text: c.verdict.a },
            { side: b, text: c.verdict.b },
          ].map(({ side, text }) => (
            <div key={side.id} className="rounded-3xl border bg-card p-5">
              <p className="text-xs font-semibold tracking-wide text-primary uppercase">
                Choose {kind === "blade" ? "the " : ""}
                {side.name} if…
              </p>
              <p className="mt-2 leading-relaxed">{inline(text)}</p>
            </div>
          ))}
        </section>

        <section id="specs" className="mt-10 scroll-mt-24">
          <h2 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
            Specs side by side
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            From each maker's published specs. Makers rate on their own scales,
            so ratings from different brands aren't comparable.
          </p>
          <div className="mt-4">
            <PairTable
              a={`${a.brand.name} ${a.name}`}
              b={`${b.brand.name} ${b.name}`}
              labelHeading="Spec"
            >
              {specs.map((r) => (
                <PairRow
                  key={r.label}
                  label={r.label}
                  a={softBreaks(r.a)}
                  b={softBreaks(r.b)}
                />
              ))}
              <PairRow
                label="Tracked pros"
                a={<ProList side={a} kind={kind} />}
                b={<ProList side={b} kind={kind} />}
              />
            </PairTable>
          </div>
          {kind === "rubber" && (
            <p className="mt-3 text-sm text-muted-foreground">
              {hardnessNote}{" "}
              <Link
                to="/equipment/guides/sponge-hardness-scales"
                className="text-primary underline underline-offset-2"
              >
                How the hardness scales relate
              </Link>
              . Professionals often use custom or national-team versions; each
              player's page gives the version and the source.
            </p>
          )}
        </section>

        {c.sections.map((s) => (
          <section
            key={s.heading}
            id={anchorId(s.heading)}
            className="mt-10 scroll-mt-24"
          >
            <h2 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
              <a
                href={`#${anchorId(s.heading)}`}
                className="hover:text-primary"
              >
                {s.heading}
              </a>
            </h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              {s.blocks.map((blk, i) =>
                typeof blk === "string" ? (
                  <p key={i}>{inline(blk)}</p>
                ) : (
                  <ul
                    key={i}
                    className="list-disc space-y-2 ps-5 marker:text-primary"
                  >
                    {blk.list.map((item, j) => (
                      <li key={j}>{inline(item)}</li>
                    ))}
                  </ul>
                ),
              )}
            </div>
            {s.table && (
              <div className="mt-5">
                <PairTable a={a.name} b={b.name} labelHeading="Property">
                  {s.table.rows.map(([label, x, y]) => (
                    <PairRow key={label} label={label} a={x} b={y} />
                  ))}
                </PairTable>
                <p className="mt-2 text-sm text-muted-foreground">
                  {inline(s.table.caption)}
                </p>
              </div>
            )}
          </section>
        ))}

        <section id="faq" className="mt-10 scroll-mt-24">
          <h2 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
            Questions
          </h2>
          <div className="mt-4">
            <Faq items={c.faq} />
          </div>
        </section>

        <div id="sources" className="mt-12 scroll-mt-24 border-t pt-8">
          <Sources sources={c.sources} />
        </div>
      </article>

      <aside className="space-y-6 text-sm lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto">
        <nav
          aria-label="On this page"
          className="rounded-3xl border bg-card p-5"
        >
          <p className="font-semibold">On this page</p>
          <ol className="mt-2 space-y-1.5">
            {[
              { id: "specs", heading: "Specs side by side" },
              ...c.sections.map((s) => ({
                id: anchorId(s.heading),
                heading: s.heading,
              })),
              { id: "faq", heading: "Questions" },
              { id: "sources", heading: "Sources" },
            ].map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="text-muted-foreground hover:text-primary"
                >
                  {s.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="rounded-3xl border bg-card p-5">
          <p className="font-semibold">Compare the specs yourself</p>
          <p className="mt-1 text-muted-foreground">
            Add a third {kind} or swap one out in the comparison table.
          </p>
          <Link
            to={`/equipment/compare?ids=${kind}:${a.id},${kind}:${b.id}`}
            className="mt-3 inline-block font-medium text-primary hover:underline"
          >
            Open in Compare →
          </Link>
        </div>
        {related.length > 0 && (
          <div className="rounded-3xl border bg-card p-5">
            <p className="font-semibold">Related comparisons</p>
            <ul className="mt-2 space-y-1.5">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    to={`/equipment/compare/${r.slug}`}
                    className="text-muted-foreground hover:text-primary"
                  >
                    {r.a.name} vs {r.b.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </aside>
    </div>
  );
}
