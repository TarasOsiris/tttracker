import { Link } from "react-router";
import { Explain, FactTable, ToolPage } from "../components/tool-page";
import { feetInches, ITTF_STATUTES, levels } from "../engine/room";
import { type FaqItem, toolMeta } from "../meta";
import { toolByKey } from "../tools";
import { RoomSize } from "../widgets/RoomSize";

const tool = toolByKey.room;

const faq: FaqItem[] = [
  { q: "What is the size of a ping pong table?", a: "A full-size table is 2.74 m long, 1.525 m wide and 76 cm high. That is 9 ft by 5 ft, and 30 inches high. The net is 15.25 cm (6 inches) high." },
  { q: "How much space do I need around the table?", a: "Table Tennis England recommends an area of at least 8 × 4 m for recreation and practice. That leaves about 2.6 m behind each end and 1.2 m beside each side. At home you can play with less, but you cannot move back for a deep ball." },
  { q: "What ceiling height do I need?", a: "Table Tennis England recommends 3 m for recreation, practice and local league matches, and 4 m for national open tournaments. World title events need 5 m." },
  { q: "Is a ping pong table the same size as a table tennis table?", a: "Yes. Ping pong and table tennis are two names for one sport, and the table has one official size. Tables sold as “mini” or “midsize” are smaller." },
];

export const meta = () => toolMeta(tool, { faq });

const facts: [string, string, string][] = [
  ["Length", "2.74 m", "9 ft"], ["Width", "1.525 m", "5 ft"], ["Height of the surface", "76 cm", "30 in"], ["Height of the net", "15.25 cm", "6 in"],
  ["Net beyond each side line", "15.25 cm", "6 in"], ["Side and end lines", "2 cm wide", "¾ in"], ["Centre line", "3 mm wide", "⅛ in"],
];
const ft = (m: number) => feetInches(m).replace(" 0″", "");

export default function RoomSizePage() {
  return (
    <ToolPage
      title="Ping pong table size and room size"
      intro="Will a table fit in your garage, basement or club room? Enter the room and see the table to scale."
      related={["scoreboard", "tournament", "weight"]}
      faq={faq} checked="2026-12-27"
      sources={[
        { label: "ITTF Statutes 2026: table (2.1), net (2.2) and playing space (3.2.3.1)", url: ITTF_STATUTES },
        { label: "Table Tennis England: playing grades and space requirements", url: levels[0].source },
      ]}
      below={
        <>
          <section>
            <h2 className="text-2xl font-extrabold tracking-tight">Table tennis table dimensions</h2>
            <div className="mt-4 grid gap-6 lg:grid-cols-2">
              <FactTable head={["Part", "Metric", "Imperial"]} rows={facts} />
              <FactTable
                head={["Playing area for one table", "Length × width, height"]}
                rows={levels.map((l) => [
                  <>{l.name}<span className="block text-xs font-normal text-muted-foreground">{l.by}</span></>,
                  <>{l.length} × {l.width} m, {l.height} m<span className="block text-xs text-muted-foreground">{ft(l.length)} × {ft(l.width)}, {ft(l.height)}</span></>,
                ])}
              />
            </div>
          </section>
          <Explain title="Before you buy a table">
            <p>Measure the free floor, not the walls. Doors, radiators and shelves take space from the player. The end of the table needs more space than the side, because players move back for fast balls.</p>
            <p>If the room is small, look for a table that folds up on one side. You can then practise alone against the raised half. Serves need no partner and little space: <Link to="/serves">choose one to learn</Link>.</p>
          </Explain>
        </>
      }
    >
      <RoomSize />
    </ToolPage>
  );
}
