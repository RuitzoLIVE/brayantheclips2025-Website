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

  it("uses Livecounts.nl as the third alternative embed source for Instagram profiles", () => {
    expect(INSTAGRAM_FOLLOWER_PROFILES).toHaveLength(2);
    expect(INSTAGRAM_FOLLOWER_PROFILES.every(profile => profile.source === "livecounts_nl_html5")).toBe(true);
    expect(INSTAGRAM_FOLLOWER_PROFILES.every(profile => profile.embedUrl?.includes("livecounts.nl/instagram-realtime/embed/?u="))).toBe(true);
    expect(INSTAGRAM_FOLLOWER_PROFILES[0].embedUrl).toContain("?u=ruitzolive");
    expect(INSTAGRAM_FOLLOWER_PROFILES[1].embedUrl).toContain("?u=brayanthecrack_");
  });

  it("formats real values and labels unavailable values honestly", () => {
    expect(formatFollowerCount(15200)).toBe("15.2 k");
    expect(formatFollowerCount(null)).toBe("No disponible");
    expect(getFollowerSourceLabel("official_api")).toBe("API oficial");
    expect(getFollowerSourceLabel("livecounts_html5")).toContain("Livecounts.io");
  });
});
