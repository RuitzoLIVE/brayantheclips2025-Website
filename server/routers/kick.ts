import { TRPCError } from "@trpc/server";
import { publicProcedure, router } from "../_core/trpc";

const KICK_OAUTH_TOKEN_ENDPOINT = "https://id.kick.com/oauth/token";
const KICK_CHANNELS_ENDPOINT = "https://api.kick.com/public/v1/channels";
const KICK_PUBLIC_CLIPS_ENDPOINT = "https://kick.com/api/v2/channels/brayanthecrack/clips";

let cachedAppToken: { value: string; expiresAt: number } | null = null;

type KickTokenResponse = {
  access_token?: string;
  expires_in?: number;
  error?: string;
  message?: string;
};

export function normalizeKickDate(value: string | null | undefined) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime()) || date.getUTCFullYear() < 2000) return null;
  return date.toISOString();
}

type KickChannelResponse = {
  data?: Array<{
    broadcaster_user_id?: number;
    slug?: string;
    channel_description?: string;
    banner_picture?: string;
    category?: { id?: number; name?: string; thumbnail?: string } | null;
    stream_title?: string;
    stream?: {
      is_live?: boolean;
      viewer_count?: number;
      title?: string;
      thumbnail?: string;
      url?: string;
      start_time?: string;
      language?: string;
    } | null;
  }>;
  message?: string;
};

type KickClipsResponse = {
  clips?: Array<{
    id?: string;
    title?: string;
    thumbnail_url?: string;
    duration?: number;
    views?: number;
    view_count?: number;
    likes_count?: number;
    created_at?: string;
    category?: { name?: string } | null;
    channel?: { slug?: string; username?: string } | null;
  }>;
};

type KickClip = NonNullable<KickClipsResponse["clips"]>[number];

function formatClipDuration(seconds: number | undefined) {
  const totalSeconds = Math.max(0, Math.round(seconds ?? 0));
  return `${Math.floor(totalSeconds / 60)}:${String(totalSeconds % 60).padStart(2, "0")}`;
}

export function normalizeKickClip(clip: KickClip) {
  if (!clip.id || !clip.thumbnail_url) return null;
  const slug = clip.channel?.slug || clip.channel?.username || "brayanthecrack";
  return {
    id: clip.id,
    title: clip.title?.trim() || "Clip de brayanthecrack",
    url: `https://kick.com/${slug}/clips/${clip.id}`,
    thumbnail: clip.thumbnail_url,
    duration: formatClipDuration(clip.duration),
    views: Math.max(0, clip.views ?? clip.view_count ?? 0),
    category: clip.category?.name || "Kick",
    date: clip.created_at || "",
  };
}

async function getKickAppToken() {
  const now = Date.now();
  if (cachedAppToken && cachedAppToken.expiresAt > now + 30_000) return cachedAppToken.value;

  const clientId = process.env.KICK_CLIENT_ID?.trim();
  const clientSecret = process.env.KICK_CLIENT_SECRET?.trim();
  if (!clientId || !clientSecret) {
    throw new TRPCError({ code: "PRECONDITION_FAILED", message: "La API oficial de Kick no está configurada." });
  }

  const body = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    grant_type: "client_credentials",
  });
  const response = await fetch(KICK_OAUTH_TOKEN_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
    body,
  });
  const text = await response.text();
  let payload: KickTokenResponse = {};
  try {
    payload = JSON.parse(text);
  } catch {
    payload = { message: text.slice(0, 100) || "Error de red o respuesta HTML no JSON" };
  }
  if (!response.ok || !payload.access_token) {
    throw new TRPCError({ code: "UNAUTHORIZED", message: payload.message || payload.error || "Kick rechazó las credenciales de la aplicación." });
  }

  cachedAppToken = {
    value: payload.access_token,
    expiresAt: now + Math.max((payload.expires_in ?? 3600) - 60, 60) * 1000,
  };
  return payload.access_token;
}

export const kickRouter = router({
  channel: publicProcedure.query(async () => {
    const token = await getKickAppToken();
    const url = new URL(KICK_CHANNELS_ENDPOINT);
    url.searchParams.append("slug", "brayanthecrack");

    const response = await fetch(url, {
      headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
    });
    const payload = await response.json() as KickChannelResponse;
    if (!response.ok) {
      throw new TRPCError({ code: response.status === 401 ? "UNAUTHORIZED" : "BAD_GATEWAY", message: payload.message || "Kick no respondió correctamente." });
    }

    const channel = payload.data?.[0];
    if (!channel?.slug) {
      throw new TRPCError({ code: "NOT_FOUND", message: "No se encontró el canal público de Kick." });
    }

    return {
      broadcasterUserId: channel.broadcaster_user_id ?? null,
      slug: channel.slug,
      url: `https://kick.com/${channel.slug}`,
      description: channel.channel_description || "Canal público de brayanthecrack en Kick.",
      bannerPicture: channel.banner_picture || null,
      category: channel.category?.name || null,
      categoryThumbnail: channel.category?.thumbnail || null,
      streamTitle: channel.stream_title || channel.stream?.title || null,
      isLive: Boolean(channel.stream?.is_live),
      viewerCount: channel.stream?.viewer_count ?? 0,
      streamThumbnail: channel.stream?.thumbnail || null,
      streamUrl: channel.stream?.url || `https://kick.com/${channel.slug}`,
      streamStartedAt: normalizeKickDate(channel.stream?.start_time),
      language: channel.stream?.language || null,
      fetchedAt: new Date().toISOString(),
      clipsAvailableFromOfficialApi: false,
      clipsMessage: "La documentación pública actual de Kick no expone un endpoint oficial de listado de clips; se mantiene el enlace al canal sin inventar clips.",
    };
  }),
  clips: publicProcedure.query(async () => {
    const url = new URL(KICK_PUBLIC_CLIPS_ENDPOINT);
    url.searchParams.set("sort", "date");
    url.searchParams.set("time", "all");

    const response = await fetch(url, {
      headers: { Accept: "application/json", "User-Agent": "BrayantheClips/1.0" },
    });
    if (!response.ok) {
      throw new TRPCError({ code: "BAD_GATEWAY", message: "Kick no respondió con clips públicos." });
    }

    const payload = await response.json() as KickClipsResponse;
    const clips = (payload.clips ?? []).map(normalizeKickClip).filter((clip): clip is NonNullable<typeof clip> => Boolean(clip));
    return {
      clips,
      source: "kick_public_web_endpoint" as const,
      fetchedAt: new Date().toISOString(),
    };
  }),
});
