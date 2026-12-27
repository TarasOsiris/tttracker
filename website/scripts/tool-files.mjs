// Makes the static files of the free tools from the built site:
//   public/tools/*.pdf      the score sheets that the page offers as PDF
//   public/og/tools/*.jpg   the 1200x630 share images, one for each tool
// Run after `npm run build` when a tool, its name or its hint changes. It needs a Chromium and Playwright:
//   npm i --no-save playwright-core && CHROME=/path/to/chrome node scripts/tool-files.mjs
import { spawn, execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright-core";

process.chdir(join(import.meta.dirname, ".."));
const PORT = 4794;
const BASE = `http://localhost:${PORT}`;

const temp = mkdtempSync(join(tmpdir(), "tool-files-"));
const entry = `export { sheetFiles, packSheet } from "./app/tools/widgets/ScoreSheet"; export { stateHash } from "./app/tools/share"; export { tools, slugOf } from "./app/tools/tools";`;
writeFileSync(join(temp, "tools.mjs"), execFileSync("npx", ["esbuild", "--bundle", "--platform=node", "--format=esm", "--jsx=automatic", "--loader=ts", "--banner:js=import{createRequire}from'node:module';const require=createRequire(import.meta.url);"], { input: entry, maxBuffer: 1e8 }));
const { sheetFiles, packSheet, stateHash, tools, slugOf } = await import(join(temp, "tools.mjs"));

const server = spawn("npx", ["serve", "build/client", "-l", String(PORT)], { stdio: "ignore", detached: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME });

async function open(path, viewport) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 2 });
  await page.route(/googletagmanager|google-analytics/, (route) => route.abort());
  await page.goto(BASE + path);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  return page;
}

/** What the share image shows of each tool. `box` is the part of the page, `prepare` puts the tool in a good state. */
const shots = {
  tournament: {
    width: 720,
    padding: 18,
    prepare: async (page) => {
      await page.getByRole("button", { name: "Use example names" }).click();
      await page.getByRole("button", { name: "Knockout", exact: true }).click();
      await page.getByRole("button", { name: "Make the schedule" }).click();
    },
    box: (page) => page.locator("main section, main div.rounded-3xl").filter({ hasText: /final/i }).first(),
  },
  scoreboard: {
    width: 900,
    prepare: async (page) => {
      await page.getByRole("button", { name: "Start the match" }).click();
      for (const key of "RLLRLRRLLRRLRLLRLL") await page.keyboard.press(key === "L" ? "ArrowLeft" : "ArrowRight");
    },
    box: (page) => page.locator("main div.rounded-3xl").first(),
  },
  spin: { width: 1100, padding: 18, prepare: (page) => page.getByRole("button", { name: "Loop with sidespin" }).click(), box: (page) => page.locator("main div.relative:has(> svg)").first().locator("..") },
  rating: { width: 640, box: (page) => page.locator("main div.rounded-3xl").first() },
  scoreSheet: { width: 1280, box: (page) => page.locator(".score-sheet").first() },
  room: { width: 640, box: (page) => page.locator("main svg[role=img]").first().locator("..") },
  weight: { width: 640, box: (page) => page.locator("main div.rounded-3xl").filter({ hasText: "Complete racket" }).last() },
  reaction: { width: 640, box: (page) => page.locator("main button, main div.rounded-3xl").filter({ hasText: "Start: 5 balls" }).first() },
  calendar: { width: 640, box: (page) => page.locator("main ul").filter({ hasText: "Asian Cup" }).last() },
};

const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");
async function shareImage(file, { title, hint, emoji, picture, padding = 0 }) {
  // The page has the fonts and the logo of the site.
  const page = await open("/tools", { width: 1200, height: 630 });
  await page.evaluate(({ title, hint, emoji, picture, padding }) => {
    document.documentElement.classList.remove("dark");
    document.body.innerHTML = `<div style="position:fixed;inset:0;background:linear-gradient(120deg,#16325c,#0c1d38);color:#fff;font-family:Poppins,sans-serif">
      <div style="position:absolute;left:64px;top:0;bottom:0;width:${picture ? 480 : 1070}px;display:flex;flex-direction:column;justify-content:center">
        <div style="font-size:64px;line-height:1">${emoji}</div>
        <div style="margin-top:24px;font:800 58px/1.08 'Montserrat Variable',sans-serif;letter-spacing:-.02em">${title}</div>
        <div style="margin-top:22px;font-size:27px;line-height:1.4;color:#d6e3ff">${hint}</div>
        <div style="margin-top:34px;display:flex;align-items:center;gap:14px;font-size:22px;font-weight:600"><img src="/apple-touch-icon.png" style="width:44px;height:44px;border-radius:11px">ttapp.smashyapps.com</div>
      </div>
      ${picture ? `<div style="position:absolute;left:592px;top:52px;bottom:52px;right:0;display:flex;align-items:center"><img src="${picture}" style="box-sizing:border-box;padding:${padding}px;background:#fafaff;width:560px;max-height:526px;object-fit:cover;object-position:top;border-radius:26px;box-shadow:0 24px 60px #0008"></div>` : ""}
    </div>`;
  }, { title: escape(title), hint: escape(hint), emoji, picture, padding });
  await page.waitForTimeout(400);
  await page.screenshot({ path: file, type: "jpeg", quality: 84, scale: "css" });
  await page.close();
  console.log(file);
}

try {
  mkdirSync("public/tools", { recursive: true });
  mkdirSync("public/og/tools", { recursive: true });
  for (let i = 0; !(await fetch(BASE).then((r) => r.ok, () => false)); i++) {
    if (i > 50) throw new Error("The server did not start");
    await new Promise((done) => setTimeout(done, 200));
  }
  await Promise.all([
    ...sheetFiles.map(async ({ file, sheet }) => {
      const page = await open(`/tools/score-sheet${stateHash(packSheet(sheet))}`, { width: 1000, height: 1200 });
      await page.pdf({ path: `public/tools/${file}`, format: "A4", preferCSSPageSize: true });
      await page.close();
      console.log(`public/tools/${file}`);
    }),
    shareImage("public/og/tools/tools.jpg", { title: "Free table tennis tools", hint: "Tournament generator, scoreboard, spin simulator, rating calculator, score sheets and more.", emoji: tools.map((t) => t.emoji).join(" ") }),
    ...tools.map(async (tool) => {
      const { width, padding, prepare, box } = shots[tool.key];
      const page = await open(tool.path, { width, height: 1000 });
      await prepare?.(page);
      await page.addStyleTag({ content: "header{display:none!important}*{transition:none!important}" });
      await page.waitForTimeout(400);
      const picture = await box(page).screenshot({ type: "png", timeout: 5000 }).catch((error) => { throw new Error(`${tool.key}: ${error.message}`); });
      await page.close();
      await shareImage(`public/og/tools/${slugOf(tool)}.jpg`, { title: tool.name, hint: tool.hint, emoji: tool.emoji, padding, picture: `data:image/png;base64,${picture.toString("base64")}` });
    }),
  ]);
} finally {
  await browser.close();
  if (server.exitCode === null) process.kill(-server.pid);
  rmSync(temp, { recursive: true });
}
