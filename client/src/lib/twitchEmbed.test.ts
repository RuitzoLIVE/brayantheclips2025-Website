import { describe, expect, it } from "vitest";
import { clips } from "./clipsData";
import { getTwitchClipEmbedUrl, getTwitchClipSlug } from "./twitchEmbed";

describe("Twitch clip previews", () => {
  const clipUrl = "https://www.twitch.tv/brayanthecrack/clip/CaringShyMelonWOOP-Zjk3T05mTv4Z27Qb";

  it("obtiene el slug real de un enlace de clip", () => {
    expect(getTwitchClipSlug(clipUrl)).toBe("CaringShyMelonWOOP-Zjk3T05mTv4Z27Qb");
  });

  it("genera un reproductor oficial con parent, sin autoplay y silenciado", () => {
    expect(getTwitchClipEmbedUrl(clipUrl, "brayantheclips2025.manus.space")).toBe(
      "https://clips.twitch.tv/embed?clip=CaringShyMelonWOOP-Zjk3T05mTv4Z27Qb&parent=brayantheclips2025.manus.space&autoplay=false&muted=true",
    );
  });

  it("no genera una vista previa si el enlace no corresponde a un clip", () => {
    expect(getTwitchClipEmbedUrl("https://www.twitch.tv/brayanthecrack", "example.com")).toBeNull();
  });

  it("conserva miniaturas estáticas reales cuando Twitch las expone", () => {
    const staticThumbnails = clips.filter((clip) => clip.thumbnail);

    expect(staticThumbnails).toHaveLength(5);
    expect(staticThumbnails.every((clip) => clip.thumbnail?.startsWith("https://static-cdn.jtvnw.net/"))).toBe(true);
  });
});
