import { sheetUrl } from "@/data/contact";

/**
 * Adds a row to the Google Sheet tab. Fire and forget: the visitor's email or WhatsApp
 * still opens even if this fails, so nothing is lost from their side.
 * text/plain + no-cors keeps it a simple request that Apps Script accepts without a CORS preflight.
 */
export function saveToSheet(tab: "Sales" | "HR", row: Record<string, string>) {
  if (!sheetUrl) return;
  fetch(sheetUrl, {
    method: "POST",
    mode: "no-cors",
    keepalive: true,
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ tab, page: location.pathname, ...row }),
  }).catch(() => {});
}
