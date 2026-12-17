import type { NadaContent } from "@/lib/nadaabidi/content";

/** Everything typed in the back office is plain text: never HTML. */
function esc(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** Fills landing/nadaabidi.html: {{field}} is escaped text, {{{field}}} a
 * list built here from escaped items. */
export function renderNadaPage(template: string, c: NadaContent): string {
  const lists: Record<string, string> = {
    consultPoints: c.consultPoints.map((t) => `          <li>${esc(t)}</li>`).join("\n"),
    gainSteps: c.gainSteps
      .map(
        (g) =>
          `      <li class="gain"><div class="time">${esc(g.time)}</div><span class="when">${esc(g.when)}</span><h3>${esc(g.gain || g.name)}</h3>${g.gain ? `<div class="how">${esc(g.name)}</div>` : ""}<p>${esc(g.text)}</p></li>`
      )
      .join("\n"),
    reviews: c.reviews
      .map((t) => `      <div class="bubble"><p>${esc(t)}</p><span>Message WhatsApp</span></div>`)
      .join("\n"),
    storyParagraphs: c.storyParagraphs
      .map((t, i) => `        <p${i === 0 ? ' style="margin-top:22px"' : ""}>${esc(t)}</p>`)
      .join("\n"),
    skills: c.skills.map((t) => `<span>${esc(t)}</span>`).join(""),
    steps: c.steps
      .map(
        (s, i) =>
          `        <div class="step${i === c.steps.length - 1 ? " now" : ""}"><h3>${esc(s.name)}</h3><div class="role">${esc(s.role)}</div>${s.clients ? `<p>${esc(s.clients)}</p>` : ""}</div>`
      )
      .join("\n"),
  };
  const texts: Record<string, unknown> = { ...c, whatsappDigits: c.whatsapp.replace(/\D/g, "") };

  // No reviews: the section and its menu entry disappear.
  const html = c.reviews.length
    ? template.replace(/<!--\/?avis-->/g, "")
    : template.replace(/<!--avis-->[\s\S]*?<!--\/avis-->/g, "")
        .replace("04 · Mon parcours", "03 · Mon parcours")
        .replace('class="s alt" id="parcours"', 'class="s" id="parcours"');

  // One pass, so a typed "{{…}}" is never itself replaced.
  return html.replace(/\{\{\{(\w+)\}\}\}|\{\{(\w+)\}\}/g, (_, list: string, text: string) =>
    list ? (lists[list] ?? "") : esc(String(texts[text] ?? ""))
  );
}
