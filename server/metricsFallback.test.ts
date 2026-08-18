import { describe, expect, it, vi } from "vitest";
import { fetchTwitchFallbackMetrics, fetchKickFallbackMetrics } from "./metricsFallback";

describe("metrics fallback service", () => {
  it("returns fallback metrics for twitch from twitchtracker or streamscharts", async () => {
    const metrics = await fetchTwitchFallbackMetrics();
    expect(metrics).toBeDefined();
    expect(metrics.averageViewers).toBeGreaterThan(0);
    expect(metrics.peakViewers).toBeGreaterThan(0);
    expect(metrics.url).toContain("twitchtracker.com");
  });

  it("returns fallback metrics for kick from streamscharts", async () => {
    const metrics = await fetchKickFallbackMetrics();
    expect(metrics).toBeDefined();
    expect(metrics.averageViewers).toBeGreaterThan(0);
    expect(metrics.url).toContain("streamscharts.com");
  });
});
