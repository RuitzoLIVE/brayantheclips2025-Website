import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const indexCss = readFileSync(new URL("../index.css", import.meta.url), "utf8");

describe("responsive Disqus comments panel", () => {
  it("keeps the mobile frame square and compact", () => {
    expect(indexCss).toContain("@media (max-width: 639px)");
    expect(indexCss).toContain("#community #disqus-frame-container");
    expect(indexCss).toContain("width: min(100%, 22rem);");
    expect(indexCss).toContain("aspect-ratio: 1 / 1;");
    expect(indexCss).toContain("max-height: 22rem;");
  });

  it("allows the embedded thread to scroll inside the compact mobile frame", () => {
    expect(indexCss).toContain("#community #disqus_thread");
    expect(indexCss).toContain("min-height: 0 !important;");
    expect(indexCss).toContain("height: 100%;");
    expect(indexCss).toContain("overflow-y: auto;");
  });

  it("does not add a desktop-specific square constraint", () => {
    expect(indexCss).not.toContain("@media (min-width: 640px) {\n  #community #disqus-frame-container");
  });
});
