import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

describe("site.appTitle", () => {
  it("expone el título configurado mediante el endpoint público", async () => {
    expect(process.env.VITE_APP_TITLE).toBe("BrayantheClips");

    const caller = appRouter.createCaller({
      user: null,
      req: {} as TrpcContext["req"],
      res: {} as TrpcContext["res"],
    });

    await expect(caller.site.appTitle()).resolves.toEqual({ title: "BrayantheClips" });
  });
});
