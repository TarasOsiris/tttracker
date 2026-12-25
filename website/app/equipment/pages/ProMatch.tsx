import { ArrowDown, Check, Minus, RotateCcw } from "lucide-react";
import { Link } from "react-router";
import type { Route } from "./+types/ProMatch";
import { PageHeader } from "../components/Parts";
import { PlayerAvatar } from "../components/Media";
import { ProCard } from "../components/ProCard";
import { rubberTypeLabels } from "../labels";
import type { RubberType } from "../models";
import { proMatchPayload, type ProTraits } from "../store.server";
import { breadcrumbs, equipmentMeta } from "../utils/seo";
import { cn } from "~/lib/utils";
import { useMounted } from "~/serves/hooks/useMounted";
import { useFilterParams } from "~/lib/use-filter-params";

export function loader() {
  return { pros: proMatchPayload() };
}

export const meta: Route.MetaFunction = ({ loaderData }) =>
  equipmentMeta({
    title: "Which Pro Has a Setup Like Yours? Table Tennis Pro Match",
    description: `Choose your playing hand, grip, blade construction and rubber types. See which of ${loaderData?.pros.length ?? 0} professional table tennis players has the closest setup.`,
    path: "/equipment/pro-match",
    jsonLd: [breadcrumbs([{ name: "Pro match", path: "/equipment/pro-match" }])],
  });

type TraitKey = "hand" | "grip" | "construction" | "forehandType" | "backhandType";

const rubberLabel = (v: string) => rubberTypeLabels[v as RubberType].replace(/ \(.*/, "");

const questions: { key: TraitKey; param: string; label: string; short: string; option: (v: string) => string; order: string[] }[] = [
  { key: "hand", param: "hand", label: "Playing hand", short: "Hand", option: (v) => (v === "left" ? "Left" : "Right"), order: ["right", "left"] },
  { key: "grip", param: "grip", label: "Grip", short: "Grip", option: (v) => (v === "penhold" ? "Penhold" : "Shakehand"), order: ["shakehand", "penhold"] },
  {
    key: "construction", param: "blade", label: "Blade construction", short: "Blade", option: (v) => v,
    order: ["All-wood", "Outer composite", "Inner composite", "Composite"],
  },
  { key: "forehandType", param: "fh", label: "Forehand rubber", short: "Forehand", option: rubberLabel, order: Object.keys(rubberTypeLabels) },
  { key: "backhandType", param: "bh", label: "Backhand rubber", short: "Backhand", option: rubberLabel, order: Object.keys(rubberTypeLabels) },
];

const SHOWN = 6;

function Traits({ pro, answers }: { pro: ProTraits; answers: Partial<Record<TraitKey, string>> }) {
  return (
    <span className="flex flex-wrap gap-x-3 gap-y-1">
      {questions.filter((q) => answers[q.key]).map((q) => {
        const value = pro[q.key];
        const same = value === answers[q.key];
        return (
          <span key={q.key} className={cn("inline-flex items-center gap-1", same && "font-semibold text-foreground")}>
            {same ? <Check aria-hidden="true" className="size-3.5 text-primary" /> : <Minus aria-hidden="true" className="size-3.5" />}
            {value && <span className="sr-only">{same ? "Same:" : "Different:"}</span>}
            {q.short}: {value ? q.option(value) : "not known"}
          </span>
        );
      })}
    </span>
  );
}

export default function ProMatch({ loaderData: { pros } }: Route.ComponentProps) {
  const { params, update, clear } = useFilterParams();
  // Prerendered HTML has no query string, so answers from the URL apply after hydration.
  const mounted = useMounted();
  const options = questions.map((q) => ({ ...q, values: q.order.filter((v) => pros.some((p) => p[q.key] === v)) }));
  const answers: Partial<Record<TraitKey, string>> = {};
  if (mounted) for (const q of options) {
    const v = params.get(q.param);
    if (v && q.values.includes(v)) answers[q.key] = v;
  }
  const answered = Object.keys(answers) as TraitKey[];
  // The list is in ranking order and the sort is stable, so the higher-ranked player wins a tie.
  const results = pros
    .map((pro) => ({ pro, score: answered.filter((k) => pro[k] === answers[k]).length }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);
  const best = results.filter((r) => r.score === results[0].score).length;

  const topScore = results[0]?.score ?? 0;
  const matched = topScore < answered.length ? `${topScore} of your ${answered.length} answers` : answered.length === 1 ? "your answer" : `all ${answered.length} answers`;
  let status = `${best} ${best === 1 ? "player matches" : "players match"} ${matched}. Higher-ranked players come first.`;
  if (!answered.length) status = "Choose at least one answer to start.";
  else if (!results.length) status = "No tracked player matches these answers. Change or remove one.";

  const choose = (param: string, value: string) =>
    update((next) => {
      if (next.get(param) === value) next.delete(param);
      else next.set(param, value);
    });

  return (
    <div className="space-y-10">
      <PageHeader eyebrow="Pro match" title="Which pro has a setup like yours?">
        <p>Tell us what you play with. We compare it with the documented setups of {pros.length} professionals.</p>
      </PageHeader>

      <div className="grid gap-8 lg:grid-cols-[20rem_minmax(0,1fr)] lg:items-start">
        <section aria-label="Your setup" className="space-y-5 rounded-3xl border bg-card p-5 lg:sticky lg:top-24">
          {options.map((q) => (
            <fieldset key={q.key}>
              <legend className="text-sm font-semibold">{q.label}</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {q.values.map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={answers[q.key] === v}
                    onClick={() => choose(q.param, v)}
                    className="cursor-pointer rounded-full border bg-background px-3.5 py-2 text-sm font-medium transition-colors hover:border-primary/40 aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                  >
                    {q.option(v)}
                  </button>
                ))}
              </div>
            </fieldset>
          ))}
          <p className="text-xs leading-relaxed text-muted-foreground">
            Not sure? Read about <Link to="/equipment/guides/inner-vs-outer-carbon" className="text-primary underline underline-offset-2">inner and outer composites</Link>{" "}
            and <Link to="/equipment/guides/rubber-types" className="text-primary underline underline-offset-2">rubber types</Link>.
          </p>
          {answered.length > 0 && (
            <button type="button" onClick={clear} className="inline-flex cursor-pointer items-center gap-1.5 py-1 text-sm font-semibold text-primary hover:underline">
              <RotateCcw aria-hidden="true" className="size-4" /> Clear answers
            </button>
          )}
          {/* On a phone the results are below all the questions, so this bar shows them after the first answer. */}
          {results.length > 0 && (
            <a href="#matches" className="sticky bottom-3 z-10 flex items-center gap-3 rounded-2xl bg-brand-navy p-3 text-white shadow-xl ring-1 ring-white/20 lg:hidden">
              <span className="flex shrink-0 -space-x-3 max-[359px]:hidden">
                {results.slice(0, 2).map(({ pro }) => <PlayerAvatar key={pro.id} photo={pro.photo} name="" country={pro.country} className="size-10 ring-2 ring-brand-navy" small />)}
              </span>
              <span className="min-w-0 flex-1 text-sm leading-tight">
                <span className="block font-semibold">{best} {best === 1 ? "pro" : "pros"}</span>
                <span className="block text-xs text-blue-100">{topScore}/{answered.length} the same</span>
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-3.5 py-2 text-sm font-semibold text-[#16325c]">Results <ArrowDown aria-hidden="true" className="size-4" /></span>
            </a>
          )}
        </section>

        <section id="matches" aria-labelledby="match-heading" className="scroll-mt-24">
          <h2 id="match-heading" className="text-2xl font-bold tracking-tight">{answered.length ? "Your closest pros" : "Top-ranked setups"}</h2>
          <p role="status" className="mt-1 text-muted-foreground">{status}</p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {(answered.length ? results.map((r) => r.pro) : pros).slice(0, SHOWN).map((pro) => (
              <li key={pro.id}>
                <ProCard pro={pro} note={answered.length ? <Traits pro={pro} answers={answers} /> : undefined} />
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            This compares equipment only, not playing level. Pros often use special versions that shops do not sell.{" "}
            <Link to="/equipment/guides/choosing-your-first-setup" className="text-primary underline underline-offset-2">Choose a first custom setup</Link>{" "}
            or <Link to="/equipment/pros" className="text-primary underline underline-offset-2">see every pro setup</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
