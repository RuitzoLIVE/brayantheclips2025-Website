export type SocialDirectoryEntry = {
  id: "youtube" | "instagram" | "kick" | "twitch";
  label: string;
  route: string | null;
  description: string;
  status: "available" | "temporarily_unavailable";
};

export const SOCIAL_DIRECTORY_ENTRIES: SocialDirectoryEntry[] = [
  {
    id: "youtube",
    label: "YouTube Hub",
    route: "/youtube",
    description: "Canales oficiales, métricas públicas, videos y transmisiones destacadas.",
    status: "available",
  },
  {
    id: "instagram",
    label: "Instagram Hub",
    route: "/instagram",
    description: "Perfiles de referencia, reels destacados y contadores públicos disponibles.",
    status: "available",
  },
  {
    id: "kick",
    label: "Kick Hub",
    route: "/kickhub",
    description: "Transmisiones en directo, chat y clips públicos sincronizados del canal.",
    status: "available",
  },
  {
    id: "twitch",
    label: "Twitch",
    route: null,
    description: "El canal está temporalmente deshabilitado por el baneo vigente.",
    status: "temporarily_unavailable",
  },
];
