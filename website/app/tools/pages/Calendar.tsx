import { CalendarPlus, Download, ExternalLink } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { formatDate } from "~/content/blog";
import { SITE_URL } from "~/content/site";
import { cn } from "~/lib/utils";
import { useMounted } from "~/serves/hooks/useMounted";
import { CALENDAR_FEED, calendarChecked, categories, type Category, dateRange, events, flag, monthOf, officialCalendars, place, toIcs, type TTEvent } from "../calendar";
import { More } from "../components/more";
import { Explain, ToolPage } from "../components/tool-page";
import { pillButton, primaryButton } from "../components/ui";
import { type FaqItem, toolMeta } from "../meta";
import { saveBlob, trackTool } from "../share";
import { toolByKey } from "../tools";

const tool = toolByKey.calendar;
const host = SITE_URL.replace("https://", "");
const byId = (id: string) => events.find((e) => e.id === id)!;
const when = (id: string) => `${dateRange(byId(id))} 2027`;

const faq: FaqItem[] = [
  { q: "When are the World Table Tennis Championships 2027?", a: `The World Championships Finals (singles and doubles) are on ${when("world-championships")} in Astana, Kazakhstan. The main hall is Barys Arena.` },
  { q: "When are the Grand Smash events in 2027?", a: `There are four: Singapore Smash (${when("singapore-smash")}), United States Smash (${when("us-smash")}), Europe Smash (${when("europe-smash")}) and China Smash (${when("china-smash")}). WTT has not announced the host cities of the United States Smash and the Europe Smash yet.` },
  { q: "Where is the Table Tennis World Cup 2027?", a: `The Men's and Women's World Cup is in Montpellier, France, on ${when("world-cup")}. The new Doubles World Cup is in Macao (${when("doubles-world-cup")}), and the Mixed Team World Cup is in Chengdu (${when("mixed-team-world-cup")}).` },
  { q: "When are the WTT Finals 2027?", a: `On ${when("wtt-finals")} in Hong Kong.` },
  { q: "How do I put the schedule in my calendar?", a: "Use “Subscribe” to add all events to Apple Calendar or Outlook, or use the button for Google Calendar. When a date changes and we update this page, your calendar updates too. You can also add one event." },
];

export const meta = () =>
  toolMeta(tool, {
    faq, app: false,
    // One list, because Google shows event results only for events with a page of their own.
    jsonLd: [{
      "@context": "https://schema.org", "@type": "ItemList", name: "Table tennis events 2027",
      itemListElement: events.map((e, i) => ({ "@type": "ListItem", position: i + 1, name: `${e.name}, ${dateRange(e)} 2027`, url: `${SITE_URL}/calendar#${e.id}` })),
    }],
  });

const DAY = 86_400_000;
/** Today as an ISO date in the visitor's own time zone. */
function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
const daysBetween = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / DAY);

function Row({ e, now }: { e: TTEvent; now: string | null }) {
  const past = now !== null && e.end < now;
  const live = now !== null && e.start <= now && now <= e.end;
  const where = place(e);
  return (
    <li id={e.id} className={cn("grid scroll-mt-24 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 px-4 py-3 sm:grid-cols-[10.5rem_minmax(0,1fr)_auto] sm:px-5", past && "opacity-60")}>
      <p className="col-span-full text-sm font-semibold tabular-nums sm:col-span-1"><time dateTime={e.start}>{dateRange(e)}</time>{live && <span className="ms-2 rounded-full bg-[#ba1a1a] px-2 py-0.5 text-xs text-white">Now</span>}</p>
      <div className="min-w-0">
        <h3 className="font-sans leading-snug font-semibold">{e.name}</h3>
        <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
          <span><span aria-hidden="true">{flag(e.code)}</span> {where ?? "Host not announced"}{where && !e.city && ", city not announced"}</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full ring-1 ring-white/30" style={{ background: categories[e.category].colour }} />{categories[e.category].label}</span>
          <a href={e.source} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">Source <ExternalLink className="size-3" /></a>
        </p>
      </div>
      <button type="button" aria-label={`Add ${e.name} to your calendar`} title="Add to your calendar" onClick={() => { trackTool(tool.key, "add_event"); saveBlob(new Blob([toIcs([e], SITE_URL)], { type: "text/calendar" }), `${e.id}-2027.ics`); }} className="flex size-11 cursor-pointer items-center justify-center rounded-full border bg-background text-primary outline-none hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring/60"><CalendarPlus className="size-5" /></button>
    </li>
  );
}

export default function CalendarPage() {
  const [category, setCategory] = useState<Category | "all">("all");
  const mounted = useMounted();
  const now = mounted ? today() : null;
  const shown = events.filter((e) => category === "all" || e.category === category);
  const months = [...new Set(shown.map((e) => monthOf(e.start)))];
  const next = now === null ? undefined : shown.find((e) => e.end >= now);
  const days = now && next ? daysBetween(now, next.start) : 0;
  const choices: [Category | "all", string][] = [["all", "All"], ...(Object.entries(categories) as [Category, { label: string }][]).map(([k, c]): [Category, string] => [k, c.label])];
  const track = (action: string) => () => trackTool(tool.key, action);
  return (
    <ToolPage
      title="WTT and table tennis calendar 2027"
      intro="The main events of the year with dates and places. Add all of them to your own calendar in one step."
      related={["tournament", "scoreboard", "reaction"]}
      faq={faq} checked={calendarChecked}
      sources={[...officialCalendars, { label: "ETTU: European Team Championships and European Games 2027", url: byId("europe-teams-1").source }, { label: "The Times of Central Asia: World Championships in Astana", url: byId("world-championships").source }]}
      below={
        <Explain title="What is not in this list">
          <p>The list has the world titles, the four Grand Smashes, the Champions and Star Contender events, and the main continental events. It does not have the WTT Contender, Feeder, youth and para events. The <a href={officialCalendars[0].url} target="_blank" rel="noopener noreferrer">ITTF calendar</a> has all of them.</p>
          <p>Follow the players on the way: <Link to="/players">profiles and results of the top 10</Link>, <Link to="/players/head-to-head">head-to-head records</Link> and <Link to="/equipment/pros">their blades and rubbers</Link>. Reports from the events are on <Link to="/blog">the blog</Link>.</p>
          <More to="/tools/tournament-generator">Make a tournament for your own club</More>
        </Explain>
      }
    >
      <div className="flex flex-wrap items-center gap-2">
        <a href={`webcal://${host}${CALENDAR_FEED}`} onClick={track("subscribe")} className={primaryButton}><CalendarPlus /> Subscribe</a>
        <a href={`https://calendar.google.com/calendar/render?cid=${encodeURIComponent(`webcal://${host}${CALENDAR_FEED}`)}`} target="_blank" rel="noopener noreferrer" onClick={track("google_calendar")} className={pillButton}>Google Calendar <ExternalLink /></a>
        <a href={CALENDAR_FEED} download onClick={track("download")} className={pillButton}><Download /> Download .ics</a>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">“Subscribe” opens Apple Calendar or Outlook. Changes of dates arrive there by themselves.</p>

      {next && now && (
        <p className="mt-6 rounded-3xl bg-brand-navy p-5 text-white sm:p-6">
          <span className="block text-sm text-white/75">{days > 0 ? "Next event" : "On now"}</span>
          <span className="mt-1 block font-display text-2xl font-extrabold tracking-tight sm:text-3xl">{next.name}</span>
          <span className="mt-1 block text-sm text-white/90">{flag(next.code)} {place(next) ?? "Host not announced"}, {dateRange(next)}{days > 0 && <strong className="ms-2 inline-block rounded-full bg-white px-2.5 py-0.5 text-[#0c1d38]">{days === 1 ? "tomorrow" : `in ${days} days`}</strong>}</span>
        </p>
      )}

      <div className="no-scrollbar -mx-4 mt-6 flex gap-1.5 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Type of event">
        {choices.map(([key, label]) => (
          <button key={key} type="button" aria-pressed={category === key} onClick={() => setCategory(key)} className={cn("min-h-11 shrink-0 cursor-pointer rounded-full border px-4 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/60", category === key ? "border-primary bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground")}>{label}</button>
        ))}
      </div>
      <div className="mt-5 grid gap-6">
        {months.map((m) => (
          <section key={m}>
            <h2 className="mb-2 text-lg font-bold tracking-tight">{m}</h2>
            <ul className="divide-y rounded-3xl border bg-card">{shown.filter((e) => monthOf(e.start) === m).map((e) => <Row key={e.id} e={e} now={now} />)}</ul>
          </section>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted-foreground">Dates checked on {formatDate(calendarChecked)}. This is not an official calendar, and organisers can change dates. Check before you buy tickets or travel.</p>
    </ToolPage>
  );
}
