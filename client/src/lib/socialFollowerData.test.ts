import { describe, expect, it } from "vitest";
import {
  INSTAGRAM_FOLLOWER_PROFILES,
  SOCIAL_FOLLOWER_FALLBACKS,
  formatFollowerCount,
  getFollowerSourceLabel,
} from "./socialFollowerData";

describe("social follower counter sources", () => {
  it("uses Livecounts HTML5 embeds for public Kick and Twitch fallback counters", () => {
    expect(SOCIAL_FOLLOWER_FALLBACKS.kick.source).toBe("livecounts_html5");
    expect(SOCIAL_FOLLOWER_FALLBACKS.kick.embedUrl).toContain("livecounts.io/embed/kick-live-follower-counter/brayanthecrack");
    expect(SOCIAL_FOLLOWER_FALLBACKS.twitch.source).toBe("livecounts_html5");
    expect(SOCIAL_FOLLOWER_FALLBACKS.twitch.embedUrl).toContain("livecounts.io/embed/twitch-live-follower-counter/brayanthecrack");
  });

  it("does not fabricate Instagram follower numbers when no compatible source exists", () => {
    expect(INSTAGRAM_FOLLOWER_PROFILES).toHaveLength(2);
    expect(INSTAGRAM_FOLLOWER_PROFILES.every(profile => profile.source === "unavailable")).toBe(true);
    expect(INSTAGRAM_FOLLOWER_PROFILES.every(profile => profile.unavailableReason)).toBe(true);
  });

  it("formats real values and labels unavailable values honestly", () => {
    expect(formatFollowerCount(15200)).toBe("15.2 k");
    expect(formatFollowerCount(null)).toBe("No disponible");
    expect(getFollowerSourceLabel("official_api")).toBe("API oficial");
    expect(getFollowerSourceLabel("livecounts_html5")).toContain("Livecounts.io");
  });
});
