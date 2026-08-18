import { afterEach, describe, expect, it, vi } from "vitest";
import { notifyDiscordClipChange } from "./discord";

describe("Discord clip notifications", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("posts an embed when a clip is added without exposing the webhook URL in the payload", async () => {
    process.env.DISCORD_WEBHOOK_URL = "https://discord.com/api/webhooks/test/token";
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
    vi.stubGlobal("fetch", fetchMock);

    const result = await notifyDiscordClipChange({
      action: "added",
      title: "Clip de prueba",
      platform: "youtube",
      url: "https://www.youtube.com/watch?v=test",
      metricValue: 10,
      metricLabel: "vistas",
      actor: "owner@example.com",
    });

    expect(result.sent).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [, init] = fetchMock.mock.calls[0];
    expect(init.method).toBe("POST");
    expect(init.body).not.toContain("https://discord.com/api/webhooks/test/token");
    expect(init.body).toContain("Clip de prueba");
  });

  it("does not fail a clip operation when the webhook is absent", async () => {
    delete process.env.DISCORD_WEBHOOK_URL;
    const result = await notifyDiscordClipChange({
      action: "deleted",
      title: "Clip eliminado",
      platform: "kick",
      url: "https://kick.com/brayanthecrack",
      actor: "owner@example.com",
    });

    expect(result.sent).toBe(false);
    expect(result.reason).toBe("missing_webhook");
  });
});
