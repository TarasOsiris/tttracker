import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";
import { blogLocales } from "./content/blog.server";
import { defaultLocale, type Locale, locales } from "./i18n/config";

// Serve encyclopedia (migrated from TT Serves): same paths as the old site, so its URLs redirect 1:1.
const servesPages: [path: string, file: string][] = [
  ["serves", "ServeExplorer"],
  ["serves/:serveId", "ServeDetail"],
  ["motions", "MotionList"],
  ["motions/:motionId", "MotionDetail"],
  ["spins", "SpinEncyclopedia"],
  ["rules", "Rules"],
  ["quiz", "Quiz"],
  ["about", "About"],
];

const equipmentPages: [path: string, file: string][] = [
  ["equipment", "Hub"],
  ["equipment/blades", "BladeExplorer"],
  ["equipment/blades/:bladeId", "BladeDetail"],
  ["equipment/rubbers", "RubberExplorer"],
  ["equipment/rubbers/:rubberId", "RubberDetail"],
  ["equipment/brands/:brandId", "BrandDetail"],
  ["equipment/compare", "Compare"],
  ["equipment/compare/:slug", "Versus"],
  ["equipment/pro-match", "ProMatch"],
  ["equipment/pros", "Pros"],
  ["equipment/pros/:playerId", "PlayerDetail"],
  ["equipment/guides", "Guides"],
  ["equipment/guides/:slug", "Guide"],
  ["equipment/glossary", "Glossary"],
];

// Free tools: component name in tools/pages, and in tools/embed for the ones that other sites can show in a frame.
const toolPages: [path: string, file: string][] = [
  ["tools", "Hub"],
  ["tools/tournament-generator", "Tournament"],
  ["tools/scoreboard", "Scoreboard"],
  ["tools/spin-simulator", "SpinSimulator"],
  ["tools/rating-calculator", "RatingCalculator"],
  ["tools/score-sheet", "ScoreSheet"],
  ["tools/room-size", "RoomSize"],
  ["tools/racket-weight-calculator", "RacketWeight"],
  ["tools/reaction-test", "ReactionTest"],
  ["calendar", "Calendar"],
];
const embedPages: [path: string, file: string][] = [
  ["embed/spin-simulator", "SpinSimulator"],
  ["embed/rating-calculator", "RatingCalculator"],
  ["embed/room-size", "RoomSize"],
  ["embed/racket-weight-calculator", "RacketWeight"],
];

// English lives at the root; every other locale gets a /{code} prefix with the same route modules.
function localeRoutes(l: Locale) {
  const en = l === defaultLocale;
  const prefix = en ? "" : `${l}/`;
  const id = (name: string) => (en ? {} : { id: `${l}/${name}` });
  return [
    en ? index("routes/home.tsx") : route(l, "routes/home.tsx", id("home")),
    route(`${prefix}drills`, "routes/drills.tsx", id("drills")),
    route(`${prefix}drills/:slug`, "routes/drill.tsx", id("drill")),
    // Only languages with translated posts have a blog; the rest link to the English one.
    ...(blogLocales.includes(l)
      ? [route(`${prefix}blog`, "routes/blog.tsx", id("blog")), route(`${prefix}blog/:slug`, "routes/blog-post.tsx", id("blog-post"))]
      : []),
    route(`${prefix}privacy`, "routes/privacy.tsx", id("privacy")),
    route(`${prefix}terms`, "routes/terms.tsx", id("terms")),
    route(`${prefix}support`, "routes/support.tsx", id("support")),
    layout(
      "routes/serves-layout.tsx",
      id("serves-layout"),
      servesPages.map(([path, file]) => route(`${prefix}${path}`, `serves/pages/${file}.tsx`, id(file))),
    ),
  ];
}

export default [
  ...locales.flatMap(localeRoutes),
  // Equipment encyclopedia, English only for now.
  layout(
    "routes/equipment-layout.tsx",
    equipmentPages.map(([path, file]) => route(path, `equipment/pages/${file}.tsx`)),
  ),
  route("equipment/img/:kind/:file", "equipment/pages/Illustration.ts"),
  // Free tools and the calendar, English only.
  layout(
    "routes/tools-layout.tsx",
    toolPages.map(([path, file]) => route(path, `tools/pages/${file}.tsx`)),
  ),
  ...embedPages.map(([path, file]) => route(path, `tools/embed/${file}.tsx`)),
  route("calendar/table-tennis.ics", "tools/pages/CalendarFile.ts"),
  route("players", "routes/players.tsx"),
  route("players/head-to-head", "routes/head-to-head.tsx"),
  route("players/head-to-head/:pair", "routes/head-to-head-pair.tsx"),
  route("players/:playerId", "routes/player-profile.tsx"),
  route("changelog", "routes/changelog.tsx"),
  // Becomes the static 404.html at build time; not a page of its own.
  route("404", "routes/not-found.tsx"),
] satisfies RouteConfig;
