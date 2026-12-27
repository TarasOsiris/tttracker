import { STATE_MARK } from "./state-mark";

// The state of a tool travels in the link after `#`, so a link carries the whole result and no server sees it.

const toBase64Url = (bytes: Uint8Array) => {
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};

const fromBase64Url = (text: string) => Uint8Array.from(atob(text.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

/** Any JSON value as the part of a link from `#`. */
export const stateHash = (state: unknown) => `#${STATE_MARK}${toBase64Url(new TextEncoder().encode(JSON.stringify(state)))}`;

/** The value behind `stateHash`, or null for text that is not one (a cut link). */
export function readHash(hash: string): unknown {
  try {
    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(fromBase64Url(hash.slice(1 + STATE_MARK.length))));
  } catch {
    return null;
  }
}

/** Set by the inline script in root.tsx, which takes the state out of the address before analytics can read it. */
declare global {
  interface Window {
    /** Moves the state of a shared link out of the address. False when the address has none. */
    __takeToolLink?: () => boolean;
    /** The states by the key in `history.state.usr.toolLink`, for browsers without session storage. */
    __toolLinks?: Record<string, string>;
  }
}

export const toolLink = (path: string, state: unknown) => `${window.location.origin}${path}${stateHash(state)}`;

/** Copies text. False when the browser refuses, for example inside a frame. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/** GA4 event for a tool action. It names the tool and the action only, never what the visitor typed. */
export function trackTool(tool: string, action: string) {
  window.gtag?.("event", "tool_action", { tool, action });
}

export const CARD = { width: 1200, height: 630 };
export type Draw = (c: CanvasRenderingContext2D) => void;
export const cardFont = (weight: number, size: number) => `${weight} ${size}px "Montserrat Variable", Montserrat, system-ui, sans-serif`;

/** Text that is not wider than `max`: it gets smaller first, then an ellipsis. */
export function fitText(c: CanvasRenderingContext2D, text: string, x: number, y: number, max: number, weight: number, size: number, min = size * 0.6) {
  let s = size;
  c.font = cardFont(weight, s);
  while (s > min && c.measureText(text).width > max) c.font = cardFont(weight, (s -= 2));
  let out = text;
  while (out.length > 1 && c.measureText(out).width > max) out = `${out.slice(0, -2).trimEnd()}…`;
  c.fillText(out, x, y);
}

/** A 1200 × 630 share picture: title, the tool's own drawing, and the site address. Drawn in the browser. */
export async function shareCard(title: string, address: string, draw: Draw): Promise<Blob> {
  await Promise.all([600, 700, 800].map((w) => document.fonts.load(cardFont(w, 40)).catch(() => [])));
  const canvas = document.createElement("canvas");
  Object.assign(canvas, CARD);
  const c = canvas.getContext("2d")!;
  const bg = c.createLinearGradient(0, 0, CARD.width, CARD.height);
  bg.addColorStop(0, "#16325c");
  bg.addColorStop(1, "#0c1d38");
  c.fillStyle = bg;
  c.fillRect(0, 0, CARD.width, CARD.height);
  c.fillStyle = "#ffffff";
  c.textBaseline = "alphabetic";
  fitText(c, title, 60, 100, 1080, 800, 54);
  c.save();
  draw(c);
  c.restore();
  c.textAlign = "start";
  c.fillStyle = "#aac7ff";
  c.font = cardFont(600, 26);
  c.fillText(address, 60, 590);
  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("No picture"))), "image/png"));
}

/** Opens the share sheet of a phone with the picture, or saves the file on a computer. */
export async function sharePicture(blob: Blob, name: string, text: string): Promise<"shared" | "saved" | "cancelled"> {
  const file = new File([blob], `${name}.png`, { type: "image/png" });
  if (window.matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], text });
      return "shared";
    } catch (e) {
      if ((e as DOMException).name === "AbortError") return "cancelled";
    }
  }
  saveBlob(blob, file.name);
  return "saved";
}

export function saveBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement("a"), { href: url, download: name });
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
