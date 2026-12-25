import { Check, ChevronLeft, ChevronRight, Minus, RotateCcw } from "lucide-react";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Link } from "react-router";
import type { Route } from "./+types/ProMatch";
import { PageHeader } from "../components/Parts";
import { ProCard, UnverifiedNote } from "../components/ProCard";
import { rubberTypeLabels } from "../labels";
import type { RubberType } from "../models";
import { proMatchPayload, type ProTraits } from "../store.server";
import { breadcrumbs, equipmentMeta } from "../utils/seo";
import { cn } from "~/lib/utils";
import { useFilterParams } from "~/lib/use-filter-params";

export function loader() {
  return { pros: proMatchPayload() };
}
export const shouldRevalidate = () => false;

export const meta: Route.MetaFunction = ({ loaderData }) =>
  equipmentMeta({
    title: "Which Pro Has a Setup Like Yours? Table Tennis Pro Match",
    description: `Choose your playing hand, grip, blade construction and rubber types. See which of ${loaderData?.pros.length ?? 0} professional table tennis players has the closest setup.`,
    path: "/equipment/pro-match",
    jsonLd: [breadcrumbs([{ name: "Pro match", path: "/equipment/pro-match" }])],
  });

type TraitKey = "hand" | "grip" | "construction" | "forehandType" | "backhandType";

const rubberLabel = (v: string) => rubberTypeLabels[v as RubberType].replace(/ \(.*/, "");

const questions: { key: TraitKey; param: string; label: string; short: string; option: (v: string) => string; order: string[]; guide?: boolean }[] = [
  { key: "hand", param: "hand", label: "Playing hand", short: "Hand", option: (v) => (v === "left" ? "Left" : "Right"), order: ["right", "left"] },
  { key: "grip", param: "grip", label: "Grip", short: "Grip", option: (v) => (v === "penhold" ? "Penhold" : "Shakehand"), order: ["shakehand", "penhold"] },
  {
    key: "construction", param: "blade", label: "Blade construction", short: "Blade", option: (v) => v,
    order: ["All-wood", "Outer composite", "Inner composite", "Composite"], guide: true,
  },
  { key: "forehandType", param: "fh", label: "Forehand rubber", short: "Forehand", option: rubberLabel, order: Object.keys(rubberTypeLabels), guide: true },
  { key: "backhandType", param: "bh", label: "Backhand rubber", short: "Backhand", option: rubberLabel, order: Object.keys(rubberTypeLabels), guide: true },
];

const SHOWN = 6;
const arrow = "flex size-11 cursor-pointer items-center justify-center rounded-full border bg-background disabled:invisible";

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
  const options = questions.map((q) => ({ ...q, values: q.order.filter((v) => pros.some((p) => p[q.key] === v)) }));
  const answers: Partial<Record<TraitKey, string>> = {};
  for (const q of options) {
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

  const shown = (answered.length ? results.map((r) => r.pro) : pros).slice(0, SHOWN);
  const topScore = results[0]?.score ?? 0;
  const matched = topScore < answered.length ? `${topScore} of your ${answered.length} answers` : answered.length === 1 ? "your answer" : `all ${answered.length} answers`;
  let status = `${best} ${best === 1 ? "player matches" : "players match"} ${matched}. Higher-ranked players come first.`;
  if (!answered.length) status = "Choose at least one answer to start.";
  else if (!results.length) status = "No tracked player matches these answers. Change or remove one.";

  // The question a phone shows. A link with answers opens at the first question that has none; `options.length` is the end.
  const [step, setStep] = useState<number>();
  const progress = useRef<HTMLParagraphElement>(null);
  // No answers left (Clear answers, or the "Pro match" tab, which drops them from the URL): start at the first question.
  const [started, setStarted] = useState(false);
  if (started !== answered.length > 0) {
    setStarted(!started);
    if (started) setStep(undefined);
  }
  /** The first question without an answer from `from` on, or the end. */
  const openFrom = (from: number) => {
    const i = options.findIndex((q, n) => n >= from && !answers[q.key]);
    return i === -1 ? options.length : i;
  };
  // The end shows only the answers, so it needs at least one.
  const last = answered.length ? options.length : options.length - 1;
  const current = Math.min(step ?? openFrom(0), last);
  const goTo = (next: number) => {
    flushSync(() => setStep(next));
    // The button that had the focus can be hidden now. On wide screens this line is hidden and takes no focus.
    progress.current?.focus({ preventScroll: true });
  };
  const choose = (index: number, value: string) => {
    const { key, param } = options[index];
    const remove = answers[key] === value;
    update((next) => (remove ? next.delete(param) : next.set(param, value)));
    if (remove) return;
    // Skip the questions that already have an answer, so a change to one answer does not repeat the rest.
    goTo(openFrom(index + 1));
  };

  return (
    <div className="space-y-6 sm:space-y-10">
      <PageHeader eyebrow="Pro match" title="Which pro has a setup like yours?">
        <p>Tell us what you play with. We compare it with the documented setups of {pros.length} professionals.</p>
      </PageHeader>

      <div className="grid gap-8 lg:grid-cols-[20rem_minmax(0,1fr)] lg:items-start">
        <section aria-label="Your setup" className="space-y-5 rounded-3xl border bg-card p-5 lg:sticky lg:top-24">
          {/* A phone shows one question at a time, so that the results stay in view below it. Wide screens show all. */}
          <div className="flex items-center justify-between gap-3 lg:hidden">
            <p ref={progress} tabIndex={-1} className="text-sm font-medium text-muted-foreground outline-none">
              {current < options.length ? `Question ${current + 1} of ${options.length}` : "Your answers"}
            </p>
            <span className="flex gap-1">
              <button type="button" aria-label="Previous question" disabled={current === 0} onClick={() => goTo(current - 1)} className={arrow}>
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button type="button" aria-label="Next question" disabled={current === last} onClick={() => goTo(current + 1)} className={arrow}>
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>
            </span>
          </div>
          {options.map((q, i) => (
            <fieldset key={q.key} className={cn(i !== current && "max-lg:hidden")}>
              <legend className="text-sm font-semibold max-lg:text-lg">{q.label}</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {q.values.map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={answers[q.key] === v}
                    onClick={() => choose(i, v)}
                    className="cursor-pointer rounded-full border bg-background px-3.5 py-2 text-sm font-medium transition-colors hover:border-primary/40 aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground max-lg:px-4 max-lg:py-3"
                  >
                    {q.option(v)}
                  </button>
                ))}
              </div>
            </fieldset>
          ))}
          {answered.length > 0 && (
            <ul aria-label="Your answers" className="flex flex-wrap gap-2 border-t pt-4 lg:hidden">
              {options.map((q, i) => answers[q.key] && (
                <li key={q.key}>
                  <button type="button" onClick={() => goTo(i)} aria-label={`Change ${q.label}: ${q.option(answers[q.key]!)}`} className="cursor-pointer min-h-11 rounded-full bg-accent px-3.5 text-sm font-semibold text-accent-foreground">
                    {q.short}: {q.option(answers[q.key]!)}
                  </button>
                </li>
              ))}
            </ul>
          )}
          <p className={cn("text-xs leading-relaxed text-muted-foreground", !options[current]?.guide && "max-lg:hidden")}>
            Not sure? Read about <Link to="/equipment/guides/inner-vs-outer-carbon" className="text-primary underline underline-offset-2">inner and outer composites</Link>{" "}
            and <Link to="/equipment/guides/rubber-types" className="text-primary underline underline-offset-2">rubber types</Link>.
          </p>
          {answered.length > 0 && (
            <button type="button" onClick={() => { clear(); goTo(0); }} className="inline-flex cursor-pointer items-center gap-1.5 py-1 text-sm font-semibold text-primary hover:underline">
              <RotateCcw aria-hidden="true" className="size-4" /> Clear answers
            </button>
          )}
        </section>

        <section aria-labelledby="match-heading">
          <h2 id="match-heading" className="text-2xl font-bold tracking-tight">{answered.length ? "Your closest pros" : "Top-ranked setups"}</h2>
          <p role="status" className="mt-1 text-muted-foreground">{status}</p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {shown.map((pro) => (
              <li key={pro.id}>
                <ProCard pro={pro} note={answered.length ? <Traits pro={pro} answers={answers} /> : undefined} />
              </li>
            ))}
          </ul>
          <UnverifiedNote pros={shown} />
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
