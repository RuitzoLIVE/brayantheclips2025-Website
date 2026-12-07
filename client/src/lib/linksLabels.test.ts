import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const linksPagePath = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "../pages/Links.tsx",
);

describe("Links page labels", () => {
  it("uses the canonical brayanthecrack and RuitzoLIVE names", async () => {
    const source = await readFile(linksPagePath, "utf8");

    expect(source).toContain('title: "brayanthecrack"');
    expect(source).toContain('title: "RuitzoLIVE"');
    expect(source).toContain("perfiles de brayanthecrack y RuitzoLIVE");
    expect(source).not.toContain('title: "Brayan The Crack"');
    expect(source).not.toContain('title: "Ruitzo Live"');
  });
});
