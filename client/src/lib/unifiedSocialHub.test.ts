import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const srcRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

async function readSource(relativePath: string) {
  return readFile(resolve(srcRoot, relativePath), "utf8");
}

describe("hub social único", () => {
  it("renderiza las tres plataformas como secciones continuas sin pestañas", async () => {
    const socialMedia = await readSource("pages/SocialMedia.tsx");

    expect(socialMedia).toContain("<YouTubeHub embedded />");
    expect(socialMedia).toContain("<InstagramHub embedded />");
    expect(socialMedia).toContain("<KickHub embedded />");
    expect(socialMedia).not.toContain("UnifiedSocialHubTabs");
  });

  it("deja un único acceso Hub Social en el menú de la portada", async () => {
    const home = await readSource("pages/Home.tsx");
    const dropdown = await readSource("components/SocialDropdown.tsx");

    expect(home).toContain('href="/redes-sociales"');
    expect(home).toContain("Hub Social");
    expect(home).not.toContain("YouTube Hub");
    expect(home).not.toContain("Instagram Hub");
    expect(home).not.toContain("Kick Hub");
    expect(dropdown).toContain("Hub Social");
    expect(dropdown).not.toContain("ChevronDown");
  });
});
