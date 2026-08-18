import axios from "axios";
import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchTwitchFallbackMetrics, fetchKickFallbackMetrics } from "./metricsFallback";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("metrics fallback service", () => {
  it("returns fallback metrics for twitch from twitchtracker", async () => {
    vi.spyOn(axios, "get").mockResolvedValueOnce({
      data: "<span>123 Average viewers</span><span>456 Peak viewers</span>",
    } as never);

    const metrics = await fetchTwitchFallbackMetrics();
    expect(metrics.source).toBe("twitchtracker");
    expect(metrics.averageViewers).toBe(123);
    expect(metrics.peakViewers).toBe(456);
    expect(metrics.url).toContain("twitchtracker.com");
  });

  it("returns fallback metrics for kick from streamscharts", async () => {
    vi.spyOn(axios, "get").mockResolvedValueOnce({
      data: "<span>35 Average Viewers</span><span>120 Peak Viewers</span>",
    } as never);

    const metrics = await fetchKickFallbackMetrics();
    expect(metrics.source).toBe("streamscharts");
    expect(metrics.averageViewers).toBe(35);
    expect(metrics.peakViewers).toBe(120);
    expect(metrics.url).toContain("streamscharts.com");
  });
});
