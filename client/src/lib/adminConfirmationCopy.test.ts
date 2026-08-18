import { describe, expect, it } from "vitest";
import { getAdminConfirmationCopy } from "./adminConfirmationCopy";

describe("admin confirmation copy", () => {
  it("explains deletion and names the selected clip", () => {
    const copy = getAdminConfirmationCopy("delete", "Clip importante");
    expect(copy.title).toContain("eliminación");
    expect(copy.description).toContain("Clip importante");
    expect(copy.actionLabel).toBe("Sí, eliminar");
  });

  it("explains restoration and names the selected clip", () => {
    const copy = getAdminConfirmationCopy("restore", "Clip oculto");
    expect(copy.title).toContain("Restaurar");
    expect(copy.description).toContain("Clip oculto");
    expect(copy.actionLabel).toBe("Sí, restaurar");
  });
});
