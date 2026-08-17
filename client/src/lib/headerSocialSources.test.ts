import { describe, expect, it } from "vitest";
import { HEADER_SOCIAL_SOURCES } from "./headerSocialSources";

describe("fuentes individuales del encabezado", () => {
  it("mantiene los cuatro destinos de YouTube e Instagram", () => {
    expect(HEADER_SOCIAL_SOURCES.map((source) => source.label)).toEqual([
      "RuitzoLIVE",
      "RuitClips",
      "@ruitzolive",
      "@brayanthecrack_",
    ]);
    expect(HEADER_SOCIAL_SOURCES.every((source) => /youtube\.com|instagram\.com/.test(source.href))).toBe(true);
  });

  it("no añade una fuente de Twitch mientras esté temporalmente baneado", () => {
    expect(HEADER_SOCIAL_SOURCES.some((source) => source.href.includes("twitch.tv"))).toBe(false);
  });
});
