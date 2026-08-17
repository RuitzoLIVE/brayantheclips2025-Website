import { describe, expect, it } from "vitest";
import { AVAILABILITY_NOTICE_STYLES, KICK_STREAM_NOTICE, TWITCH_BAN_NOTICE } from "./availabilityNotices";

describe("avisos de disponibilidad", () => {
  it("informa el baneo temporal del canal de Twitch", () => {
    expect(TWITCH_BAN_NOTICE).toBe(
      "El Canal De Twitch de Brayan Fue baneado Por Incumplir las normas de la comunidad, Regresará en algunos meses hasta que lo desbaneén."
    );
  });

  it("informa los streams alternativos en Kick", () => {
    expect(KICK_STREAM_NOTICE).toContain("Streams En Kick");
  });

  it("usa fondos intensos y texto blanco para preservar la legibilidad", () => {
    expect(AVAILABILITY_NOTICE_STYLES.twitch).toContain("bg-red-700");
    expect(AVAILABILITY_NOTICE_STYLES.twitch).toContain("text-white");
    expect(AVAILABILITY_NOTICE_STYLES.kick).toContain("bg-emerald-700");
    expect(AVAILABILITY_NOTICE_STYLES.kick).toContain("text-white");
  });
});
