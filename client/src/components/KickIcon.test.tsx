import { describe, it, expect } from "vitest";
import React from "react";
import { renderToString } from "react-dom/server";
import { KickIcon } from "./KickIcon";

describe("KickIcon Component", () => {
  it("renders an SVG with aria-hidden and correct class", () => {
    const html = renderToString(<KickIcon className="w-5 h-5 text-emerald-500" />);
    expect(html).toContain("<svg");
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain("w-5 h-5 text-emerald-500");
  });

  it("uses the official KICK mark and brand green", () => {
    const html = renderToString(<KickIcon />);
    expect(html).toContain('viewBox="0 0 20.52 24"');
    expect(html).toContain('fill="#53FC18"');
    expect(html).toContain('fill-rule="evenodd"');
  });
});
