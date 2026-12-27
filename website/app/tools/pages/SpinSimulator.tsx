import { Link } from "react-router";
import { More } from "../components/more";
import { Explain, ToolPage } from "../components/tool-page";
import { ITTF_STATUTES } from "../engine/room";
import { MODEL } from "../engine/flight";
import { toolMeta, type FaqItem } from "../meta";
import { toolByKey } from "../tools";
import { SpinSimulator } from "../widgets/SpinSimulator";

const tool = toolByKey.spin;

const faq: FaqItem[] = [
  { q: "Why does a topspin ball dip?", a: "The top of a topspin ball moves against the air, and the bottom moves with it. The air leaves the ball in an upward direction, so the ball gets a push down. This is the Magnus effect. It lets a player hit fast and still land the ball on the table." },
  { q: "What does backspin do to the ball?", a: "Backspin gives a push up. The ball flies on a flat path and stays in the air longer. At the bounce, the spin brakes the ball. When it touches your racket, it goes down, so you must lift it." },
  { q: "How fast does a table tennis ball spin?", a: "Xie, Teh and Qin measured fast forehand loops at 110 to 137 revolutions per second and high loops at 103 to 147. Smashes had 50 to 84. The study is from 2002, with the balls and rubbers of that time." },
  { q: "Is the simulator exact?", a: "No. It is a model with constant values for air resistance and lift, and one type of table. Research papers disagree about these values, and no paper covers all speeds. The model shows the direction and the approximate size of each effect. Do not use it to check a real shot to the centimetre." },
];

export const meta = () => toolMeta(tool, { faq });

export default function SpinSimulatorPage() {
  return (
    <ToolPage
      title="Table tennis spin simulator"
      intro="Choose a shot, then change the speed and the spin. The orange line shows your ball. The dashed line shows the same stroke without spin."
      related={["reaction", "room", "tournament"]}
      faq={faq} checked="2026-12-27"
      sources={[
        { label: "Inaba and others (2017): lift and drag of table tennis balls in flight", url: "https://www.researchgate.net/publication/312344216" },
        { label: "Kamijima (2026): lift grows with the spin ratio up to 0.6", url: "https://wrssc2026.com/BOOK%20OF%20ABSTRACTS-WRSSC%202026.pdf#page=168" },
        { label: "Nakashima and others (2011): model of the bounce", url: "https://www.researchgate.net/publication/254025486_Robotic_table_tennis_based_on_physical_models_of_aerodynamics_and_rebounds" },
        { label: "Xie, Teh and Qin (2002): speed and spin of 40 mm balls", url: "https://scispace.com/pdf/speed-and-spin-of-40mm-table-tennis-ball-and-the-effects-on-42pwj51rsz.pdf#page=3" },
        { label: "Tamaki and Yoshida (2025): speed and spin of serves", url: "https://www.researchgate.net/publication/399093765" },
        { label: "ITTF Statutes 2026: size of the table, the net and the ball", url: ITTF_STATUTES },
      ]}
      below={
        <>
          <Explain title="Three things to try">
            <p><strong>Take the spin out of a fast loop.</strong> Open “Fast topspin loop” and move the topspin to zero. The ball no longer lands on the table. Speed needs topspin.</p>
            <p><strong>Look at the bounce.</strong> A slow, high loop is faster after the bounce than before it. That is the “kick” that makes it difficult to block.</p>
            <p><strong>Turn topspin into backspin.</strong> Open “Backspin push” and compare the speed before and after the bounce. The table takes away part of the speed.</p>
            <p>To see which spins the serves use, read <Link to="/spins">the spin types</Link> and <Link to="/serves">the serve encyclopedia</Link>. The rubber also matters: <Link to="/equipment/guides">the equipment guides</Link> explain why.</p>
          </Explain>
          <Explain title="How the simulator works">
            <p>
              The tool calculates the path in steps of one millisecond. Three forces act on the ball: gravity, air resistance (drag coefficient {MODEL.drag}) and the lift of the spin. The lift
              coefficient grows with the ratio of surface speed to ball speed, up to {MODEL.liftMax} at a ratio of {MODEL.liftRatio}.
            </p>
            <p>At the bounce the ball keeps {MODEL.restitution * 100}% of its vertical speed. Friction (coefficient {MODEL.friction}) turns spin into speed, or speed into spin, until the ball rolls. The spin does not decrease in the air, because the flight is short.</p>
            <More to="/tools/reaction-test">See if you can react to a ball this fast</More>
          </Explain>
        </>
      }
    >
      <SpinSimulator />
    </ToolPage>
  );
}
