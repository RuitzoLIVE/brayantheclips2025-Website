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
      actor: "Brayan Administrador",
    });

    expect(result.sent).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [, init] = fetchMock.mock.calls[0];
    expect(init.method).toBe("POST");
    expect(init.body).not.toContain("https://discord.com/api/webhooks/test/token");
    expect(init.body).not.toContain("@");
    expect(init.body).toContain("Brayan Administrador");
    expect(init.body).toContain("Clip de prueba");
  });

  it("redacts an accidental email actor before building the embed", async () => {
    process.env.DISCORD_WEBHOOK_URL = "https://discord.com/api/webhooks/test/token";
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
    vi.stubGlobal("fetch", fetchMock);

    await notifyDiscordClipChange({
      action: "deleted",
      title: "Clip eliminado",
      platform: "kick",
      url: "https://kick.com/brayanthecrack",
      actor: "owner@example.com",
    });

    const [, init] = fetchMock.mock.calls[0];
    expect(init.body).not.toContain("owner@example.com");
    expect(init.body).toContain("Owner");
  });

  it("sends a blue restoration notification using the administrator name", async () => {
    process.env.DISCORD_WEBHOOK_URL = "https://discord.com/api/webhooks/test/token";
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
    vi.stubGlobal("fetch", fetchMock);

    const result = await notifyDiscordClipChange({
      action: "restored",
      title: "Clip restaurado",
      platform: "youtube",
      url: "Estático (youtube-1)",
      actor: "Brayan Administrador",
    });

    expect(result.sent).toBe(true);
    const [, init] = fetchMock.mock.calls[0];
    expect(init.body).toContain("Clip restaurado");
    expect(init.body).toContain("Brayan Administrador");
    expect(init.body).toContain("\"color\":3900150");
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
