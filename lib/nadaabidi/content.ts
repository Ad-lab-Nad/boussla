// Texts of nadaabidi.com (Nada's personal page), editable from
// /admin/monsite/modifier. The defaults are the page as first published:
// they're what visitors see until something is saved, and whenever the
// database can't be read.

export type CareerStep = { name: string; role: string; clients: string };

/** One stage of the consultation: when, how long, what happens, what the client gets. */
export type GainStep = { when: string; time: string; name: string; text: string; gain: string };

export type NadaContent = {
  heroTitle: string;
  heroAccent: string;
  years: string;
  yearsText: string;
  yearsNote: string;
  heroText: string;
  heroButton: string;
  consultTitle: string;
  consultIntro: string;
  consultListTitle: string;
  consultPoints: string[];
  price: string;
  priceDetail: string;
  priceButton: string;
  gainsTitle: string;
  gainsIntro: string;
  gainSteps: GainStep[];
  reviewsTitle: string;
  reviewsIntro: string;
  reviews: string[];
  storyTitle: string;
  storyParagraphs: string[];
  skills: string[];
  markets: string;
  steps: CareerStep[];
  contactTitle: string;
  contactText: string;
  whatsapp: string;
};

export const MAX_STEPS = 8;
export const GAIN_STEPS = 3;

export const DEFAULT_CONTENT: NadaContent = {
  heroTitle: "Fais le point sur ton business et repars avec un plan clair",
  heroAccent: "pour atteindre ton objectif financier",
  years: "9",
  yearsText: "ans d'expérience en marketing digital",
  yearsNote: "que je te fais gagner",
  heroText:
    "De la stratégie à la mise en place : réseaux sociaux, publicité Meta, Google Ads et référencement. En une consultation, on regarde ensemble où tu en es, ce qui bloque et ce qu'il faut faire ensuite.",
  heroButton: "Comment je peux t'aider",
  consultTitle: "Avance sur le digital avec une experte qui comprend ton activité",
  consultIntro:
    "Que tu veuilles lancer ton business et voir enfin tes idées devenir réelles, que ton activité fonctionne déjà hors ligne et que tu veuilles démarrer sur le digital, ou que tu sois déjà en ligne sans les résultats attendus, on commence par faire le point ensemble : où tu en es, et de quoi tu as vraiment besoin.",
  consultListTitle: "Pendant la consultation, on travaille ensemble sur :",
  consultPoints: [
    "Une stratégie claire, adaptée à tes objectifs et à ton budget",
    "Ta présence sur Instagram et Facebook : ce qu'il faut garder, corriger ou lancer",
    "La publicité Meta et Google : par où commencer et combien investir",
    "Ta visibilité sur Google, pour que tes clients te trouvent",
    "Un plan d'action écrit, à appliquer dès le lendemain",
  ],
  price: "250 DT",
  priceDetail: "2 rendez-vous d'1h30 en direct, sur Google Meet",
  priceButton: "Réserver ma consultation",
  gainsTitle: "Passe du flou à une stratégie claire, en une semaine",
  gainsIntro:
    "Tu arrives avec tes doutes, tes questions et mille idées en tête. Tu repars avec une stratégie pensée pour ton business, et tu sais enfin par où avancer.",
  gainSteps: [
    {
      when: "1er rendez-vous",
      time: "1h30",
      name: "Tu parles, je note",
      text: "Tu me racontes tout : ton activité, tes envies, ce que tu as essayé et ce qui n'a pas marché. J'analyse ta présence en ligne et on met le doigt sur ce qui te fait stagner.",
      gain: "Tu comprends enfin ce qui te freine",
    },
    {
      when: "Entre les deux",
      time: "1 semaine",
      name: "Je prépare ta stratégie complète",
      text: "Je mets mes 9 ans d'expérience sur ton business. Je construis ta stratégie selon tes objectifs, ton budget et le temps que tu as vraiment.",
      gain: "Quelqu'un travaille enfin pour toi",
    },
    {
      when: "2e rendez-vous",
      time: "1h30",
      name: "Je parle, tu notes",
      text: "Je te présente ta stratégie étape par étape : quoi faire, dans quel ordre et pourquoi. Tu poses toutes tes questions, et tu peux commencer dès le lendemain.",
      gain: "Tu sais exactement quoi faire",
    },
  ],
  reviewsTitle: "Ce qu'ils m'écrivent après nos séances",
  reviewsIntro: "Des messages reçus sur WhatsApp, recopiés tels quels.",
  reviews: [
    "Bonjouur 😍😍 ya3tik saha Nada pour hier. C etait trop bénéfique et c une découverte pour moi… un autre monde 😘🙂🙂 merci ❤️❤️❤️",
    "Ya3tik essaha pour ce soir, c'était excellent",
    "Merci beaucoup Nada 3al ma3loumet el hayla… top 😍",
    "Bonjour 🙂 il bere7 min t3ab, li 7a9 radet m3ach najem nzid jemla 7asilou bravo bravo pour toutes les informations ili conférence 😘😘. L7a9 nanssa7 kol we7ed y7eb yt3alem ybi3 3la Instagram yjik min ghir may5amam w yechri quelques soit formation ou 7ata conférence, dima bech yestfad w yo5rej far7an 🙂🌹",
    "Ya3tik es7a w raby ybereklik 😍😍🥰🥰🥰",
    "Merci pour la formation",
  ],
  storyTitle: "Neuf ans à faire grandir des marques en ligne",
  storyParagraphs: [
    "J'ai commencé en 2018 comme community manager en agence. Depuis, j'ai géré les réseaux sociaux et la publicité de dizaines de marques, de la Tunisie à Dubaï.",
    "Aujourd'hui, je mets cette expérience au service des entrepreneurs qui veulent passer au digital sans se perdre.",
  ],
  skills: ["Social media", "Meta Ads", "Google Ads", "SEO", "Stratégie de contenu"],
  markets: "Tunisie · Émirats arabes unis · Belgique",
  steps: [
    {
      name: "Hashtag Agency",
      role: "Community manager · 25+ clients",
      clients:
        "Dont Olà Gélati, Montblanc Tunisie, Pristine Tunisie, Business Success, Madame Hachicha, Amina Optique, Biosel, etc.",
    },
    { name: "Softway Tunisie", role: "Marketing digital", clients: "" },
    {
      name: "Panamedia DXB, Dubaï",
      role: "Chef d'équipe social media · 20+ clients",
      clients: "Dont Dr Olfa Kobar, Armstrong, No More Lice, Just Padel, Takaful Insurance, Al Hadaya, etc.",
    },
    { name: "Z'animo", role: "Responsable marketing digital, aujourd'hui", clients: "" },
  ],
  contactTitle: "Parlons de ton projet",
  contactText: "Écris-moi sur WhatsApp : dis-moi où tu en es, et on fixe ensemble ta consultation.",
  whatsapp: "+216 23 958 603",
};

/** Reads stored JSON back defensively: a missing or malformed field falls
 * back to its default instead of breaking the public page. */
export function parseNadaContent(raw: unknown): NadaContent {
  const o = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const [key, fallback] of Object.entries(DEFAULT_CONTENT)) {
    const value = o[key];
    if (typeof fallback === "string") {
      out[key] = typeof value === "string" ? value : fallback;
    } else if (key === "gainSteps") {
      out[key] = Array.isArray(value)
        ? value.map((s) => {
            const g = (s ?? {}) as Record<string, unknown>;
            const str = (v: unknown) => (typeof v === "string" ? v : "");
            return { when: str(g.when), time: str(g.time), name: str(g.name), text: str(g.text), gain: str(g.gain) };
          })
        : fallback;
    } else if (key === "steps") {
      out[key] = Array.isArray(value)
        ? value.map((s) => {
            const step = (s ?? {}) as Record<string, unknown>;
            return { name: String(step.name ?? ""), role: String(step.role ?? ""), clients: String(step.clients ?? "") };
          })
        : fallback;
    } else {
      out[key] = Array.isArray(value) ? value.filter((v) => typeof v === "string") : fallback;
    }
  }
  return out as NadaContent;
}
