import { describe, expect, it } from "vitest";
import { getAdminAuditActionLabel } from "./adminAuditCopy";

describe("admin audit copy", () => {
  it("labels deletion actions", () => {
    expect(getAdminAuditActionLabel("deleted")).toBe("Eliminado");
  });

  it("labels restoration actions", () => {
    expect(getAdminAuditActionLabel("restored")).toBe("Restaurado");
  });
});
