import { Link } from "react-router";
import type { Route } from "./+types/RacketWeight";
import { bladeOptions } from "../blades.server";
import { More } from "../components/more";
import { Explain, FactTable, ToolPage } from "../components/tool-page";
import { cutWeight, rubberSamples } from "../engine/weight";
import { ITTF_STATUTES } from "../engine/room";
import { type FaqItem, toolMeta } from "../meta";
import { toolByKey } from "../tools";
import { RacketWeight } from "../widgets/RacketWeight";

const tool = toolByKey.weight;
export const loader = () => ({ blades: bladeOptions() });
export const shouldRevalidate = () => false;

const faq: FaqItem[] = [
  { q: "How much does a table tennis racket weigh?", a: "About 175 to 192 g for a custom racket with two inverted rubbers. That is a blade of 83 to 90 g (most blades in our catalog), two cut rubbers of 45 to 50 g each, and 2 g of glue." },
  { q: "How heavy is a rubber after I cut it?", a: "About two thirds of the sheet. One sheet of Tibhar Evolution MX-P weighed 72 g before the cut and 49 g on a 157 × 150 mm head." },
  { q: "Does the weight limit follow a rule?", a: "No. The rules of the ITTF say that a racket can have any size, shape or weight. But at least 85% of the thickness of the blade must be natural wood, and there is a limit for the thickness of the rubbers." },
  { q: "How do I make a racket lighter?", a: "Choose a lighter blade, a thinner sponge or a softer rubber. Short pips and long pips without sponge are much lighter than inverted rubbers. A smaller head also needs less rubber." },
];

export const meta = () => toolMeta(tool, { faq });

export default function RacketWeightPage({ loaderData }: Route.ComponentProps) {
  return (
    <ToolPage
      title="Table tennis racket weight calculator"
      intro={`Choose a blade and two rubbers, and see the weight before you buy. The list has ${loaderData.blades.length} blades with the weight that the maker prints.`}
      related={["spin", "rating", "room"]}
      faq={faq} checked="2026-12-27"
      sources={[
        { label: "TableTennis11: Tibhar Evolution series, weighed before and after the cut", url: rubberSamples[0].source },
        { label: "TableTennis11: Nittaku Fastarc series", url: rubberSamples.find((s) => s.id === "p1")!.source },
        { label: "TableTennis11: DHS Hurricane 3-50", url: rubberSamples.find((s) => s.id === "h3-50")!.source },
        { label: "Table Tennis Reviews: rubber mass and size database", url: rubberSamples.find((s) => s.id === "t05")!.source },
        { label: "Butterfly: paddle weight, with the glue test", url: "https://butterflyonline.com/paddle-weight/" },
        { label: "TTRevolution: recommended racket weights (question 17)", url: "https://ttrevolution.com/faq/" },
        { label: "ITTF Statutes 2026: the racket (2.4)", url: ITTF_STATUTES },
      ]}
      below={
        <>
          <section>
            <h2 className="text-2xl font-extrabold tracking-tight">Weight of cut rubbers</h2>
            <p className="mt-2 max-w-3xl text-muted-foreground">Each value comes from one sheet, for a head of 157 × 150 mm. Two sheets of the same rubber can differ by several grams, so the calculator adds 3 g in both directions.</p>
            <div className="mt-4">
              <FactTable
                className="min-w-[34rem]" head={["Rubber", "Cut weight", "Type", "Sponge", "From"]}
                rows={rubberSamples.map((r) => [
                  r.name, <strong className="font-semibold whitespace-nowrap">{Math.round(cutWeight(r))} g</strong>, r.kind, r.thickness,
                  <a href={r.source} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{"cutGrams" in r ? "Weighed after the cut" : `${r.grams} g sheet, calculated`}</a>,
                ])}
              />
            </div>
          </section>
          <Explain title="Is a heavy racket better?">
            <p>A heavy racket gives more power, but it is slower to turn between forehand and backhand. The balance also matters. Weight in the head feels heavier than the same weight in the handle.</p>
            <p>Compare your own racket on a kitchen scale first. Then use the calculator to see what a new blade or rubber changes. <Link to="/equipment/compare">Compare blades and rubbers</Link> side by side, or look at <Link to="/equipment/pros">what the professionals use</Link>.</p>
            <More to="/equipment/pro-match">Find the professional with a setup like yours</More>
          </Explain>
        </>
      }
    >
      <RacketWeight blades={loaderData.blades} />
    </ToolPage>
  );
}
