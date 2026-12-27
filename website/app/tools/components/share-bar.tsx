import { Check, Code, Image as ImageIcon, Link as LinkIcon } from "lucide-react";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "~/components/ui/dialog";
import { SITE_URL } from "~/content/site";
import { cn } from "~/lib/utils";
import { copyText, type Draw, shareCard, sharePicture, stateHash, toolLink, trackTool } from "../share";
import { embedPath, slugOf, type Tool } from "../tools";
import type { OpenOwn } from "./live-tool";
import { inputClass, pillButton, primaryButton } from "./ui";

/** True inside /embed/…, where the tool runs in a frame on another site. */
export const EmbedContext = createContext(false);

/** Shows `value` for a moment after an action, then nothing. */
function useFlash() {
  const [value, setValue] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const flash = (text: string) => {
    setValue(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setValue(null), 2500);
  };
  return [value, flash] as const;
}

export type Picture = { title: string; /** One line for the share sheet of a phone. */ text: string; draw: Draw };

/** Copy a link with the current state, save a picture, get the embed code. `children` are extra buttons, such as Print. */
export function ShareBar({ tool, state, picture, linkLabel = "Copy link", children, className }: { tool: Tool; state: unknown; picture?: () => Picture; linkLabel?: string; children?: React.ReactNode; className?: string }) {
  const embedded = useContext(EmbedContext);
  const [note, flash] = useFlash();
  const [manual, setManual] = useState<string | null>(null);
  const [embedOpen, setEmbedOpen] = useState(false);

  if (embedded) {
    return (
      <p className={cn("text-sm", className)}>
        <a href={tool.path} target="_blank" rel="noopener" onClick={(e) => { e.currentTarget.href = toolLink(tool.path, state); }} className="font-semibold text-primary hover:underline">
          Open the full version
        </a>
      </p>
    );
  }

  const copyLink = async () => {
    const url = toolLink(tool.path, state);
    trackTool(tool.key, "copy_link");
    if (await copyText(url)) flash("Link copied");
    else setManual(url);
  };
  const savePicture = async () => {
    if (!picture) return;
    const { title, text, draw } = picture();
    trackTool(tool.key, "share_picture");
    try {
      const result = await sharePicture(await shareCard(title, `ttapp.smashyapps.com${tool.path}`, draw), slugOf(tool), text);
      if (result === "saved") flash("Picture saved");
    } catch {
      flash("This browser cannot make the picture");
    }
  };

  return (
    <div className={cn("no-print", className)}>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={copyLink} className={pillButton}><LinkIcon /> {linkLabel}</button>
        {picture && <button type="button" onClick={savePicture} className={pillButton}><ImageIcon /> Share picture</button>}
        {children}
        {tool.embed && <button type="button" onClick={() => { trackTool(tool.key, "embed"); setEmbedOpen(true); }} className={pillButton}><Code /> Embed</button>}
        <span role="status" className="inline-flex items-center gap-1 text-sm font-medium text-primary">{note && <><Check className="size-4" /> {note}</>}</span>
      </div>
      {manual && (
        <label className="mt-3 block text-sm">
          <span className="mb-1.5 block text-muted-foreground">The browser blocked the copy. Copy the link here:</span>
          <input readOnly value={manual} onFocus={(e) => e.currentTarget.select()} className={inputClass} />
        </label>
      )}
      {tool.embed && embedOpen && <EmbedDialog tool={tool} state={state} onClose={() => setEmbedOpen(false)} />}
    </div>
  );
}

function EmbedDialog({ tool, state, onClose }: { tool: Tool; state: unknown; onClose: () => void }) {
  const [dark, setDark] = useState(false);
  const [copied, flash] = useFlash();
  const src = `${SITE_URL}${embedPath(tool)}${dark ? "?theme=dark" : ""}${stateHash(state)}`;
  const id = `tt-${slugOf(tool)}`;
  // Without the script (some editors remove it) the frame keeps its first height and scrolls.
  const script = `<script>addEventListener("message",function(e){var f=document.getElementById("${id}");if(f&&e.source===f.contentWindow&&e.data.ttHeight)f.height=e.data.ttHeight})</script>`;
  const code = `<iframe id="${id}" src="${src}" title="${tool.name}" width="100%" height="${tool.embed!.height}" style="border:0;border-radius:16px" loading="lazy" allow="clipboard-write"></iframe>\n${script}\n<p><a href="${SITE_URL}${tool.path}">${tool.name}</a> by TT Tracker</p>`;
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="rounded-3xl">
        <DialogTitle>Put this tool on your site</DialogTitle>
        <DialogDescription>Free for club sites, blogs and lessons. The tool opens with your current settings.</DialogDescription>
        <textarea readOnly value={code} rows={7} aria-label="Embed code" onFocus={(e) => e.currentTarget.select()} className={cn(inputClass, "h-auto resize-none py-2 font-mono text-xs leading-relaxed break-all")} />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" checked={dark} onChange={(e) => setDark(e.target.checked)} className="size-4 accent-primary" /> Dark colours</label>
          <button type="button" className={primaryButton} onClick={async () => flash((await copyText(code)) ? "Copied" : "Select the code and copy it")}>
            {copied ? <><Check /> {copied}</> : <><Code /> Copy code</>}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/** Above a tool that opened from somebody's link. In a frame the state is the choice of the site, so there is no notice. */
export function SharedNotice({ children, openOwn }: { children: React.ReactNode; openOwn: OpenOwn }) {
  const embedded = useContext(EmbedContext);
  if (!openOwn || embedded) return null;
  return (
    <p className="no-print mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl bg-accent px-4 py-3 text-sm text-accent-foreground">
      <span>{children}</span>
      <button type="button" onClick={openOwn} className="min-h-6 cursor-pointer font-semibold underline underline-offset-2">Open my own</button>
    </p>
  );
}
