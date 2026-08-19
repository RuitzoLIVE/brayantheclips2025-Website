export type SocialFollowerPlatform = "youtube" | "instagram" | "kick" | "twitch";

export type SocialFollowerSource = "official_api" | "audited_fallback" | "livecounts_html5" | "livecounts_nl_html5" | "unavailable";

export type SocialFollowerConfig = {
  platform: SocialFollowerPlatform;
  handle: string;
  profileUrl: string;
  embedUrl?: string;
  source: SocialFollowerSource;
  unavailableReason?: string;
};

export const SOCIAL_FOLLOWER_FALLBACKS: Record<Exclude<SocialFollowerPlatform, "youtube" | "instagram">, SocialFollowerConfig> = {
  kick: {
    platform: "kick",
    handle: "brayanthecrack",
    profileUrl: "https://kick.com/brayanthecrack",
    embedUrl: "https://livecounts.io/embed/kick-live-follower-counter/brayanthecrack",
    source: "livecounts_html5",
  },
  twitch: {
    platform: "twitch",
    handle: "brayanthecrack",
    profileUrl: "https://www.twitch.tv/brayanthecrack",
    embedUrl: "https://livecounts.io/embed/twitch-live-follower-counter/brayanthecrack",
    source: "livecounts_html5",
    unavailableReason: "El canal está temporalmente suspendido; Livecounts puede no devolver un dato público.",
  },
};

export const INSTAGRAM_FOLLOWER_PROFILES: SocialFollowerConfig[] = [
  {
    platform: "instagram",
    handle: "@ruitzolive",
    profileUrl: "https://www.instagram.com/ruitzolive/",
    embedUrl: "https://livecounts.nl/instagram-realtime/embed/?username=ruitzolive",
    source: "livecounts_nl_html5",
  },
  {
    platform: "instagram",
    handle: "@brayanthecrack_",
    profileUrl: "https://www.instagram.com/brayanthecrack_/",
    embedUrl: "https://livecounts.nl/instagram-realtime/embed/?username=brayanthecrack_",
    source: "livecounts_nl_html5",
  },
];

export function formatFollowerCount(value: number | null | undefined) {
  if (value === null || value === undefined || !Number.isFinite(value)) return "No disponible";
  return new Intl.NumberFormat("es-MX", { notation: "compact", maximumFractionDigits: 1 }).format(value);
}

export function getFollowerSourceLabel(source: SocialFollowerSource) {
  switch (source) {
    case "official_api":
      return "API oficial";
    case "audited_fallback":
      return "Fallback auditado · vidIQ";
    case "livecounts_html5":
      return "Fallback HTML5 · Livecounts.io";
    case "livecounts_nl_html5":
      return "Tercera alternativa · Livecounts.nl";
    default:
      return "No disponible públicamente";
  }
}
