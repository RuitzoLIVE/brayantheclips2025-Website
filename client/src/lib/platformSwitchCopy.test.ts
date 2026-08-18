import { describe, expect, it } from "vitest";
import { TWITCH_UNAVAILABLE_TOOLTIP } from "./platformSwitchCopy";

describe("platform switch copy", () => {
  it("explains why Twitch is unavailable and points to alternative platforms", () => {
    expect(TWITCH_UNAVAILABLE_TOOLTIP).toContain("Twitch");
    expect(TWITCH_UNAVAILABLE_TOOLTIP).toContain("suspendido");
    expect(TWITCH_UNAVAILABLE_TOOLTIP).toContain("YouTube");
    expect(TWITCH_UNAVAILABLE_TOOLTIP).toContain("Kick");
  });
});
