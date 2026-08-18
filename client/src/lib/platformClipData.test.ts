import { describe, expect, it } from "vitest";
import { PLATFORM_CLIPS } from "./platformClipData";

describe("platform clip data", () => {
  it("only exposes verified URLs for each platform", () => {
    for (const [platform, clips] of Object.entries(PLATFORM_CLIPS)) {
      expect(new Set(clips.map((clip) => clip.url)).size).toBe(clips.length);
      for (const clip of clips) {
        expect(clip.title.trim()).not.toBe("");
        expect(clip.url).toMatch(/^https:\/\//);
        expect(clip.metricValue).toBeGreaterThanOrEqual(0);
        expect(clip.platform).toBe(platform);
      }
    }
  });

  it("keeps third-party uploaders when the source content is dedicated to Brayan", () => {
    const twitchClip = PLATFORM_CLIPS.twitch.find((clip) => clip.title.includes("Brayan"));
    expect(twitchClip).toBeDefined();
    expect(twitchClip?.description).toContain("brayanthecrack");
  });

  it("does not include placeholder YouTube URLs", () => {
    expect(PLATFORM_CLIPS.youtube.every((clip) => !clip.url.includes("abc123") && !clip.url.includes("ghi456"))).toBe(true);
  });

  it("uses the curated verified source lists for external platforms", () => {
    expect(PLATFORM_CLIPS.youtube.map((clip) => clip.id)).toEqual(["youtube-1"]);
    expect(PLATFORM_CLIPS.instagram.map((clip) => clip.id)).toEqual(["instagram-2", "instagram-3"]);
    expect(PLATFORM_CLIPS.kick).toHaveLength(9);
  });
});
