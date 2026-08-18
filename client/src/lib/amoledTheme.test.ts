import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const indexCss = readFileSync(new URL("../index.css", import.meta.url), "utf8");

describe("AMOLED dark theme", () => {
  it("uses pure black as the dark background with neutral near-black surfaces", () => {
    expect(indexCss).toContain(".dark {");
    expect(indexCss).toContain("color-scheme: dark;");
    expect(indexCss).toContain("--background: #000000;");
    expect(indexCss).toContain("--card: #0a0a0a;");
    expect(indexCss).toContain("--popover: #0b0b0b;");
    expect(indexCss).toContain("--secondary: #121212;");
    expect(indexCss).toContain("--muted: #171717;");
  });

  it("keeps readable foreground, borders, focus ring and Disqus compatibility in AMOLED", () => {
    expect(indexCss).toContain("--foreground: #f5f5f5;");
    expect(indexCss).toContain("--muted-foreground: #a3a3a3;");
    expect(indexCss).toContain("--border: #262626;");
    expect(indexCss).toContain("--ring: #c4b5fd;");
    expect(indexCss).toContain(".dark body");
    expect(indexCss).toContain("background-color: #000000;");
    expect(indexCss).toContain(".dark .disqus-compatible-colors");
    expect(indexCss).toContain("--card: #0a0a0a;");
  });

  it("does not retain the previous blue-ocean dark surfaces", () => {
    const darkBlock = indexCss.match(/\.dark\s*\{([\s\S]*?)\n\}/)?.[1] ?? "";
    expect(darkBlock).not.toContain("#1c1830");
    expect(darkBlock).not.toContain("#2d274d");
    expect(darkBlock).not.toContain("#37305a");
    expect(darkBlock).not.toContain("#473f6b");
    expect(darkBlock).not.toContain("#514a70");
  });
});
