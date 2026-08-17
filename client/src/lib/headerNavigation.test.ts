import { describe, expect, it } from "vitest";
import { HEADER_INTERNAL_LINKS, MOBILE_MENU_LABEL } from "./headerNavigation";

describe("navegación responsive del encabezado", () => {
  it("define un único botón de menú para móvil", () => {
    expect(MOBILE_MENU_LABEL).toBe("Menú");
  });

  it("conserva los accesos internos de búsqueda y redes sociales", () => {
    expect(HEADER_INTERNAL_LINKS).toEqual([
      { label: "Buscar", href: "/buscar" },
      { label: "Redes Sociales", href: "/enlaces" },
    ]);
  });
});
