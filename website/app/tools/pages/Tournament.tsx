import { Link } from "react-router";
import { Explain, FactTable, ToolPage } from "../components/tool-page";
import { ITTF_STATUTES } from "../engine/room";
import { type FaqItem, toolMeta } from "../meta";
import { toolByKey } from "../tools";
import { Tournament } from "../widgets/Tournament";

const tool = toolByKey.tournament;

const faq: FaqItem[] = [
  { q: "How many matches does a round robin have?", a: "Multiply the number of players by the number of players minus one, then divide by two. 6 players play 15 matches, 8 players play 28 and 10 players play 45. The generator shows the number and an estimate of the time before you start." },
  { q: "What happens when two players have the same number of points?", a: "The generator uses the ITTF rule. First it counts the match points in the matches between the equal players, then the ratio of games, then the ratio of points. For the last step it needs the points of each game. If the players are still equal, you draw lots with one button." },
  { q: "How do byes work in the knockout?", a: "If the number of players is not 4, 8, 16, 32 or 64, the players at the top of your list have no match in the first round. The first and the second player of the list can meet only in the final." },
  { q: "Which format is best for a club night?", a: "Up to about 8 players, a round robin is best, because all players play the whole evening. For more players, use groups and then a knockout. A pure knockout is the fastest, but half of the players are out after one match." },
  { q: "Do my players need an account?", a: "No. The tournament stays in your browser. When you copy the link, the link itself holds the names and the results, and our server does not receive them." },
];

export const meta = () => toolMeta(tool, { faq });

export default function TournamentPage() {
  return (
    <ToolPage
      title="Table tennis tournament generator"
      intro="Paste the names and get the full schedule: round robin, groups or a knockout bracket. Enter the results, and the tables and the bracket update."
      related={["scoreboard", "scoreSheet", "rating"]}
      faq={faq} checked="2026-12-27"
      sources={[{ label: "ITTF Statutes 2026: group order (3.7.5) and seeding in the draw (3.6)", url: ITTF_STATUTES }]}
      below={
        <>
          <section>
            <h2 className="text-2xl font-extrabold tracking-tight">Number of matches by format</h2>
            <p className="mt-2 max-w-3xl text-muted-foreground">The knockout includes a match for third place. In “groups”, there are groups of four players and two players of each group go on.</p>
            <div className="mt-4">
              <FactTable
                className="min-w-[28rem]" head={["Players", "Round robin", "Groups, then knockout", "Knockout"]}
                rows={[4, 8, 16, 32].map((n) => [n, (n * (n - 1)) / 2, n >= 8 ? (n / 4) * 6 + n / 2 : "–", n])}
              />
            </div>
          </section>
          <Explain title="How to run the evening">
            <p><strong>Order the list by strength.</strong> The generator puts strong players in different groups and in different halves of the bracket. If you do not know the players, use “Random order”.</p>
            <p><strong>Set the number of tables.</strong> “Play now” shows the matches that can start, and no player is on two tables.</p>
            <p><strong>Print the schedule</strong> for the wall, or open it on a tablet. Use the <Link to="/tools/scoreboard">online scoreboard</Link> at the table, or <Link to="/tools/score-sheet">print score sheets</Link>.</p>
          </Explain>
        </>
      }
    >
      <Tournament />
    </ToolPage>
  );
}
