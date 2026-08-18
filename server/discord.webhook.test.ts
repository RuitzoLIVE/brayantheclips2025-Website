import { describe, expect, it } from "vitest";

describe("Discord webhook secret", () => {
  it("reaches the configured webhook endpoint without posting a message", async () => {
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL?.trim();
    expect(webhookUrl, "DISCORD_WEBHOOK_URL must be configured").toMatch(/^https:\/\/(discord(?:app)?\.com)\/api\/webhooks\//);

    const response = await fetch(webhookUrl!, {
      method: "GET",
      headers: { Accept: "application/json" },
    });

    expect(response.ok, `Discord webhook returned HTTP ${response.status}`).toBe(true);
  }, 15_000);
});
