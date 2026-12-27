import { Explain, FactTable, ToolPage } from "../components/tool-page";
import { ttrChance, usattChart } from "../engine/ratings";
import { type FaqItem, toolMeta } from "../meta";
import { toolByKey } from "../tools";
import { RatingCalculator } from "../widgets/RatingCalculator";

const tool = toolByKey.rating;
const USATT = "https://assets.contentstack.io/v3/assets/blteb7d012fc7ebef7f/blt1e29f1ba852bd866/6921425cd6ca225f5e375a3a/USATT_Ratings_Calculation_Explained.pdf";
const TTR = "https://media.mytischtennis.de/dhxa5zkhm/image/upload/v1790664147/rankings/andro-rangliste/20260924-beschreibung-der-andro-rangliste.pdf";

const faq: FaqItem[] = [
  { q: "How does a USATT rating change after a match?", a: "Points go from the loser to the winner. The number depends on the difference between the two ratings. If the ratings are almost equal, 8 points move. If a player with a much lower rating wins, up to 50 points move." },
  { q: "Why is my real USATT rating different from this result?", a: "USATT first adjusts the ratings of all players in the tournament, also of your opponents and of players without a rating. The calculator uses the opponent ratings that you enter. For the closest result, enter the adjusted ratings of your opponents when you know them." },
  { q: "What is an adjustment in USATT ratings?", a: "When a player does much better than expected, USATT raises the starting rating and counts the matches again. The standard adjustment needs 60 or more points, or 40 or more points with two wins of at least 20 points. The special adjustment needs 150 points, three wins of 50 points, or two such wins with a total difference of 700 points." },
  { q: "Wie berechnet man den TTR-Wert? (How is the German TTR calculated?)", a: "The TTR uses an Elo formula. The chance to win is 1 / (1 + 10^((opponent − own) / 150)). The change is (wins − expected wins) × a constant between 16 and 32. The constant is higher for young players, for players with few matches and after a long break." },
  { q: "When is the Q-TTR published?", a: "Four times a year, with the values of 11 February, 11 May, 11 August and 11 December." },
  { q: "Can I compare a USATT rating with a TTR?", a: "No. The two systems have different players, formulas and starting values. There is no official table to convert one into the other." },
];

export const meta = () => toolMeta(tool, { faq });

export default function RatingCalculatorPage() {
  return (
    <ToolPage
      title="Table tennis rating calculator"
      intro="Enter your rating and your matches. See your new USATT rating or your new German TTR, and what the next match is worth."
      related={["tournament", "scoreboard", "scoreSheet"]}
      faq={faq} checked="2026-12-27"
      sources={[
        { label: "USA Table Tennis: ratings calculation explained (August 2025)", url: USATT },
        { label: "myTischtennis: Beschreibung der andro-Rangliste (24 September 2026, in German)", url: TTR },
      ]}
      below={
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-8">
          <section className="min-w-0">
            <h2 className="text-2xl font-extrabold tracking-tight">USATT rating points chart</h2>
            <div className="mt-4">
              <FactTable
                head={["Difference", "Higher rating wins", "Lower rating wins"]}
                rows={usattChart.map((r, i) => {
                  const start = i ? usattChart[i - 1].upTo + 1 : 0;
                  return [Number.isFinite(r.upTo) ? `${start}–${r.upTo}` : `${start} or more`, r.expected, r.upset];
                })}
              />
            </div>
          </section>
          <section className="min-w-0">
            <h2 className="text-2xl font-extrabold tracking-tight">Chance to win by TTR difference</h2>
            <div className="mt-4">
              <FactTable
                head={["Difference", "Higher TTR", "Lower TTR"]}
                rows={[0, 25, 50, 75, 100, 150, 200, 250, 300, 400].map((d) => {
                  const p = ttrChance(d, 0) * 100;
                  return [d, `${p.toFixed(1)}%`, `${(100 - p).toFixed(1)}%`];
                })}
              />
            </div>
          </section>
          <div className="lg:col-span-2">
            <Explain title="Two systems, two ideas">
              <p><strong>USATT</strong> uses a fixed chart. The size of the difference decides how many points move. A good tournament can start an adjustment, which helps new players to reach their real level quickly.</p>
              <p><strong>TTR</strong> uses probability. Before each event the formula gives your expected number of wins. You gain points when you win more than expected, and you lose points when you win less. A team match or one class of a tournament counts as one event.</p>
            </Explain>
          </div>
        </div>
      }
    >
      <RatingCalculator />
    </ToolPage>
  );
}
