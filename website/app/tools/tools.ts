// The free tools: one entry per page. The hub, menus, related links, share cards and sitemap all read this list.

export const toolKeys = ["tournament", "scoreboard", "spin", "rating", "scoreSheet", "room", "weight", "reaction", "calendar"] as const;
export type ToolKey = (typeof toolKeys)[number];

export type Tool = {
  key: ToolKey;
  path: string;
  name: string;
  emoji: string;
  /** One line for cards. */
  hint: string;
  seoTitle: string;
  description: string;
  /** A small version other sites can show in a frame, at /embed/<slug>. */
  embed?: { height: number };
};

export const tools: Tool[] = [
  {
    key: "tournament", path: "/tools/tournament-generator", name: "Tournament generator", emoji: "🏆",
    hint: "Round robin, groups or a knockout bracket, with live tables.",
    seoTitle: "Table Tennis Tournament Generator: Bracket & Round Robin",
    description: "Free ping pong tournament generator. Paste the names, get a bracket, round robin or groups, enter scores and share the tables with a link. No sign-up.",
  },
  {
    key: "scoreboard", path: "/tools/scoreboard", name: "Online scoreboard", emoji: "🔢",
    hint: "Tap to score. It shows the server, in singles and doubles.",
    seoTitle: "Table Tennis Scoreboard Online: Free Ping Pong Score Keeper",
    description: "Free online table tennis scoreboard for phone, tablet or TV. Tap or use the keyboard. It tracks serves, doubles order, deuce, ends and games, and can speak the score.",
  },
  {
    key: "spin", path: "/tools/spin-simulator", name: "Spin simulator", emoji: "🌀",
    hint: "Change speed, spin and angle, and watch the ball curve.",
    seoTitle: "Table Tennis Spin Simulator: See How Spin Bends the Ball",
    description: "Interactive table tennis spin simulator. Set speed, topspin, backspin and sidespin, then compare the flight and the bounce with a ball that has no spin.",
    embed: { height: 640 },
  },
  {
    key: "rating", path: "/tools/rating-calculator", name: "Rating calculator", emoji: "📈",
    hint: "USATT points and German TTR, for one match or an event.",
    seoTitle: "Table Tennis Rating Calculator: USATT Points and TTR",
    description: "Calculate your USATT rating change or your German TTR (TTR-Rechner) after a match or a tournament, and see your chance to win against any rating.",
    embed: { height: 620 },
  },
  {
    key: "scoreSheet", path: "/tools/score-sheet", name: "Printable score sheets", emoji: "📝",
    hint: "Singles, doubles and team sheets as PDF, or with your names.",
    seoTitle: "Table Tennis Score Sheet PDF: 11 Points, Singles & Doubles",
    description: "Free printable table tennis score sheets. Download a PDF for singles, doubles or 21 points, or add your names and match length and print your own sheet.",
  },
  {
    key: "room", path: "/tools/room-size", name: "Table and room size", emoji: "📐",
    hint: "See if a table fits in your room, drawn to scale.",
    seoTitle: "Ping Pong Table Size and Room Size Calculator (ft and m)",
    description: "Will a ping pong table fit in your room? Enter the room size in feet or metres, see the table to scale and the free space on each side, and what level it allows.",
    embed: { height: 720 },
  },
  {
    key: "weight", path: "/tools/racket-weight-calculator", name: "Racket weight calculator", emoji: "⚖️",
    hint: "Estimate a complete racket before you buy the parts.",
    seoTitle: "Table Tennis Racket Weight Calculator: Blade + Rubbers",
    description: "Estimate the weight of a complete table tennis racket from the blade, both rubbers and the glue. Includes catalog weights for blades and measured rubber weights.",
    embed: { height: 620 },
  },
  {
    key: "reaction", path: "/tools/reaction-test", name: "Reaction test", emoji: "⚡",
    hint: "Is your reaction time fast enough for a smash?",
    seoTitle: "Table Tennis Reaction Time Test: Can You Return a Smash?",
    description: "Test your reaction time with a ball that goes to your forehand or backhand. Compare it with the time that a drive or a smash needs to cross the table.",
  },
  {
    key: "calendar", path: "/calendar", name: "WTT calendar 2027", emoji: "📅",
    hint: "Dates of the 2027 events, for your own calendar app.",
    seoTitle: "WTT Calendar 2027: Table Tennis Schedule and Dates",
    description: "World Table Tennis schedule for 2027: Grand Smashes, Champions, Star Contenders, World Championships and more. Add the dates to your calendar app.",
  },
];

export const toolByKey = Object.fromEntries(tools.map((t) => [t.key, t])) as Record<ToolKey, Tool>;
export const slugOf = (tool: Tool) => tool.path.split("/").at(-1)!;
export const embedPath = (tool: Tool) => `/embed/${slugOf(tool)}`;
