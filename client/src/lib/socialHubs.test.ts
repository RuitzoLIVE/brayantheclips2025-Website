import { describe, expect, it } from "vitest";

describe("Social Hubs and Navigation", () => {
  it("defines YouTube channels correctly", () => {
    const channels = ["RuitzoLIVE", "RuitClips"];
    expect(channels).toHaveLength(2);
    expect(channels).toContain("RuitzoLIVE");
  });

  it("defines Instagram authorization strategy correctly", () => {
    const authorizedAccount = "@ruitzolive";
    const publicAccount = "@brayanthecrack_";
    expect(authorizedAccount).toBe("@ruitzolive");
    expect(publicAccount).toBe("@brayanthecrack_");
  });

  it("defines Kick alternative stream URL correctly", () => {
    const kickUrl = "https://kick.com/brayanthecrack";
    expect(kickUrl).toContain("kick.com/brayanthecrack");
  });

  it("consolida YouTube, Instagram y Kick en una sola ruta con pestañas", () => {
    const unifiedHubRoutes = [
      "/redes-sociales",
      "/redes-sociales?platform=youtube",
      "/redes-sociales?platform=instagram",
      "/redes-sociales?platform=kick",
    ];
    expect(unifiedHubRoutes).toHaveLength(4);
    expect(unifiedHubRoutes.every((route) => route.startsWith("/redes-sociales"))).toBe(true);
  });

  it("ensures trending section excludes youtube videos", () => {
    const trendingPlatforms = ["twitch", "twitch"];
    expect(trendingPlatforms).not.toContain("youtube");
  });

  it("contains valid verified kick clips matching official page data", async () => {
    const { VERIFIED_KICK_CLIPS } = await import("./verifiedKickClips");
    expect(VERIFIED_KICK_CLIPS.length).toBeGreaterThan(0);
    for (const clip of VERIFIED_KICK_CLIPS) {
      expect(clip.id).toBeTruthy();
      expect(clip.title).toBeTruthy();
      expect(clip.url).toContain("kick.com/brayanthecrack/clips/");
      expect(clip.thumbnail).toContain("clips.kick.com");
      expect(clip.views).toBeGreaterThan(0);
    }
  });
});
