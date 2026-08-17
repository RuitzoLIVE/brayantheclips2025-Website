import { describe, expect, it } from "vitest";

const YOUTUBE_CHANNELS_ENDPOINT = "https://www.googleapis.com/youtube/v3/channels";

describe("YouTube Data API credentials", () => {
  it("accepts the configured key for a lightweight public channel lookup", async () => {
    const apiKey = process.env.YOUTUBE_DATA_API_KEY;
    expect(apiKey, "YOUTUBE_DATA_API_KEY must be configured").toBeTruthy();

    const url = new URL(YOUTUBE_CHANNELS_ENDPOINT);
    url.searchParams.set("part", "id");
    url.searchParams.set("forHandle", "@RuitzoLIVE");
    url.searchParams.set("key", apiKey!);

    const response = await fetch(url);
    const body = await response.json() as { error?: { code?: number; message?: string }; items?: unknown[] };

    expect(response.ok, body.error?.message ?? "YouTube API request failed").toBe(true);
    expect(Array.isArray(body.items)).toBe(true);
  }, 15_000);
});
