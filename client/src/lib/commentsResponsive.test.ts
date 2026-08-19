import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const indexCss = readFileSync(new URL("../index.css", import.meta.url), "utf8");

describe("responsive Disqus comments panel", () => {
  it("keeps the mobile frame wide, square and readable", () => {
    expect(indexCss).toContain("@media (max-width: 639px)");
    expect(indexCss).toContain("#community #disqus-frame-container");
    expect(indexCss).toContain("width: min(100%, 32rem);");
    expect(indexCss).toContain("aspect-ratio: 1 / 1;");
    expect(indexCss).toContain("max-height: 32rem;");
  });

  it("allows the embedded thread to scroll inside the responsive frame", () => {
    expect(indexCss).toContain("#community #disqus_thread");
    expect(indexCss).toContain("min-height: 0 !important;");
    expect(indexCss).toContain("height: 100%;");
    expect(indexCss).toContain("overflow-y: auto;");
    expect(indexCss).toContain("overflow-x: hidden;");
  });

  it("uses a horizontal rectangle on desktop", () => {
    expect(indexCss).toContain("@media (min-width: 640px)");
    expect(indexCss).toContain("aspect-ratio: 16 / 10;");
    expect(indexCss).toContain("#community #disqus-frame-container");
  });
});
