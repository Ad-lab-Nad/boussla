import Link from "next/link";
import { ArrowLeft, ExternalLink, Undo2 } from "lucide-react";
import { saveNadaContent, undoNadaContent } from "@/lib/nadaabidi/actions";
import { GAIN_STEPS, MAX_STEPS } from "@/lib/nadaabidi/content";
import { getNadaContentForEdit } from "@/lib/nadaabidi/queries";
import { SaveButton } from "./SaveButton";

const ERRORS: Record<string, string> = {
  whatsapp: "Rien n'a été enregistré : le numéro WhatsApp doit contenir l'indicatif, par exemple +216 23 958 603.",
  vide: "Rien n'a été enregistré : le titre et le prix ne peuvent pas être vides.",
};

function Field({
  name,
  label,
  value,
  rows,
  hint,
  required,
}: {
  name: string;
  label: string;
  value: string;
  rows?: number;
  hint?: string;
  required?: boolean;
}) {
  return (
    <div className="g-field" style={{ marginBottom: 14 }}>
      <label htmlFor={name}>{label}</label>
      {rows ? (
        <textarea id={name} name={name} rows={rows} defaultValue={value} required={required} />
      ) : (
        <input id={name} type="text" name={name} defaultValue={value} required={required} />
      )}
      {hint && <div className="g-field-hint">{hint}</div>}
    </div>
  );
}

export default async function ModifierMonSitePage({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; e?: string }>;
}) {
  const { ok, e } = await searchParams;
  const { content: c, updatedAt, canUndo } = await getNadaContentForEdit();

  return (
    <>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 16 }}>
        <Link href="/admin/monsite" className="g-btn secondary small">
          <ArrowLeft size={14} /> Mes visites
        </Link>
        <a href="/nadaabidi?preview=1" target="_blank" rel="noopener" className="g-btn secondary small">
          <ExternalLink size={14} /> Voir ma page
        </a>
        {canUndo && (
          <form action={undoNadaContent}>
            <button type="submit" className="g-btn secondary small">
              <Undo2 size={14} /> Revenir à la version précédente
            </button>
          </form>
        )}
      </div>

      {ok && (
        <div className="g-card" role="status" style={{ borderColor: "var(--g-good, #1f9d55)" }}>
          <strong>{ok === "2" ? "La version précédente est de nouveau en ligne." : "C'est en ligne !"}</strong>{" "}
          <a href="https://nadaabidi.com" target="_blank" rel="noopener">
            Ouvrir nadaabidi.com
          </a>
        </div>
      )}
      {e && ERRORS[e] && (
        <div className="g-auth-error" role="alert" style={{ marginBottom: 16 }}>
          {ERRORS[e]}
        </div>
      )}

      {/* Remount after a save or an undo so the fields show the new texts. */}
      <form action={saveNadaContent} key={updatedAt?.toISOString() ?? "default"}>
        <div className="g-card">
          <h2>Haut de page</h2>
          <Field name="heroTitle" label="Titre" value={c.heroTitle} rows={2} required />
          <Field name="heroAccent" label="Fin du titre (en doré)" value={c.heroAccent} />
          <div className="g-field-grid">
            <Field name="years" label="Grand chiffre" value={c.years} />
            <Field name="yearsText" label="Texte à côté du chiffre" value={c.yearsText} />
            <Field name="yearsNote" label="Petite ligne en dessous" value={c.yearsNote} />
          </div>
          <Field name="heroText" label="Présentation" value={c.heroText} rows={3} />
          <Field name="heroButton" label="Texte du bouton" value={c.heroButton} />
        </div>

        <div className="g-card">
          <h2>Consultation</h2>
          <div className="g-field-grid">
            <Field name="price" label="Prix" value={c.price} required />
            <Field name="priceDetail" label="Détail sous le prix" value={c.priceDetail} />
            <Field name="priceButton" label="Texte du bouton" value={c.priceButton} />
          </div>
          <Field name="consultTitle" label="Titre" value={c.consultTitle} rows={2} />
          <Field name="consultIntro" label="Introduction" value={c.consultIntro} rows={5} />
          <Field name="consultListTitle" label="Titre de la liste" value={c.consultListTitle} />
          <Field name="consultPoints" label="La liste" value={c.consultPoints.join("\n")} rows={6} hint="Un point par ligne." />
        </div>

        <div className="g-card">
          <h2>Ce que tu gagnes</h2>
          <Field name="gainsTitle" label="Titre" value={c.gainsTitle} />
          <Field name="gainsIntro" label="Introduction" value={c.gainsIntro} rows={2} />
          {Array.from({ length: GAIN_STEPS }, (_, i) => {
            const g = c.gainSteps[i] ?? { when: "", time: "", name: "", text: "", gain: "" };
            return (
              <fieldset key={i} style={{ border: "1px solid var(--g-border)", borderRadius: 10, padding: "12px 14px 0", marginBottom: 12 }}>
                <legend style={{ fontSize: "0.8rem", color: "var(--g-muted)", padding: "0 6px" }}>Étape {i + 1}</legend>
                <div className="g-field-grid">
                  <Field name={`gain${i}When`} label="Moment" value={g.when} />
                  <Field name={`gain${i}Time`} label="Durée" value={g.time} />
                </div>
                <Field name={`gain${i}Gain`} label="Ce que la personne gagne (grand titre)" value={g.gain} />
                <Field name={`gain${i}Name`} label="Ce qui se passe (en orange)" value={g.name} />
                <Field name={`gain${i}Text`} label="Explication" value={g.text} rows={3} />
              </fieldset>
            );
          })}
        </div>

        <div className="g-card">
          <h2>Avis</h2>
          <Field name="reviewsTitle" label="Titre" value={c.reviewsTitle} />
          <Field name="reviewsIntro" label="Phrase sous le titre" value={c.reviewsIntro} />
          <Field
            name="reviews"
            label="Messages reçus"
            value={c.reviews.join("\n\n")}
            rows={16}
            hint="Laisse une ligne vide entre deux messages. Sans aucun message, la section disparaît de la page."
          />
        </div>

        <div className="g-card">
          <h2>Parcours</h2>
          <Field name="storyTitle" label="Titre" value={c.storyTitle} />
          <Field
            name="storyParagraphs"
            label="Ton histoire"
            value={c.storyParagraphs.join("\n\n")}
            rows={7}
            hint="Laisse une ligne vide entre deux paragraphes."
          />
          <div className="g-field-grid">
            <Field name="skills" label="Compétences" value={c.skills.join("\n")} rows={5} hint="Une par ligne." />
            <Field name="markets" label="Marchés" value={c.markets} />
          </div>
          <div className="g-hint" style={{ marginTop: 8 }}>
            Tes postes, du plus ancien au plus récent. Pour en supprimer un, vide son nom.
          </div>
          {Array.from({ length: MAX_STEPS }, (_, i) => {
            const s = c.steps[i] ?? { name: "", role: "", clients: "" };
            return (
              <fieldset key={i} style={{ border: "1px solid var(--g-border)", borderRadius: 10, padding: "12px 14px 0", marginBottom: 12 }}>
                <legend style={{ fontSize: "0.8rem", color: "var(--g-muted)", padding: "0 6px" }}>
                  {s.name ? `Poste ${i + 1}` : `Poste ${i + 1} (libre)`}
                </legend>
                <div className="g-field-grid">
                  <Field name={`step${i}Name`} label="Entreprise" value={s.name} />
                  <Field name={`step${i}Role`} label="Rôle" value={s.role} />
                </div>
                <Field name={`step${i}Clients`} label="Clients" value={s.clients} rows={2} />
              </fieldset>
            );
          })}
        </div>

        <div className="g-card">
          <h2>Contact</h2>
          <Field
            name="whatsapp"
            label="Numéro WhatsApp"
            value={c.whatsapp}
            required
            hint="Avec l'indicatif. Tous les boutons de la page ouvrent ce numéro."
          />
          <Field name="contactTitle" label="Titre" value={c.contactTitle} />
          <Field name="contactText" label="Texte" value={c.contactText} rows={2} />
        </div>

        <div className="g-card" style={{ position: "sticky", bottom: 12, display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
          <SaveButton />
          <span className="g-hint" style={{ margin: 0 }}>
            Les changements sont visibles tout de suite sur nadaabidi.com.
          </span>
        </div>
      </form>
    </>
  );
}
