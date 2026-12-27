import { Link } from "react-router";
import { More } from "../components/more";
import { Explain, ToolPage } from "../components/tool-page";
import { ITTF_STATUTES } from "../engine/room";
import { type FaqItem, toolMeta } from "../meta";
import { toolByKey } from "../tools";
import { Scoreboard } from "../widgets/Scoreboard";

const tool = toolByKey.scoreboard;

const faq: FaqItem[] = [
  { q: "How many points is a table tennis game?", a: "A game goes to 11 points. You must lead by at least two points, so at 10–10 the game continues until one side is two points ahead. A match is the best of 3, 5 or 7 games." },
  { q: "Who serves in table tennis?", a: "Each side serves two points in turn. From 10–10 the serve changes after each point. The side that served first in one game receives first in the next game." },
  { q: "What is the serving order in doubles?", a: "The player who received becomes the next server, and the partner of the last server receives. After the first game, the first receiver is the player who served to the first server in the game before. In the last possible game, the pair that receives next changes its order when one pair has 5 points. The scoreboard does this for you." },
  { q: "When do players change ends?", a: "After each game. In the last possible game they also change when one side has 5 points. The scoreboard shows a message and swaps the two halves." },
  { q: "What is the expedite system?", a: "If a game is not finished after 10 minutes and has fewer than 18 points, the players serve one point each in turn. The receiver wins the point after 13 good returns. The system stays until the end of the match." },
  { q: "Does the scoreboard work without internet?", a: "Yes, after the page is open. Your match stays in the browser, so you can also reload the page." },
];

export const meta = () => toolMeta(tool, { faq });

export default function ScoreboardPage() {
  return (
    <ToolPage
      title="Online table tennis scoreboard"
      intro="Tap a side to give it a point. The scoreboard shows who serves, when to change ends and who wins, in singles and doubles."
      related={["tournament", "scoreSheet", "rating"]}
      faq={faq} checked="2026-12-27"
      sources={[{ label: "ITTF Statutes 2026: a game (2.11), order of serving (2.13), expedite system (2.15), breaks (3.4.4)", url: ITTF_STATUTES }]}
      below={
        <>
          <Explain title="Use it on a big screen">
            <p>Open the page on a laptop and connect it to a TV. Press the full-screen button, then use the arrow keys. In full screen, the “previous” and “next” buttons of most presenter remotes also give points, so you can score from the table.</p>
            <p>Turn on the voice to hear the score after each point. The voice says the points of the server first, like an umpire. The screen of the phone or tablet stays on during the match.</p>
          </Explain>
          <Explain title="Keep your results">
            <p>When the match is over, copy the link or share the picture. To keep all your matches with statistics for each opponent, use <a href="#download">the free app</a>. For a whole evening with many players, use <Link to="/tools/tournament-generator">the tournament generator</Link>.</p>
            <More to="/rules">Read the service rules</More>
          </Explain>
        </>
      }
    >
      <Scoreboard />
    </ToolPage>
  );
}
