import { describe, expect, it } from "vitest";
import { SOCIAL_DIRECTORY_ENTRIES } from "./socialDirectory";

describe("directorio general de redes", () => {
  it("apunta cada plataforma disponible al hub social unificado", () => {
    expect(SOCIAL_DIRECTORY_ENTRIES.filter((entry) => entry.status === "available").map((entry) => entry.route)).toEqual([
      "/redes-sociales?platform=youtube",
      "/redes-sociales?platform=instagram",
      "/redes-sociales?platform=kick",
    ]);
  });

  it("no contiene galerías ni datos de clips duplicados", () => {
    expect(SOCIAL_DIRECTORY_ENTRIES.every((entry) => !("clips" in entry) && !("videos" in entry) && !("reels" in entry))).toBe(true);
  });

  it("mantiene Twitch visible como estado no disponible sin enlace activo", () => {
    const twitch = SOCIAL_DIRECTORY_ENTRIES.find((entry) => entry.id === "twitch");
    expect(twitch).toMatchObject({ route: null, status: "temporarily_unavailable" });
  });
});
