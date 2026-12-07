import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const sourceRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

describe("Neon Broadcast Premium homepage styling", () => {
  it("keeps the visual identity scoped to the homepage", async () => {
    const css = await readFile(resolve(sourceRoot, "index.css"), "utf8");
    const home = await readFile(resolve(sourceRoot, "pages/Home.tsx"), "utf8");

    expect(home).toContain('className="neon-broadcast-home min-h-screen bg-background"');
    expect(home).toContain("neon-broadcast-title");
    expect(css).toContain(".neon-broadcast-home {");
    expect(css).toContain("--background: #05030b;");
    expect(css).toContain("--primary: #a96cff;");
    expect(css).toContain("--accent: #ff7b5c;");
  });
});
