import type { Drill, SessionType } from "~/content/drills";
import type { BlogTopic } from "~/content/blog";
import type { ToolKey } from "~/tools/tools";

export type FeatureIcon = "sessions" | "matches" | "analytics" | "calendar" | "widgets" | "simple";
type QA = { q: string; a: string };

export type Messages = {
  meta: { homeTitle: string; homeDescription: string; drillsTitle: string; drillsDescription: string };
  nav: {
    /** Header menu groups: the app's own pages, and the free learning content. */
    app: string;
    learn: string;
    features: string;
    howItWorks: string;
    serves: string;
    drills: string;
    equipment: string;
    players: string;
    blog: string;
    tools: string;
    faq: string;
    pricing: string;
    getApp: string;
    openMenu: string;
    menu: string;
    toggleTheme: string;
    skipToContent: string;
    language: string;
  };
  /** One-line descriptions under each header menu item. */
  navHints: {
    features: string;
    howItWorks: string;
    faq: string;
    pricing: string;
    serves: string;
    drills: string;
    equipment: string;
    players: string;
    blog: string;
    tools: string;
  };
  store: { appStore: string; googlePlay: string };
  hero: {
    badge: string;
    titleLead: string;
    titleHighlight: string;
    subtitleBefore: string;
    subtitleStrong: string;
    subtitleAfter: string;
    trustPoints: string[];
  };
  mockup: {
    /** Hint under the hero phone that it can be used. */
    tryIt: string;
    weekdays: string[];
    today: string;
    yesterday: string;
    tomorrow: string;
    noSessions: string;
    /** "{n} min" */
    minutes: string;
    /** "{n} h" */
    hours: string;
    addSession: string;
    save: string;
    cancel: string;
    duration: string;
    sessionType: string;
    intensity: string;
    summary: string;
    totalSessions: string;
    totalTime: string;
    winLoss: string;
    heatmapTitle: string;
    weeklyTraining: string;
    /** A technique note, then a match note. */
    notes: string[];
    /** Sessions, Analytics */
    tabs: string[];
    heatmapLabel: string;
    heatmapStat: string;
    heatmapHours: string;
    winRate: string;
  };
  sessionTypes: Record<SessionType | "tournament" | "other", string>;
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    sessionTypesTitle: string;
    items: { icon: FeatureIcon; title: string; body: string; bullets: string[] }[];
    /** Apple Health / Health Connect linking, announced ahead of its release under `badge`. */
    health: { badge: string; title: string; body: string; bullets: string[] };
  };
  steps: { eyebrow: string; title: string; items: { title: string; body: string }[] };
  screenshots: {
    eyebrow: string;
    title: string;
    subtitle: string;
    previous: string;
    next: string;
    previousOne: string;
    nextOne: string;
    enlarge: string;
    alts: string[];
  };
  drillsTeaser: { eyebrow: string; title: string; subtitle: string; browseAll: string };
  /** Home page section that points at the equipment encyclopedia, player pages and blog. */
  discover: {
    eyebrow: string;
    title: string;
    subtitle: string;
    setups: string;
    allSetups: string;
    blade: string;
    forehand: string;
    backhand: string;
    /** Mark on a blade or rubber that was seen only in photos or video. Keep it short: it sits next to the slot name. */
    unverified: string;
    /** Explains that mark in a sentence under the cards. */
    unverifiedNote: string;
    news: string;
    allNews: string;
    blades: string;
    rubbers: string;
    compare: string;
    proMatch: string;
    headToHead: string;
    tools: string;
    allTools: string;
    /** Names of the free tools, by the key in app/tools/tools.ts. */
    toolNames: Record<ToolKey, string>;
    /** Badge on links to English-only pages, shown in the other languages. */
    inEnglish: string;
  };
  servesTeaser: { eyebrow: string; title: string; subtitle: string; cta: string };
  /**
   * Free vs Pro. The Pro tagline and benefits are the app's own strings (pro_banner_tagline, pro_benefit_* in
   * androidApp/src/main/res), so keep them in step with the paywall. No price: the stores show it per country.
   */
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    freeTitle: string;
    freeTagline: string;
    freeItems: string[];
    proTitle: string;
    proTagline: string;
    proItems: { title: string; detail: string }[];
    oneTime: string;
    priceNote: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: QA[];
    /** One line under the FAQ pointing to our app for the sibling sport: `text` holds {link}, `link` is its label. */
    alsoPlay: { text: string; link: string };
  };
  cta: {
    homeTitle: string;
    homeSubtitle: string;
    drillsTitle: string;
    drillsSubtitle: string;
    drillTitle: string;
    drillSubtitle: string;
    servesTitle: string;
    servesSubtitle: string;
    blogTitle: string;
    blogSubtitle: string;
    /** One line beside the store buttons in the middle of a blog post. */
    blogInline: string;
  };
  footer: {
    tagline: string;
    product: string;
    download: string;
    company: string;
    contact: string;
    privacy: string;
    terms: string;
    encyclopedia: string;
    allServes: string;
    motions: string;
    spins: string;
    rules: string;
    quiz: string;
    about: string;
    language: string;
    legal: string;
    blog: string;
    support: string;
    /** Link to the English-only changelog. */
    changelog: string;
    /** "More apps from us": the heading and a short descriptor per app (`moreApps` in content/site.ts). */
    moreApps: { title: string; sibling: string; routines: string; captionsBro: string; screenshotBro: string; menagerie: string; comingSoon: string; allApps: string };
  };
  blog: {
    title: string;
    description: string;
    readMinutes: string;
    sources: string;
    moreFromBlog: string;
    breadcrumb: string;
    /** Heading of the takeaways box under a post's intro. */
    inShort: string;
    /** Heading over the English posts listed on a translated blog index. */
    moreInEnglish: string;
    /** Heading over the setup cards of the players a post mentions. */
    playersInStory: string;
    playersInNews: string;
    /** The filters on the blog index. "All posts" is `discover.allNews`. */
    filters: {
      /** Accessible name of the topic buttons. */
      topic: string;
      topics: Record<BlogTopic, string>;
      player: string;
      allPlayers: string;
      /** Has {n}; a "noun: number" form, so that it needs no plurals. */
      postCount: string;
      noPosts: string;
      clear: string;
      showMore: string;
    };
    /** Link under those cards. */
    viewProfile: string;
  };
  legal: {
    lastUpdated: string;
  };
  /** Analytics cookie banner (Google Consent Mode) and the footer link that reopens it. */
  consent: { label: string; text: string; accept: string; reject: string; settings: string };
  /** /support. Bodies may hold [label](/path) links; `emailButton` has an {email} placeholder. */
  support: {
    title: string;
    metaTitle: string;
    description: string;
    intro: string;
    emailTitle: string;
    emailBody: string;
    emailButton: string;
    restoreTitle: string;
    restoreBody: string;
    refundTitle: string;
    refundBody: string;
    dataTitle: string;
    dataBody: string;
    faqTitle: string;
  };
  drillsPage: {
    eyebrow: string;
    title: string;
    intro: string;
    back: string;
    minutes: string;
    minutesLong: string;
    drillCount: string;
    print: string;
    tipsTitle: string;
    faqTitle: string;
    moreTitle: string;
    progressDone: string;
    progressLeft: string;
    complete: string;
    reset: string;
    levels: Record<Drill["level"], string>;
  };
  errors: {
    notFoundTitle: string;
    notFoundBody: string;
    errorTitle: string;
    errorBody: string;
    backHome: string;
    drillNotFound: string;
  };
  drills: Drill[];
};

export type DrillSummary = Pick<Drill, "slug" | "emoji" | "title" | "short" | "level"> & {
  minutes: number;
  count: number;
};
