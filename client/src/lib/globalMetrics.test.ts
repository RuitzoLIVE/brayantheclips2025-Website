import { describe, expect, it } from "vitest";
import { summarizeGlobalMetrics } from "./globalMetrics";

describe("global metrics", () => {
  it("sums metrics from all available platforms", () => {
    expect(summarizeGlobalMetrics([{ metricValue: 100 }, { metricValue: 25 }, { metricValue: 5 }])).toEqual({
      count: 3,
      total: 130,
      mostPopular: 100,
    });
  });

  it("does not allow negative metrics to reduce the global total", () => {
    expect(summarizeGlobalMetrics([{ metricValue: -10 }, { metricValue: 20 }]).total).toBe(20);
  });

  it("excludes metrics from unavailable platforms", () => {
    const available = new Set(["youtube"]);
    const summary = summarizeGlobalMetrics(
      [{ metricValue: 100, platform: "twitch" }, { metricValue: 25, platform: "youtube" }],
      available,
    );
    expect(summary.total).toBe(25);
    expect(summary.count).toBe(1);
  });
});
