import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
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

describe("youtube.channels", () => {
  it("returns live metrics for RuitzoLIVE and RuitClips", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    const result = await caller.youtube.channels();

    expect(result.channels).toHaveLength(2);
    expect(result.channels.map((channel) => channel.handle)).toEqual(["@RuitzoLIVE", "@RuitClips"]);
    for (const channel of result.channels) {
      expect(channel.id).toBeTruthy();
      expect(channel.viewCount).toBeGreaterThanOrEqual(0);
      expect(channel.videoCount).toBeGreaterThanOrEqual(0);
      expect(channel.fetchedAt).toMatch(/T/);
    }
  }, 15_000);
});
