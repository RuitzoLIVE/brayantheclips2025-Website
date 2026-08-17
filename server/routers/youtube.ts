import { TRPCError } from "@trpc/server";
import { publicProcedure, router } from "../_core/trpc";

const YOUTUBE_CHANNELS_ENDPOINT = "https://www.googleapis.com/youtube/v3/channels";

const CHANNELS = [
  {
    name: "RuitzoLIVE",
    handle: "@RuitzoLIVE",
    url: "https://www.youtube.com/@RuitzoLIVE",
    description: "Canal principal de transmisiones, reacciones y videos destacados.",
  },
  {
    name: "RuitClips",
    handle: "@RuitClips",
    url: "https://www.youtube.com/@RuitClips",
    description: "Resúmenes rápidos y clips cortos de las mejores partidas.",
  },
] as const;

type YouTubeChannelResponse = {
  items?: Array<{
    id: string;
    snippet?: {
      title?: string;
      description?: string;
      customUrl?: string;
      thumbnails?: { default?: { url?: string }; medium?: { url?: string } };
    };
    statistics?: {
      viewCount?: string;
      subscriberCount?: string;
      hiddenSubscriberCount?: boolean;
      videoCount?: string;
    };
  }>;
  error?: { message?: string };
};

async function fetchChannel(handle: string) {
  const apiKey = process.env.YOUTUBE_DATA_API_KEY?.trim();
  if (!apiKey) {
    throw new TRPCError({ code: "PRECONDITION_FAILED", message: "La API de YouTube no está configurada." });
  }

  const url = new URL(YOUTUBE_CHANNELS_ENDPOINT);
  url.searchParams.set("part", "snippet,statistics");
  url.searchParams.set("forHandle", handle);
  url.searchParams.set("key", apiKey);

  const response = await fetch(url, { headers: { Accept: "application/json" } });
  const payload = await response.json() as YouTubeChannelResponse;

  if (!response.ok) {
    throw new TRPCError({
      code: response.status === 403 ? "FORBIDDEN" : "BAD_GATEWAY",
      message: payload.error?.message || "YouTube no respondió correctamente.",
    });
  }

  const channel = payload.items?.[0];
  if (!channel?.id) {
    throw new TRPCError({ code: "NOT_FOUND", message: `No se encontró el canal ${handle}.` });
  }

  return channel;
}

export const youtubeRouter = router({
  channels: publicProcedure.query(async () => {
    const results = await Promise.all(
      CHANNELS.map(async (channel) => {
        const data = await fetchChannel(channel.handle);
        const snippet = data.snippet ?? {};
        const statistics = data.statistics ?? {};
        return {
          id: data.id,
          name: channel.name,
          handle: channel.handle,
          url: channel.url,
          description: snippet.description?.trim() || channel.description,
          thumbnail: snippet.thumbnails?.medium?.url || snippet.thumbnails?.default?.url || null,
          title: snippet.title || channel.name,
          subscriberCount: statistics.hiddenSubscriberCount ? null : Number(statistics.subscriberCount || 0),
          viewCount: Number(statistics.viewCount || 0),
          videoCount: Number(statistics.videoCount || 0),
          hiddenSubscriberCount: Boolean(statistics.hiddenSubscriberCount),
          fetchedAt: new Date().toISOString(),
        };
      }),
    );

    return { channels: results };
  }),
});
