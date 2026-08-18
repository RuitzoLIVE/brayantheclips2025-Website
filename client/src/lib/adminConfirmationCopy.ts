export type AdminConfirmationKind = "delete" | "restore";

export function getAdminConfirmationCopy(kind: AdminConfirmationKind, title?: string) {
  const clipTitle = title || "seleccionado";
  if (kind === "restore") {
    return {
      title: "¿Restaurar este clip?",
      description: `El clip «${clipTitle}» volverá a aparecer en la galería pública.`,
      actionLabel: "Sí, restaurar",
    };
  }

  return {
    title: "¿Confirmar eliminación?",
    description: `El clip «${clipTitle}» dejará de mostrarse en el sitio. Esta acción puede revertirse para clips estáticos desde este panel.`,
    actionLabel: "Sí, eliminar",
  };
}
