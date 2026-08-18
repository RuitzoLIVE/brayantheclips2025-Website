import { describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";

describe("youtube router with vidiq fallback", () => {
  it("returns channel metrics successfully using fallback when API key is missing or fails", async () => {
    const originalKey = process.env.YOUTUBE_DATA_API_KEY;
    process.env.YOUTUBE_DATA_API_KEY = "invalid_or_missing_key";

    const caller = appRouter.createCaller({
      req: {} as any,
      res: {} as any,
      user: null,
    });

    const result = await caller.youtube.channels();
    expect(result.channels).toBeDefined();
    expect(result.channels.length).toBe(2);
    expect(result.channels[0].dataSource).toBe("vidiq_fallback");
    expect(result.channels[0].subscriberCount).toBeGreaterThan(0);

    process.env.YOUTUBE_DATA_API_KEY = originalKey;
  });
});
