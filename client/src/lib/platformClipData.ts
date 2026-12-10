import { clips } from "@/lib/clipsData";
import { instagramReels, youtubeVideos } from "@/lib/socialMediaData";
import { VERIFIED_KICK_CLIPS } from "@/lib/verifiedKickClips";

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

export type SyncedKickClip = {
  id: string;
  title: string;
  url: string;
  thumbnail: string;
  duration: string;
  views: number;
  category: string;
  date: string;
};

export function toPlatformKickClip(clip: SyncedKickClip): PlatformClip {
  return {
    id: `kick-${clip.id}`,
    platform: "kick",
    title: clip.title,
    url: clip.url,
    thumbnail: clip.thumbnail,
    duration: clip.duration,
    date: clip.date,
    category: clip.category,
    description: "Clip sincronizado del canal de Kick de brayanthecrack.",
    metricLabel: "vistas",
    metricValue: clip.views,
  };
}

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
    duration: video.duration || "1:00",
    date: video.date,
    description: `Video destacado de ${video.channel} dedicado a Brayanthecrack.`,
    metricLabel: "vistas",
    metricValue: video.views,
  }));

const VERIFIED_INSTAGRAM_CLIP_IDS = new Set(["2", "3"]);
const dedicatedInstagramClips: PlatformClip[] = instagramReels
  .filter((reel) => VERIFIED_INSTAGRAM_CLIP_IDS.has(reel.id))
  .map((reel) => ({
    id: `instagram-${reel.id}`,
    platform: "instagram",
    title: reel.title,
    url: reel.url,
    thumbnail: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&auto=format&fit=crop&q=60",
    duration: "0:30",
    date: reel.date,
    description: `Reel oficial de ${reel.account} dedicado a Brayanthecrack.`,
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
  description: "Clip oficial verificado del canal de Kick de brayanthecrack.",
  metricLabel: "vistas",
  metricValue: clip.views,
}));

export function mergeKickClips(syncedClips: SyncedKickClip[] = []): PlatformClip[] {
  const merged = new Map<string, PlatformClip>();

  for (const clip of syncedClips.map(toPlatformKickClip)) merged.set(clip.id, clip);
  for (const clip of dedicatedKickClips) {
    if (!merged.has(clip.id)) merged.set(clip.id, clip);
  }

  return Array.from(merged.values());
}

const RAW_PLATFORM_CLIPS: Record<ClipPlatform, PlatformClip[]> = {
  twitch: twitchClips,
  youtube: dedicatedYoutubeClips,
  instagram: dedicatedInstagramClips,
  kick: mergeKickClips(),
};

export function getPlatformClips(hiddenIds: string[] = []): Record<ClipPlatform, PlatformClip[]> {
  const hiddenSet = new Set(hiddenIds);
  const result: Record<ClipPlatform, PlatformClip[]> = {
    twitch: [],
    youtube: [],
    instagram: [],
    kick: [],
  };

  for (const plat of ["twitch", "youtube", "instagram", "kick"] as ClipPlatform[]) {
    result[plat] = RAW_PLATFORM_CLIPS[plat].filter((c) => !hiddenSet.has(c.id));
  }
  return result;
}

export const PLATFORM_LABELS: Record<ClipPlatform, string> = {
  twitch: "Twitch",
  youtube: "YouTube",
  instagram: "Instagram",
  kick: "Kick",
};

export const PLATFORM_CLIPS = RAW_PLATFORM_CLIPS;
