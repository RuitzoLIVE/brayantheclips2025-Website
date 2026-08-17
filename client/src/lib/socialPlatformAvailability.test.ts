import { describe, expect, it } from "vitest";
import {
  PRIORITIZED_SOCIAL_PLATFORMS,
  TEMPORARY_TWITCH_NOTICE,
} from "./socialPlatformAvailability";

describe("prioridad temporal de redes", () => {
  it("comunica el baneo temporal de Twitch", () => {
    expect(TEMPORARY_TWITCH_NOTICE).toContain("temporalmente baneado");
  });

  it("prioriza YouTube e Instagram mientras Twitch no está disponible", () => {
    expect(PRIORITIZED_SOCIAL_PLATFORMS).toEqual(["youtube", "instagram"]);
  });
});
