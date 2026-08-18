export type AdminAuditAction = "deleted" | "restored" | string;

export function getAdminAuditActionLabel(action: AdminAuditAction) {
  return action === "restored" ? "Restaurado" : "Eliminado";
}
