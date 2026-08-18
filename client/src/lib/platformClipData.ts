import { clips } from "@/lib/clipsData";
import { instagramReels, youtubeVideos } from "@/lib/socialMediaData";
import { VERIFIED_KICK_CLIPS } from "@/lib/verifiedKickClips";

// Nota: Los clips personalizados de la base de datos se cargan dinámicamente o se integran en tiempo de ejecución.

export type ClipPlatform = "twitch" | "youtube" | "instagram" | "kick";

export type PlatformClip = {
  id: string;
  platform: ClipPlatform;
  title: string;
  url: string;
  thumbnail?: string;
  duration?: string;
  date: string;
  category?: string;
  description?: string;
  metricLabel: string;
  metricValue: number;
};

const twitchClips: PlatformClip[] = Array.from(
  new Map(
    clips
      .filter((clip) => clip.thumbnail && clip.url.includes("twitch.tv/brayanthecrack/clip/"))
      .map((clip) => [clip.url, clip] as const),
  ).values(),
).map((clip) => ({
    id: `twitch-${clip.id}`,
    platform: "twitch",
    title: clip.title,
    url: clip.url,
    thumbnail: clip.thumbnail,
    duration: clip.duration,
    date: clip.date,
    category: clip.category,
    description: `Clip del canal de brayanthecrack subido por ${clip.clipper}.`,
    metricLabel: "vistas",
    metricValue: clip.views,
  }));

const VERIFIED_YOUTUBE_CLIP_IDS = new Set(["1"]);
const dedicatedYoutubeClips: PlatformClip[] = youtubeVideos
  .filter((video) => VERIFIED_YOUTUBE_CLIP_IDS.has(video.id) && Boolean(video.thumbnail) && video.url.includes("youtube.com/watch?v="))
  .map((video) => ({
    id: `youtube-${video.id}`,
    platform: "youtube",
    title: video.title,
    url: video.url,
    thumbnail: video.thumbnail,
    duration: video.duration,
    date: video.date,
    description: video.description,
    metricLabel: "vistas",
    metricValue: video.views,
  }));

const VERIFIED_INSTAGRAM_REEL_IDS = new Set(["2", "3"]);
const dedicatedInstagramClips: PlatformClip[] = instagramReels
  .filter((reel) => VERIFIED_INSTAGRAM_REEL_IDS.has(reel.id) && Boolean(reel.url))
  .map((reel) => ({
    id: `instagram-${reel.id}`,
    platform: "instagram",
    title: reel.title,
    url: reel.url,
    date: reel.date,
    description: reel.description,
    metricLabel: "me gusta",
    metricValue: reel.likes,
  }));

const dedicatedKickClips: PlatformClip[] = VERIFIED_KICK_CLIPS.map((clip) => ({
  id: `kick-${clip.id}`,
  platform: "kick",
  title: clip.title,
  url: clip.url,
  thumbnail: clip.thumbnail,
  duration: clip.duration,
  date: clip.date,
  category: clip.category,
  description: "Clip público del canal de brayanthecrack en Kick.",
  metricLabel: "vistas",
  metricValue: clip.views,
}));

export const PLATFORM_CLIPS: Record<ClipPlatform, PlatformClip[]> = {
  twitch: twitchClips,
  youtube: dedicatedYoutubeClips,
  instagram: dedicatedInstagramClips,
  kick: dedicatedKickClips,
};

export const PLATFORM_LABELS: Record<ClipPlatform, string> = {
  twitch: "Twitch",
  youtube: "YouTube",
  instagram: "Instagram",
  kick: "Kick",
};
