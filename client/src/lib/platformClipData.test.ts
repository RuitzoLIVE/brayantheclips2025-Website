import { describe, expect, it } from "vitest";
import { mergeKickClips, PLATFORM_CLIPS } from "./platformClipData";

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

  it("prioritizes synchronized Kick clips and keeps verified fallbacks", () => {
    const synced = {
      id: "clip_new",
      title: "Nuevo clip sincronizado",
      url: "https://kick.com/brayanthecrack/clips/clip_new",
      thumbnail: "https://clips.kick.com/new.webp",
      duration: "0:20",
      views: 120,
      category: "Just Chatting",
      date: "2026-12-10T00:00:00.000Z",
    };

    const merged = mergeKickClips([synced]);
    expect(merged[0]).toMatchObject({ id: "kick-clip_new", metricValue: 120, platform: "kick" });
    expect(merged.some((clip) => clip.id === "kick-clip_01JQGBBB0Z96D19T967HM4VG67")).toBe(true);
  });
});
