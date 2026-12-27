// The main table tennis events of 2027, picked by hand. Dates are from the ITTF and WTT calendars, the continental
// federations and the hosts. Update an event when the host or the date changes: the page and the .ics feed follow.

export const calendarChecked = "2026-12-27";
/** People subscribe to this address, so it has no year and does not change. */
export const CALENDAR_FEED = "/calendar/table-tennis.ics";

export const categories = {
  world: { label: "World titles", colour: "#b45309" },
  smash: { label: "Grand Smash", colour: "#7c3aed" },
  champions: { label: "Champions and Finals", colour: "#0369a1" },
  star: { label: "Star Contender", colour: "#0f766e" },
  continental: { label: "Continental", colour: "#be185d" },
} as const;
export type Category = keyof typeof categories;

export type TTEvent = {
  id: string;
  name: string;
  category: Category;
  /** First and last day, ISO dates. */
  start: string;
  end: string;
  city?: string;
  country?: string;
  /** Country code of the host, for the flag. */
  code?: string;
  venue?: string;
  source: string;
};

const ITTF = "https://www.ittf.com/2027-events-calendar/";
const WTT = "https://wttwebcmsprod.blob.core.windows.net/technicaldocuments/WTT%202027%20Calendar_20%20NOV.pdf";
const ETTU_ISTANBUL = "https://www.ettu.org/istanbul-awarded-2027-european-team-championships-stage-1-and-european-games-mixed-team-qualification-event/";
export const officialCalendars = [
  { label: "ITTF: 2027 events calendar", url: ITTF },
  { label: "World Table Tennis: 2027 calendar (PDF, 20 November 2026)", url: WTT },
];

export const events: TTEvent[] = [
  { id: "champions-shanghai", name: "WTT Champions Shanghai", category: "champions", start: "2027-01-19", end: "2027-01-24", city: "Shanghai", country: "China", code: "CN", venue: "Oriental Sports Center", source: "https://english.shanghai.gov.cn/en-Sports-ShanghaiSignatureEvents/20261222/d6da137dd3714ab48f573bbc655037dd.html" },
  { id: "asian-cup", name: "Asian Cup", category: "continental", start: "2027-01-27", end: "2027-01-31", city: "Nanning", country: "China", code: "CN", source: "https://www.sport.gov.cn/n14471/n14491/n14528/c30235743/content.html" },
  { id: "americas-cup", name: "Pan American Cup (ITTF-Americas Cup)", category: "continental", start: "2027-01-27", end: "2027-01-31", city: "San Francisco", country: "United States", code: "US", source: ITTF },
  { id: "europe-top-16", name: "Europe Top 16 Cup", category: "continental", start: "2027-01-28", end: "2027-01-31", city: "Montreux", country: "Switzerland", code: "CH", venue: "Salle Omnisports du Pierrier", source: "https://top16montreux.com/en/" },
  { id: "europe-teams-1", name: "European Team Championships, stage 1", category: "continental", start: "2027-02-03", end: "2027-02-07", city: "Istanbul", country: "Türkiye", code: "TR", venue: "Ata Sporları Merkezi", source: ETTU_ISTANBUL },
  { id: "singapore-smash", name: "Singapore Smash", category: "smash", start: "2027-02-18", end: "2027-02-28", city: "Singapore", country: "Singapore", code: "SG", venue: "OCBC Arena", source: "https://www.thekallang.com.sg/en/things-to-do/events/singapore-smash-2027.html" },
  { id: "champions-chongqing", name: "WTT Champions Chongqing", category: "champions", start: "2027-03-09", end: "2027-03-14", city: "Chongqing", country: "China", code: "CN", source: WTT },
  { id: "world-cup", name: "ITTF Men's and Women's World Cup", category: "world", start: "2027-03-29", end: "2027-04-04", city: "Montpellier", country: "France", code: "FR", venue: "Sud de France Arena", source: "https://www.fftt.com/informations-pratiques-coupe-du-monde-2027/" },
  { id: "doubles-world-cup", name: "ITTF Doubles World Cup", category: "world", start: "2027-04-19", end: "2027-04-25", city: "Macao", country: "China", code: "MO", source: WTT },
  { id: "world-championships", name: "World Championships Finals", category: "world", start: "2027-05-22", end: "2027-05-30", city: "Astana", country: "Kazakhstan", code: "KZ", venue: "Barys Arena", source: "https://timesca.com/astana-to-host-2027-world-table-tennis-championships/" },
  { id: "star-ljubljana", name: "WTT Star Contender Ljubljana", category: "star", start: "2027-06-08", end: "2027-06-13", city: "Ljubljana", country: "Slovenia", code: "SI", source: WTT },
  { id: "european-games", name: "European Games", category: "continental", start: "2027-06-16", end: "2027-06-22", city: "Istanbul", country: "Türkiye", code: "TR", source: ETTU_ISTANBUL },
  { id: "us-smash", name: "United States Smash", category: "smash", start: "2027-06-25", end: "2027-07-04", country: "United States", code: "US", source: WTT },
  { id: "star-brazil", name: "WTT Star Contender Brazil", category: "star", start: "2027-07-06", end: "2027-07-11", country: "Brazil", code: "BR", source: WTT },
  { id: "pan-american-games", name: "Pan American Games", category: "continental", start: "2027-07-24", end: "2027-07-31", city: "Lima", country: "Peru", code: "PE", venue: "Villa Deportiva Nacional", source: "https://www.lima2027.org.pe/images/calendario/calendario-deportivo-panam-lima-2027.pdf#page=4" },
  { id: "europe-smash", name: "Europe Smash", category: "smash", start: "2027-08-05", end: "2027-08-15", source: WTT },
  { id: "champions-astana", name: "WTT Champions Astana", category: "champions", start: "2027-08-24", end: "2027-08-29", city: "Astana", country: "Kazakhstan", code: "KZ", source: WTT },
  { id: "champions-japan", name: "WTT Champions Japan", category: "champions", start: "2027-08-31", end: "2027-09-05", country: "Japan", code: "JP", source: WTT },
  { id: "champions-asia", name: "WTT Champions Asia", category: "champions", start: "2027-09-14", end: "2027-09-19", source: WTT },
  { id: "china-smash", name: "China Smash", category: "smash", start: "2027-09-30", end: "2027-10-10", city: "Beijing", country: "China", code: "CN", source: WTT },
  { id: "africa-championships", name: "African Championships", category: "continental", start: "2027-10-16", end: "2027-10-24", city: "Algiers", country: "Algeria", code: "DZ", source: ITTF },
  { id: "americas-championships", name: "Pan American Championships (ITTF-Americas)", category: "continental", start: "2027-10-17", end: "2027-10-24", city: "San Juan", country: "Puerto Rico", code: "PR", source: ITTF },
  { id: "asian-championships", name: "Asian Championships", category: "continental", start: "2027-10-17", end: "2027-10-24", city: "Bangkok", country: "Thailand", code: "TH", source: ITTF },
  { id: "europe-teams-final", name: "European Team Championships, final stage", category: "continental", start: "2027-10-17", end: "2027-10-24", city: "Vila Nova de Gaia", country: "Portugal", code: "PT", source: "https://www.ettu.org/european-teams-championships/" },
  { id: "star-asia", name: "WTT Star Contender Asia", category: "star", start: "2027-10-26", end: "2027-10-31", source: WTT },
  { id: "champions-france", name: "WTT Champions France", category: "champions", start: "2027-11-02", end: "2027-11-07", country: "France", code: "FR", source: WTT },
  { id: "star-germany", name: "WTT Star Contender Germany", category: "star", start: "2027-11-09", end: "2027-11-14", country: "Germany", code: "DE", source: WTT },
  { id: "mixed-team-world-cup", name: "ITTF Mixed Team World Cup", category: "world", start: "2027-11-28", end: "2027-12-05", city: "Chengdu", country: "China", code: "CN", source: WTT },
  { id: "wtt-finals", name: "WTT Finals Hong Kong", category: "champions", start: "2027-12-07", end: "2027-12-12", city: "Hong Kong", country: "China", code: "HK", source: WTT },
  { id: "world-youth", name: "ITTF World Youth Championships", category: "world", start: "2027-12-12", end: "2027-12-19", city: "Asunción", country: "Paraguay", code: "PY", source: WTT },
];

const day = (iso: string) => new Date(`${iso}T00:00:00Z`);
const fmt = (iso: string, o: Intl.DateTimeFormatOptions) => day(iso).toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
/** "18–28 February", "25 June – 4 July" */
export function dateRange({ start, end }: Pick<TTEvent, "start" | "end">): string {
  const sameMonth = start.slice(0, 7) === end.slice(0, 7);
  return sameMonth ? `${fmt(start, { day: "numeric" })}–${fmt(end, { day: "numeric", month: "long" })}` : `${fmt(start, { day: "numeric", month: "long" })} – ${fmt(end, { day: "numeric", month: "long" })}`;
}
export const monthOf = (iso: string) => fmt(iso, { month: "long", year: "numeric" });
export const place = (e: TTEvent) => (e.city && e.country && e.city !== e.country ? `${e.city}, ${e.country}` : (e.city ?? e.country));
export const flag = (code?: string) => (code ? String.fromCodePoint(...[...code].map((c) => 127397 + c.charCodeAt(0))) : "🌍");

const compact = (iso: string) => iso.replaceAll("-", "");
const nextDay = (iso: string) => new Date(day(iso).getTime() + 86_400_000).toISOString().slice(0, 10);
const escape = (s: string) => s.replace(/[\\;,]/g, "\\$&").replaceAll("\n", "\\n");
/** Calendar files allow 75 bytes in a line. The rest goes to the next line after a space. */
function fold(line: string): string {
  const out: string[] = [];
  let current = "";
  let size = 0;
  for (const c of line) {
    const bytes = new TextEncoder().encode(c).length;
    if (size + bytes > 74) {
      out.push(current);
      current = "";
      size = 0;
    }
    current += c;
    size += bytes;
  }
  return [...out, current].join("\r\n ");
}

/** An iCalendar file with all-day events. The ids stay the same, so a subscribed calendar updates its entries. */
export function toIcs(list: TTEvent[], site: string): string {
  const stamp = `${compact(calendarChecked)}T000000Z`;
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//TT Tracker//Table tennis calendar//EN", "CALSCALE:GREGORIAN", "X-WR-CALNAME:Table tennis",
    "REFRESH-INTERVAL;VALUE=DURATION:P1D", "X-PUBLISHED-TTL:P1D",
    ...list.flatMap((e) => {
      const where = [e.venue, place(e)].filter(Boolean).join(", ");
      return [
        "BEGIN:VEVENT", `UID:${e.id}-${e.start.slice(0, 4)}@ttapp.smashyapps.com`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${compact(e.start)}`, `DTEND;VALUE=DATE:${compact(nextDay(e.end))}`,
        `SUMMARY:${escape(e.name)}`, ...(where ? [`LOCATION:${escape(where)}`] : []),
        `DESCRIPTION:${escape(`${e.city ? "" : "The host city is not announced yet. "}Dates can change. ${site}/calendar`)}`, `URL:${site}/calendar`, "TRANSP:TRANSPARENT", "END:VEVENT",
      ];
    }),
    "END:VCALENDAR",
  ];
  return `${lines.map(fold).join("\r\n")}\r\n`;
}
