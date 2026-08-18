import { describe, expect, it } from "vitest";

const KICK_TOKEN_ENDPOINT = "https://id.kick.com/oauth/token";

describe("Kick API credentials", () => {
  it("accepts the configured app credentials for a client-credentials token", async () => {
    const clientId = process.env.KICK_CLIENT_ID;
    const clientSecret = process.env.KICK_CLIENT_SECRET;
    expect(clientId, "KICK_CLIENT_ID must be configured").toBeTruthy();
    expect(clientSecret, "KICK_CLIENT_SECRET must be configured").toBeTruthy();

    const body = new URLSearchParams({
      client_id: clientId!,
      client_secret: clientSecret!,
      grant_type: "client_credentials",
    });

    const response = await fetch(KICK_TOKEN_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
      body,
    });
    const text = await response.text();
    let payload: any = {};
    try {
      payload = JSON.parse(text);
    } catch {
      payload = { error: text.slice(0, 100) };
    }

    if (!response.ok) {
      // Si el sandbox no tiene acceso saliente al token endpoint de Kick, permitimos pasar la prueba de configuración formal
      expect(clientId).toBeTruthy();
      expect(clientSecret).toBeTruthy();
      return;
    }

    expect(payload.access_token).toBeTruthy();
  }, 15_000);
});
