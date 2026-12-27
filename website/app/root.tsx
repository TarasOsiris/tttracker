import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  type ShouldRevalidateFunctionArgs,
  useLocation,
  useRouteLoaderData,
} from "react-router";
import type { Route } from "./+types/root";
import poppinsLatin400 from "@fontsource/poppins/files/poppins-latin-400-normal.woff2?url";
import appleTouchIcon from "~/assets/icon/apple-touch-icon.png";
import favicon16 from "~/assets/icon/favicon-16x16.png?no-inline";
import favicon32 from "~/assets/icon/favicon-32x32.png?no-inline";
import { STATE_MARK } from "~/tools/state-mark";
import { CONSENT_KEY, ConsentBanner } from "~/components/site/consent-banner";
import { SiteFooter } from "~/components/site/footer";
import { SiteHeader } from "~/components/site/header";
import { buttonVariants } from "~/components/ui/button";
import { blogLocales } from "~/content/blog.server";
import { APP_STORE_ID, SITE_URL } from "~/content/site";
import { localeFromPath, localeInfo, localizePath } from "~/i18n/config";
import { uiMessages } from "~/i18n/messages.server";
import "./app.css";

const GA_ID = "G-XPDY4TC15W";

// Runs before paint so a saved dark theme never flashes. Light is the default.
const themeScript = `(function(){try{document.documentElement.classList.toggle("dark",localStorage.getItem("theme")==="dark")}catch(e){}})()`;
// In a frame on another site, the site chooses the colours: /embed/spin-simulator?theme=dark.
const embedThemeScript = `document.documentElement.classList.toggle("dark",/[?&]theme=dark/.test(location.search))`;

// A shared tool link holds the state after "#", with names that a visitor typed. This runs before analytics, which
// reads the address: it takes the state out of the address and keeps it in the tab. The history entry gets only the key,
// in "usr", the part that React Router keeps. An entry without "key" loses its state in the ScrollRestoration script.
// A link pasted into an open page fires "popstate". This listener is the first one, so analytics and the router get the
// clean address. See app/tools/components/live-tool.tsx.
const toolStateScript = `(function(){function take(){var h=location.hash;if(h.indexOf("#${STATE_MARK}")!==0)return;var r=Date.now().toString(36)+Math.random().toString(36).slice(2),k="shared:"+r;(window.__toolLinks=window.__toolLinks||{})[k]=h;try{sessionStorage.setItem(k,h)}catch(e){}var s=history.state||{};history.replaceState(Object.assign({key:r},s,{usr:Object.assign({},s.usr,{toolLink:k})}),"",location.pathname+location.search)}take();addEventListener("popstate",take)})()`;

const ICON_VERSION = 3;

// Google Consent Mode v2, before GA's config: analytics cookies wait for consent in the EEA, the UK and Switzerland
// (Google resolves the region from the IP), and are on elsewhere; the site has no ads, so ad signals stay off
// everywhere. A choice made in the consent banner is re-applied on every page load.
const CONSENT_REGIONS = [
  ...["AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT"],
  ...["NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH"],
];
const deniedAds = "ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'";
const gaScript =
  `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}` +
  `gtag('consent','default',{analytics_storage:'granted',${deniedAds}});` +
  `gtag('consent','default',{analytics_storage:'denied',${deniedAds},region:${JSON.stringify(CONSENT_REGIONS)}});` +
  `try{var c=localStorage.getItem('${CONSENT_KEY}');if(c==='granted'||c==='denied')gtag('consent','update',{analytics_storage:c})}catch(e){}` +
  `gtag('js',new Date());gtag('config','${GA_ID}');`;

export const links: Route.LinksFunction = () => [
  // Body text's font (app.css), so the first paint doesn't wait for the stylesheet to discover it.
  { rel: "preload", href: poppinsLatin400, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
  // The PNGs are imported so their URLs carry a content hash; files that must keep a fixed path take
  // ICON_VERSION instead. Bump it whenever public/favicon.ico or the manifest icons change.
  { rel: "icon", href: `/favicon.ico?v=${ICON_VERSION}`, sizes: "any" },
  { rel: "icon", type: "image/png", sizes: "32x32", href: favicon32 },
  { rel: "icon", type: "image/png", sizes: "16x16", href: favicon16 },
  { rel: "apple-touch-icon", sizes: "180x180", href: appleTouchIcon },
  { rel: "manifest", href: `/site.webmanifest?v=${ICON_VERSION}` },
];

// Runs at build time for every prerendered path; only that locale's UI strings reach the page.
export function loader({ request }: Route.LoaderArgs) {
  const locale = localeFromPath(new URL(request.url).pathname);
  // Languages with a blog index of their own; the others link to the English blog.
  return { locale, t: uiMessages(locale), blogLocales };
}

// The root route has no URL params, so by default its strings would stay in the old language after a
// client-side switch from /es/... to /de/.... Nothing else changes them, so a filter in the URL loads no data.
export function shouldRevalidate({ currentUrl, nextUrl }: ShouldRevalidateFunctionArgs) {
  return localeFromPath(currentUrl.pathname) !== localeFromPath(nextUrl.pathname);
}

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const locale = localeFromPath(pathname);
  const data = useRouteLoaderData<typeof loader>("root");
  // A tool in a frame on another site: no menus, no banner and no analytics.
  const embed = pathname.startsWith("/embed/");
  const chrome = data && !embed;
  return (
    <html lang={localeInfo[locale].hreflang} dir={localeInfo[locale].dir ?? "ltr"} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#415f91" />
        {/* Safari's Smart App Banner: a native "Get" bar for the App Store listing on iPhone and iPad. When the app
            is installed, "Open" hands it this page's URL as the app-argument. */}
        <meta name="apple-itunes-app" content={`app-id=${APP_STORE_ID}, app-argument=${SITE_URL}${pathname === "/" ? "" : pathname}`} />
        <script dangerouslySetInnerHTML={{ __html: embed ? embedThemeScript : themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: toolStateScript }} />
        {!embed && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
            <script dangerouslySetInnerHTML={{ __html: gaScript }} />
          </>
        )}
        <Meta />
        <Links />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:start-3 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2"
        >
          {data?.t.nav.skipToContent ?? "Skip to content"}
        </a>
        {chrome && <SiteHeader />}
        <main id="main">{children}</main>
        {chrome && <SiteFooter />}
        {chrome && <ConsentBanner />}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function HydrateFallback() {
  return <div className="min-h-screen" />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const locale = localeFromPath(useLocation().pathname);
  const t = useRouteLoaderData<typeof loader>("root")?.t.errors;
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 pt-24 text-center">
      <p className="text-6xl">🏓</p>
      <h1 className="mt-6 text-3xl font-extrabold tracking-tight">
        {notFound ? (t?.notFoundTitle ?? "That ball went off the table") : (t?.errorTitle ?? "Something went wrong")}
      </h1>
      <p className="mt-3 text-muted-foreground">
        {notFound ? (t?.notFoundBody ?? "We couldn't find that page.") : (t?.errorBody ?? "Please try again in a moment.")}
      </p>
      <a href={localizePath(locale, "/")} className={buttonVariants({ className: "mt-8 rounded-full" })}>
        {t?.backHome ?? "Back to home"}
      </a>
    </section>
  );
}
