import { readFile } from "node:fs/promises";
import path from "node:path";
import type { NextRequest } from "next/server";
import { TRACKER } from "@/lib/landing";
import { getNadaContent } from "@/lib/nadaabidi/queries";
import { renderNadaPage } from "@/lib/nadaabidi/render";

// Nada's personal page. Visitors see it at https://nadaabidi.com: the
// Vercel project "nada-abidi" holds that domain and only forwards "/" here
// and "/api/visit" to this app's visit counter. Texts come from
// /admin/monsite/modifier. No Meta Pixel: it belongs to Flux.
export async function GET(request: NextRequest) {
  const [template, content] = await Promise.all([
    readFile(path.join(process.cwd(), "landing", "nadaabidi.html"), "utf8"),
    getNadaContent(),
  ]);
  let html = renderNadaPage(template, content);

  // "Aperçu" from the back office isn't a visit. The page lives at "/" on
  // its own domain, so the counter is told which page this is.
  if (request.nextUrl.searchParams.get("preview") !== "1") {
    const i = html.lastIndexOf("</body>");
    html = `${html.slice(0, i)}<script>window.__fxPath="/nadaabidi"</script>${TRACKER}${html.slice(i)}`;
  }
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
  });
}
