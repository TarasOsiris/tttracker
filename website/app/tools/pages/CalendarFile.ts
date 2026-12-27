import { SITE_URL } from "~/content/site";
import { events, toIcs } from "../calendar";

/** `CALENDAR_FEED`, prerendered as a static file. */
export const loader = () => new Response(toIcs(events, SITE_URL), { headers: { "Content-Type": "text/calendar; charset=utf-8" } });
