import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const footerPath = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "../components/SiteFooter.tsx"
);

const publicPagePaths = [
  "../pages/Home.tsx",
  "../pages/Links.tsx",
  "../pages/SearchPage.tsx",
  "../pages/SocialMedia.tsx",
  "../pages/NotFound.tsx",
] as const;

describe("SiteFooter", () => {
  it("mantiene las páginas hermanas y sus enlaces externos seguros", async () => {
    const source = await readFile(footerPath, "utf8");

    expect(source).toContain('name: "RuitzoLIVE"');
    expect(source).toContain('url: "https://ruitzolive.blogspot.com"');
    expect(source).toContain('name: "RuitzoLIVE 2.0"');
    expect(source).toContain('url: "https://ruitzolive-3udqnblu.manus.space/"');
    expect(source).toContain("Páginas Hermanas");
    expect(source).toContain('target="_blank"');
    expect(source).toContain('rel="noopener noreferrer"');
  });

  it("usa el componente compartido en todas las páginas públicas", async () => {
    const sources = await Promise.all(
      publicPagePaths.map(relativePath =>
        readFile(resolve(dirname(footerPath), relativePath), "utf8")
      )
    );

    for (const source of sources) {
      expect(source).toContain("SiteFooter");
      expect(source).not.toMatch(/<footer\s/);
    }
  });
});
