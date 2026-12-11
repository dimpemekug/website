/**
 * The topic label shown on an article card, read from its tags. Tags are English slugs
 * ("cybersecurity", "networking"): each topic lists the tags that belong to it, and the first topic
 * in TOPICS that matches one of the article's tags wins, so the more specific topics come first
 * (an article tagged networking + cybersecurity + macos is about networking).
 */
type Topic = { it: string; en: string; tags: string[] };

const TOPICS: Topic[] = [
  { it: "Sistemi operativi", en: "Operating systems", tags: ["operating-systems", "windows"] },
  {
    it: "AI",
    en: "AI",
    tags: [
      "ai", "ai-agents", "llm", "generative-ai", "edge-ai", "on-device-ai", "machine-learning",
      "world-models", "ai-chips", "synthetic-data", "personalization", "web-automation",
    ],
  },
  { it: "Foto", en: "Photos", tags: ["photography"] },
  { it: "Audio e video", en: "Audio and video", tags: ["audio", "video", "content-creation"] },
  { it: "Rete", en: "Networking", tags: ["networking", "connectivity", "satellite"] },
  { it: "Casa connessa", en: "Smart home", tags: ["smart-home", "iot"] },
  {
    it: "Sicurezza",
    en: "Security",
    tags: ["cybersecurity", "passkeys", "passwordless", "cryptography", "deepfake"],
  },
  {
    it: "Dispositivi",
    en: "Devices",
    tags: [
      "hardware", "semiconductors", "wearables", "ar-vr", "spatial-computing", "robotics",
      "quantum-computing", "smartphones",
    ],
  },
  {
    it: "Normative",
    en: "Regulation",
    tags: ["compliance", "ai-regulation", "right-to-repair", "digital-sovereignty", "digital-identity"],
  },
  {
    it: "Energia",
    en: "Energy",
    tags: ["nuclear-energy", "batteries", "ev", "automotive", "sustainability", "data-centers"],
  },
  { it: "Scienza", en: "Science", tags: ["earthquakes", "emergency-alerts"] },
  { it: "Sviluppo", en: "Development", tags: ["software-development", "developer-tools", "open-source"] },
  { it: "Produttività", en: "Productivity", tags: ["productivity", "automation"] },
  { it: "Mac", en: "Mac", tags: ["macos"] },
  { it: "Smartphone", en: "Smartphones", tags: ["mobile"] },
  { it: "Privacy", en: "Privacy", tags: ["privacy"] },
];

export const postTopic = (tags: readonly string[] = [], lang: "it" | "en" = "it"): string | undefined => {
  const own = new Set(tags.map(tag => tag.toLowerCase()));
  return TOPICS.find(topic => topic.tags.some(tag => own.has(tag)))?.[lang];
};
