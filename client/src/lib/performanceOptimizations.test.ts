import { describe, expect, it } from "vitest";
import { readFile } from "node:fs/promises";
import path from "node:path";

const projectRoot = path.resolve(import.meta.dirname, "../../..");

async function readSource(relativePath: string) {
  return readFile(path.join(projectRoot, relativePath), "utf8");
}

describe("optimizaciones de PageSpeed", () => {
  it("carga Disqus solo al acercarse a la sección de comentarios", async () => {
    const source = await readSource("client/src/components/DeferredDisqusComments.tsx");

    expect(source).toContain('lazy(() => import("@/components/DisqusComments"))');
    expect(source).toContain("IntersectionObserver");
    expect(source).toContain('rootMargin: "600px 0px"');
  });

  it("divide las páginas para no enviar el panel administrativo en la portada", async () => {
    const source = await readSource("client/src/App.tsx");

    expect(source).toContain('lazy(() => import("./pages/AdminDashboard"))');
    expect(source).toContain("<Suspense fallback={<RouteLoading />}");
  });

  it("mantiene el manifiesto de rutas público para el runtime Webdev", async () => {
    const manifest = JSON.parse(await readSource("client/public/manus-routes.json"));

    expect(manifest.routes).toEqual(expect.arrayContaining([
      expect.objectContaining({ path: "/", title: "BrayantheClips" }),
      expect.objectContaining({ path: "/redes-sociales", title: "Hub Social" }),
    ]));
  });

  it("publica resúmenes válidos para agentes sin fingir herramientas inexistentes", async () => {
    const llms = await readSource("client/public/llms.txt");
    const ard = JSON.parse(await readSource("client/public/.well-known/ard.json"));

    expect(llms).toContain("# BrayantheClips");
    expect(llms).toContain("https://brayantheclips2025.manus.space/redes-sociales");
    expect(ard).toEqual({ entries: [] });
  });

  it("distingue los enlaces repetidos de Tendencias con nombres accesibles", async () => {
    const source = await readSource("client/src/components/TrendingSection.tsx");

    expect(source).toContain("aria-label={`Ver clip ${item.rank}: ${item.title} en ${item.platform}`}");
    expect(source).toContain("Ver clip de {item.platform}");
  });
});
