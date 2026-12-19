import Link from "next/link";
import { ExternalLink, Pencil } from "lucide-react";
import { WaLandingStats, type StatsSearchParams } from "@/components/WaLandingStats";

// nadaabidi.com: who comes, from where, who taps WhatsApp — and the way in
// to edit the page's texts.

const BUTTON_LABELS: Record<string, string> = {
  "nada-consultation": "Réserver ma consultation",
  "nada-deroule": "Ce que tu gagnes · Réserver",
  "nada-contact": "Bas de page · Écrire sur WhatsApp",
  "nada-mobile": "Barre du bas (mobile) · WhatsApp",
  whatsapp: "Autre lien WhatsApp",
};

export default function MonSitePage({ searchParams }: { searchParams: StatsSearchParams }) {
  return (
    <>
      <div className="g-card">
        <h2>nadaabidi.com</h2>
        <div className="g-hint">
          Pour ne pas compter tes propres visites, ouvre une fois{" "}
          <a href="https://nadaabidi.com/?moi=1" target="_blank" rel="noopener">
            ce lien
          </a>{" "}
          sur chacun de tes appareils.
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link href="/admin/monsite/modifier" className="g-btn">
            <Pencil size={15} /> Modifier ma page
          </Link>
          <a href="/nadaabidi?preview=1" target="_blank" rel="noopener" className="g-btn secondary">
            <ExternalLink size={15} /> Voir ma page
          </a>
        </div>
      </div>
      <WaLandingStats
        path="/nadaabidi"
        site="nadaabidi.com"
        noAds
        since="le 17 décembre 2026"
        buttonLabels={BUTTON_LABELS}
        searchParams={searchParams}
      />
    </>
  );
}
