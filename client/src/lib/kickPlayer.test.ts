import { describe, expect, it } from "vitest";
import { KICK_CHAT_SRC, KICK_PLAYER_SRC, KICK_THUMBNAIL_FALLBACK, shouldShowKickPlayer } from "./kickPlayer";

describe("Kick live player", () => {
  it("uses the official brayanthecrack channel URL", () => {
    expect(KICK_PLAYER_SRC).toBe("https://player.kick.com/brayanthecrack");
    expect(KICK_CHAT_SRC).toBe("https://chat.kick.cx/embed/brayanthecrack");
    expect(KICK_THUMBNAIL_FALLBACK).toContain("data:image/svg+xml");
  });

  it("renders only when the channel is explicitly live", () => {
    expect(shouldShowKickPlayer(true)).toBe(true);
    expect(shouldShowKickPlayer(false)).toBe(false);
  });

  it("does not render while live status is unavailable", () => {
    expect(shouldShowKickPlayer(undefined)).toBe(false);
    expect(shouldShowKickPlayer(null)).toBe(false);
  });
});
