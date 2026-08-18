import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const indexCss = readFileSync(new URL("../index.css", import.meta.url), "utf8");
const themeContext = readFileSync(new URL("../contexts/ThemeContext.tsx", import.meta.url), "utf8");

describe("theme transition", () => {
  it("animates palette changes for the temporary transition class", () => {
    expect(indexCss).toContain("html.theme-transitioning");
    expect(indexCss).toContain("transition-property: color, background-color, border-color, outline-color, box-shadow, fill, stroke;");
    expect(indexCss).toContain("transition-duration: 240ms;");
    expect(indexCss).toContain("transition-timing-function: ease-out;");
  });

  it("disables the palette transition for reduced-motion users", () => {
    expect(indexCss).toContain("@media (prefers-reduced-motion: reduce)");
    expect(indexCss).toContain("transition-duration: 0ms !important;");
  });

  it("adds and removes the transition class around the theme toggle", () => {
    expect(themeContext).toContain('document.documentElement.classList.add("theme-transitioning")');
    expect(themeContext).toContain('document.documentElement.classList.remove("theme-transitioning")');
    expect(themeContext).toContain("}, 240);");
  });
});
