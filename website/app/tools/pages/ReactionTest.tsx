import { Link } from "react-router";
import { More } from "../components/more";
import { Explain, ToolPage } from "../components/tool-page";
import { type FaqItem, toolMeta } from "../meta";
import { toolByKey } from "../tools";
import { ReactionTest } from "../widgets/ReactionTest";

const tool = toolByKey.reaction;

const faq: FaqItem[] = [
  { q: "What is a good reaction time?", a: "In a study with 1,469 adults, the mean time for a simple reaction was 231 ms. Without the delay of the computer it was 213 ms. A test with two sides takes longer, because you must also choose." },
  { q: "Why is my time slower on this page than in a laboratory?", a: "The screen, the mouse and the browser add a delay, often some tens of milliseconds. A touch screen and a fast display help. Compare your results only with results from the same device." },
  { q: "How can a player return a smash?", a: "Good players do not wait for the ball. They read the body, the racket and the last ball of the opponent, and they start to move before the contact. They also stand further from the table, which gives the ball a longer path." },
  { q: "What is the fastest table tennis hit?", a: "Guinness World Records lists 149 km/h (92.58 mph) by Otto Tennilä of Finland, on 25 May 2026 in Brighton." },
];

export const meta = () => toolMeta(tool, { faq });

export default function ReactionTestPage() {
  return (
    <ToolPage
      title="Table tennis reaction test"
      intro="A ball comes to your forehand or your backhand. React five times, then see how much time a smash or a loop leaves you."
      related={["spin", "scoreboard", "tournament"]}
      faq={faq} checked="2026-12-27"
      sources={[
        { label: "Woods and others (2015): simple reaction time of 1,469 adults", url: "https://www.frontiersin.org/articles/10.3389/fnhum.2015.00131/full" },
        { label: "Guinness World Records: fastest table tennis hit (male)", url: "https://www.guinnessworldrecords.com/world-records/426620-fastest-table-tennis-hit-male" },
      ]}
      below={
        <Explain title="What this means at the table">
          <p>A reaction is only the start. You also need time to move and to swing. If a ball gives you less time than your reaction plus the stroke, you must know where it goes before the opponent hits it.</p>
          <p>That is why players learn to read serves and strokes. Try the <Link to="/quiz">serve quiz</Link> to train your eye, or practise short and fast changes with <Link to="/drills/multiball-training">multiball</Link>.</p>
          <More to="/tools/spin-simulator">Change the speed and the spin of the ball</More>
        </Explain>
      }
    >
      <ReactionTest />
    </ToolPage>
  );
}
