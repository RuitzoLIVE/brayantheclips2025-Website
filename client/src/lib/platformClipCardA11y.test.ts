import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { PlatformClipCard } from "@/components/PlatformClipCard";
import type { PlatformClip } from "./platformClipData";
import { getClipCardAriaLabels, isActivationKey } from "./platformClipCardA11y";

const sampleClip: PlatformClip = {
  id: "accessibility-1",
  platform: "youtube",
  title: "Clip destacado",
  url: "https://youtube.com/watch?v=accessibility-1",
  thumbnail: "https://example.com/thumbnail.jpg",
  date: "2026-08-18",
  metricLabel: "vistas",
  metricValue: 100,
};

describe("PlatformClipCard accessibility", () => {
  it("supports Enter and Space as activation keys", () => {
    expect(isActivationKey("Enter")).toBe(true);
    expect(isActivationKey(" ")).toBe(true);
    expect(isActivationKey("Tab")).toBe(false);
  });

  it("generates descriptive labels for card actions", () => {
    const labels = getClipCardAriaLabels("youtube", "Clip destacado");
    expect(labels.article).toContain("youtube");
    expect(labels.focus).toContain("Clip destacado");
    expect(labels.original).toContain("Clip destacado");
  });

  it("renders a focusable card with accessible labels and visible focus styles", () => {
    const markup = renderToStaticMarkup(createElement(PlatformClipCard, { clip: sampleClip, onFocus: () => undefined }));
    expect(markup).toContain('aria-label="Clip de youtube: Clip destacado"');
    expect(markup).toContain('aria-label="Abrir vista de enfoque de Clip destacado"');
    expect(markup).toContain('tabindex="0"');
    expect(markup).toContain("focus-visible:ring-2");
  });
});
