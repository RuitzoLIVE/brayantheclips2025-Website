import { describe, expect, it } from "vitest";
import {
  DISQUS_SHORTNAME,
  getDisqusEmbedUrl,
} from "../shared/disqus";

describe("Disqus configuration", () => {
  it("uses the configured shortname to build the embed script URL", () => {
    expect(DISQUS_SHORTNAME).toBe("brayantheclips2025");
    expect(getDisqusEmbedUrl()).toBe(
      "https://brayantheclips2025.disqus.com/embed.js",
    );
  });

  it("supports an explicit shortname for reusable integrations", () => {
    expect(getDisqusEmbedUrl("example-site")).toBe(
      "https://example-site.disqus.com/embed.js",
    );
  });
});
