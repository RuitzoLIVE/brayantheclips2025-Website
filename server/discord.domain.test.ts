import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const verificationFile = resolve(
  projectRoot,
  "client/public/.well-known/discord",
);

const verificationToken = "dh=f643a22aaadabd69586c5e039378c159a0dac2dc";

describe("Discord HTTPS domain verification", () => {
  it("serves only the exact verification token as plain text", async () => {
    const content = await readFile(verificationFile, "utf8");

    expect(content).toBe(`${verificationToken}\n`);
    expect(content).not.toContain("<html");
    expect(content).not.toContain("<body");
  });
});
