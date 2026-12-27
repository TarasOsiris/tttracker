import { Link } from "react-router";
import { More } from "../components/more";
import { Explain, ToolPage } from "../components/tool-page";
import { ITTF_STATUTES } from "../engine/room";
import { type FaqItem, toolMeta } from "../meta";
import { toolByKey } from "../tools";
import { ScoreSheet } from "../widgets/ScoreSheet";

const tool = toolByKey.scoreSheet;

const faq: FaqItem[] = [
  { q: "How do I fill in a table tennis score sheet?", a: "Write the names, the date and the table. Cross out one number for each point that a side wins. When a game ends, write the points in the last column and in the result table. At the end, write the winner and let both sides sign." },
  { q: "Are the sheets free for my club or school?", a: "Yes. You can print, copy and share them. You do not need an account." },
  { q: "Can I print the sheet on US Letter paper?", a: "Yes. The PDF files have the A4 size. Choose “Fit to page” in the print window, or use “Print or save as PDF” on this page and choose Letter." },
  { q: "What is the order of play in a team match?", a: "In the system with five singles, the order is A–X, B–Y, C–Z, A–Y, B–X. Other systems include a doubles match. The generator has four of the ITTF systems." },
];

export const meta = () => toolMeta(tool, { faq });

export default function ScoreSheetPage() {
  return (
    <ToolPage
      title="Table tennis score sheets to print"
      intro="Download a PDF, or add your names and the format, then print. For singles, doubles, 21 points and team matches."
      related={["scoreboard", "tournament", "room"]}
      faq={faq} checked="2026-12-27"
      sources={[{ label: "ITTF Statutes 2026: a game (2.11), a match (2.12), team match systems (3.7.6)", url: ITTF_STATUTES }]}
      below={
        <Explain title="Paper or screen?">
          <p>Paper works without a battery, and the players can sign it. Use it for league matches and school events. The point rows also show where a match turned, because you see who had long runs.</p>
          <p>If you only want to see the score, the <Link to="/tools/scoreboard">online scoreboard</Link> is faster. It also tells you who serves next.</p>
          <More to="/tools/tournament-generator">Make the schedule for a whole tournament</More>
        </Explain>
      }
    >
      <ScoreSheet />
    </ToolPage>
  );
}
