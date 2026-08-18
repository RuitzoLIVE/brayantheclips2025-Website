import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import { normalizeKickDate } from "./routers/kick";
import type { TrpcContext } from "./_core/context";

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("kick.channel", () => {
  it("normalizes missing and sentinel stream dates as absent", () => {
    expect(normalizeKickDate(undefined)).toBeNull();
    expect(normalizeKickDate("")).toBeNull();
    expect(normalizeKickDate("0001-01-01T00:00:00Z")).toBeNull();
    expect(normalizeKickDate("2026-08-18T04:00:00Z")).toBe("2026-08-18T04:00:00.000Z");
  });
  it("returns public channel data without exposing credentials", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    const result = await caller.kick.channel();

    expect(result.slug).toBe("brayanthecrack");
    expect(result.url).toBe("https://kick.com/brayanthecrack");
    expect(typeof result.isLive).toBe("boolean");
    expect(result.viewerCount).toBeGreaterThanOrEqual(0);
    if (!result.isLive) expect(result.streamStartedAt).toBeNull();
    expect(result.clipsAvailableFromOfficialApi).toBe(false);
    expect(result).not.toHaveProperty("clientSecret");
    expect(result).not.toHaveProperty("accessToken");
  }, 15_000);
});
