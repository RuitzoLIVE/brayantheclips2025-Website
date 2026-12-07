import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const libRoot = dirname(fileURLToPath(import.meta.url));

async function readSource(relativePath: string) {
  return readFile(resolve(libRoot, "..", relativePath), "utf8");
}

describe("hub social unificado", () => {
  it("mantiene una única entrada de navegación para las tres plataformas", async () => {
    const app = await readSource("App.tsx");
    const tabs = await readSource("components/UnifiedSocialHubTabs.tsx");

    expect(app).toContain('<Route path={"/redes-sociales"} component={SocialMedia} />');
    expect(app).toContain('<Route path={"/youtube"} component={SocialMedia} />');
    expect(app).toContain('<Route path={"/instagram"} component={SocialMedia} />');
    expect(app).toContain('<Route path={"/kickhub"} component={SocialMedia} />');
    expect(tabs).toContain("Todas las redes");
    expect(tabs).toContain("YouTube");
    expect(tabs).toContain("Instagram");
    expect(tabs).toContain("Kick");
  });
});
