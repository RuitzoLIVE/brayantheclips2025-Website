import { describe, expect, it } from "vitest";
import { sortClips } from "./clipSorting";
import type { PlatformClip } from "./platformClipData";

describe("clip sorting and filtering", () => {
  const sampleClips: PlatformClip[] = [
    {
      id: "clip-1",
      platform: "twitch",
      title: "Clip antiguo popular",
      url: "https://twitch.tv/brayanthecrack/clip/1",
      metricValue: 500,
      metricLabel: "vistas",
      date: "1 year ago",
    },
    {
      id: "clip-2",
      platform: "twitch",
      title: "Clip reciente menor",
      url: "https://twitch.tv/brayanthecrack/clip/2",
      metricValue: 50,
      metricLabel: "vistas",
      date: "2 days ago",
    },
  ];

  it("sorts clips by metric descending correctly", () => {
    const sorted = sortClips(sampleClips, "metric-desc");
    expect(sorted[0].id).toBe("clip-1");
  });

  it("sorts clips by recent date correctly", () => {
    const sorted = sortClips(sampleClips, "recent");
    expect(sorted[0].id).toBe("clip-2");
  });

  it("sorts synchronized ISO dates ahead of older relative dates", () => {
    const sorted = sortClips([
      ...sampleClips,
      {
        ...sampleClips[0],
        id: "kick-new",
        platform: "kick",
        date: new Date().toISOString(),
        metricValue: 10,
      },
    ], "recent");
    expect(sorted[0].id).toBe("kick-new");
  });
});
