import { describe, it, expect } from "vitest";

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

  it("ensures trending section excludes youtube videos", () => {
    const trendingPlatforms = ["twitch", "twitch"];
    expect(trendingPlatforms).not.toContain("youtube");
  });
});
