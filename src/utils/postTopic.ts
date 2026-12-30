/**
 * The topic (category) of an article, read from its tags. Tags are English slugs
 * ("cybersecurity", "networking"): each topic lists the tags that belong to it, and the first topic
 * in TOPICS that matches one of the article's tags wins, so the more specific topics come first
 * (an article tagged networking + cybersecurity + macos is about networking). Every article is in
 * one topic at most, and each topic has its own pages: /categorie/<slug.it>/ and
 * /en/categories/<slug.en>/ (paired in pageIndex.ts).
 *
 * Plain module (no astro:* imports): pageIndex.ts reads it from astro.config.mjs too.
 */
type Lang = "it" | "en";
export type Topic = {
  it: string;
  en: string;
  slug: Record<Lang, string>;
  /** Description of the category page, 70-160 characters (what Google reads). */
  description: Record<Lang, string>;
  tags: string[];
};

export const TOPICS: readonly Topic[] = [
  {
    it: "Sistemi operativi",
    en: "Operating systems",
    slug: { it: "sistemi-operativi", en: "operating-systems" },
    description: {
      it: "Articoli sui sistemi operativi: novità di Windows, macOS, iOS e Android, aggiornamenti e cosa cambiano per chi li usa ogni giorno.",
      en: "Articles on operating systems: what's new in Windows, macOS, iOS and Android, updates and what they change for everyday users.",
    },
    tags: ["operating-systems", "windows"],
  },
  {
    it: "AI",
    en: "AI",
    slug: { it: "ai", en: "ai" },
    description: {
      it: "Articoli sull'intelligenza artificiale: modelli linguistici, agenti, AI sul dispositivo e cosa cambiano davvero per chi usa la tecnologia.",
      en: "Articles on artificial intelligence: language models, agents, on-device AI and what they really change for people who use technology.",
    },
    tags: [
      "ai", "ai-agents", "llm", "generative-ai", "edge-ai", "on-device-ai", "machine-learning",
      "world-models", "ai-chips", "synthetic-data", "personalization", "web-automation",
    ],
  },
  {
    it: "Foto",
    en: "Photos",
    slug: { it: "foto", en: "photos" },
    description: {
      it: "Articoli sulla fotografia digitale: fotocamere, formati, metadati e strumenti per gestire e modificare le foto.",
      en: "Articles on digital photography: cameras, formats, metadata and tools to organize and edit your photos.",
    },
    tags: ["photography"],
  },
  {
    it: "Audio e video",
    en: "Audio and video",
    slug: { it: "audio-e-video", en: "audio-and-video" },
    description: {
      it: "Articoli su audio e video: formati, codec, streaming, creazione di contenuti e strumenti per lavorare con i file multimediali.",
      en: "Articles on audio and video: formats, codecs, streaming, content creation and tools for working with media files.",
    },
    tags: ["audio", "video", "content-creation"],
  },
  {
    it: "Reti e connessioni",
    en: "Networking",
    slug: { it: "reti-e-connessioni", en: "networking" },
    description: {
      it: "Articoli su reti e connessioni: Wi-Fi, protocolli, connessioni satellitari, trasferimento di file e come configurare una rete di casa.",
      en: "Articles on networking: Wi-Fi, protocols, satellite connections, file transfer and how to set up a home network.",
    },
    tags: ["networking", "connectivity", "satellite"],
  },
  {
    it: "Casa intelligente",
    en: "Smart home",
    slug: { it: "casa-intelligente", en: "smart-home" },
    description: {
      it: "Articoli sulla casa intelligente: dispositivi smart, Matter, Internet delle cose e come automatizzare la casa con attenzione alla privacy.",
      en: "Articles on the smart home: connected devices, Matter, the Internet of Things and how to automate your home with privacy in mind.",
    },
    tags: ["smart-home", "iot"],
  },
  {
    it: "Sicurezza",
    en: "Security",
    slug: { it: "sicurezza", en: "security" },
    description: {
      it: "Articoli sulla sicurezza digitale: passkey, crittografia, deepfake, attacchi informatici e come proteggere account e dispositivi.",
      en: "Articles on digital security: passkeys, encryption, deepfakes, cyberattacks and how to protect your accounts and devices.",
    },
    tags: ["cybersecurity", "passkeys", "passwordless", "cryptography", "deepfake"],
  },
  {
    it: "Dispositivi",
    en: "Devices",
    slug: { it: "dispositivi", en: "devices" },
    description: {
      it: "Articoli sui dispositivi: chip, smartphone, wearable, realtà aumentata, robot e computer quantistici, spiegati senza gergo.",
      en: "Articles on devices: chips, smartphones, wearables, augmented reality, robots and quantum computers, explained without jargon.",
    },
    tags: [
      "hardware", "semiconductors", "wearables", "ar-vr", "spatial-computing", "robotics",
      "quantum-computing", "smartphones",
    ],
  },
  {
    it: "Leggi e regole",
    en: "Regulation",
    slug: { it: "leggi-e-regole", en: "regulation" },
    description: {
      it: "Articoli su leggi e regole del digitale: norme europee sull'AI, diritto alla riparazione, identità digitale e sovranità dei dati.",
      en: "Articles on digital regulation: EU rules on AI, the right to repair, digital identity and data sovereignty.",
    },
    tags: ["compliance", "ai-regulation", "right-to-repair", "digital-sovereignty", "digital-identity"],
  },
  {
    it: "Energia",
    en: "Energy",
    slug: { it: "energia", en: "energy" },
    description: {
      it: "Articoli su energia e tecnologia: batterie, auto elettriche, nucleare, data center e sostenibilità del digitale.",
      en: "Articles on energy and technology: batteries, electric cars, nuclear power, data centers and the sustainability of digital tech.",
    },
    tags: ["nuclear-energy", "batteries", "ev", "automotive", "sustainability", "data-centers"],
  },
  {
    it: "Scienza",
    en: "Science",
    slug: { it: "scienza", en: "science" },
    description: {
      it: "Articoli su scienza e tecnologia: terremoti, sistemi di allerta e come i dispositivi aiutano a capire e prevenire i rischi.",
      en: "Articles on science and technology: earthquakes, alert systems and how devices help us understand and prevent risks.",
    },
    tags: ["earthquakes", "emergency-alerts"],
  },
  {
    it: "Sviluppo software",
    en: "Software development",
    slug: { it: "sviluppo-software", en: "software-development" },
    description: {
      it: "Articoli sullo sviluppo software: strumenti per sviluppatori, open source e come cambia il modo di scrivere codice.",
      en: "Articles on software development: developer tools, open source and how the way we write code is changing.",
    },
    tags: ["software-development", "developer-tools", "open-source"],
  },
  {
    it: "Produttività",
    en: "Productivity",
    slug: { it: "produttivita", en: "productivity" },
    description: {
      it: "Articoli sulla produttività: automazioni, app e metodi per lavorare meglio con Mac, iPhone e gli altri dispositivi.",
      en: "Articles on productivity: automations, apps and methods for working better with your Mac, iPhone and other devices.",
    },
    tags: ["productivity", "automation"],
  },
  {
    it: "Privacy",
    en: "Privacy",
    slug: { it: "privacy", en: "privacy" },
    description: {
      it: "Articoli sulla privacy: come le app e i servizi trattano i dati, tracciamento e come tenere sotto controllo le proprie informazioni.",
      en: "Articles on privacy: how apps and services handle data, tracking and how to keep control of your own information.",
    },
    tags: ["privacy"],
  },
  {
    it: "Smartphone",
    en: "Smartphones",
    slug: { it: "smartphone", en: "smartphones" },
    description: {
      it: "Articoli sugli smartphone: iPhone e Android, funzioni nuove, app e consigli per usarli meglio e in modo più sicuro.",
      en: "Articles on smartphones: iPhone and Android, new features, apps and tips to use them better and more safely.",
    },
    tags: ["mobile"],
  },
];

/** Categories with fewer articles than this are noindex and out of the sitemap: too little to rank. */
export const MIN_INDEXED_ARTICLES = 3;

/** The topic of an article: the first in TOPICS with one of its tags. */
export const topicOf = (tags: readonly string[] = []): Topic | undefined => {
  const own = new Set(tags.map(tag => tag.toLowerCase()));
  return TOPICS.find(topic => topic.tags.some(tag => own.has(tag)));
};

export const categoriesPath = (lang: Lang) => (lang === "en" ? "/en/categories/" : "/categorie/");

export const topicPath = (topic: Topic, lang: Lang) => `${categoriesPath(lang)}${topic.slug[lang]}/`;

export const topicBySlug = (slug: string, lang: Lang) => TOPICS.find(topic => topic.slug[lang] === slug);

export const postTopic = (tags: readonly string[] = [], lang: Lang = "it"): string | undefined =>
  topicOf(tags)?.[lang];

/** Label and category page of an article's topic, for the pills that link to it. */
export const postTopicLink = (
  tags: readonly string[] = [],
  lang: Lang = "it"
): { label: string; href: string } | undefined => {
  const topic = topicOf(tags);
  return topic ? { label: topic[lang], href: topicPath(topic, lang) } : undefined;
};
