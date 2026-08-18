import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { ShieldAlert, ShieldCheck, Plus, Trash2, Users, ArrowLeft, Loader2, Video, History } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { toast } from "sonner";
import { PLATFORM_CLIPS } from "@/lib/platformClipData";
import { getAdminConfirmationCopy } from "@/lib/adminConfirmationCopy";
import { getAdminAuditActionLabel } from "@/lib/adminAuditCopy";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function AdminDashboard() {
  const { user, loading: authLoading } = useAuth();
  const utils = trpc.useUtils();

  const accessQuery = trpc.admin.checkAccess.useQuery(undefined, {
    retry: false,
    refetchOnWindowFocus: false,
  });

  const clipsQuery = trpc.admin.listCustomClips.useQuery(undefined, {
    enabled: accessQuery.data?.authorized === true,
  });

  const hiddenClipsQuery = trpc.admin.listHiddenClips.useQuery(undefined, {
    enabled: accessQuery.data?.authorized === true,
  });

  const auditLogsQuery = trpc.admin.listAuditLogs.useQuery(undefined, {
    enabled: accessQuery.data?.authorized === true,
  });

  const collabsQuery = trpc.admin.listCollaborators.useQuery(undefined, {
    enabled: accessQuery.data?.authorized === true,
  });

  const hideStaticClipMutation = trpc.admin.hideStaticClip.useMutation({
    onSuccess: () => {
      toast.success("Clip estático eliminado del sitio y notificado en Discord.");
      hiddenClipsQuery.refetch();
    },
    onError: (err) => toast.error(err.message),
  });

  const restoreStaticClipMutation = trpc.admin.restoreStaticClip.useMutation({
    onSuccess: () => {
      toast.success("Clip restaurado al sitio.");
      hiddenClipsQuery.refetch();
    },
    onError: (err) => toast.error(err.message),
  });

  const [activeTab, setActiveTab] = useState<"clips" | "static-clips" | "history" | "collaborators">("clips");
  const [pendingAction, setPendingAction] = useState<
    | { type: "delete-custom"; id: number; title: string }
    | { type: "hide-static"; clipId: string; title: string; platform: string }
    | { type: "restore-static"; clipId: string; title: string; platform: string }
    | null
  >(null);

  // Form states for new clip
  const [platform, setPlatform] = useState<"twitch" | "youtube" | "instagram" | "kick">("twitch");
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [date, setDate] = useState("Hace un momento");
  const [metricLabel, setMetricLabel] = useState("vistas");
  const [metricValue, setMetricValue] = useState("100");
  const [description, setDescription] = useState("");

  // Form states for new collaborator
  const [collabEmail, setCollabEmail] = useState("");
  const [collabName, setCollabName] = useState("");

  const addClipMutation = trpc.admin.addClip.useMutation({
    onSuccess: () => {
      toast.success("Clip añadido exitosamente al sitio.");
      setTitle("");
      setUrl("");
      setThumbnail("");
      setDescription("");
      utils.admin.listCustomClips.invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  const deleteClipMutation = trpc.admin.deleteClip.useMutation({
    onSuccess: () => {
      toast.success("Clip eliminado del sitio.");
      utils.admin.listCustomClips.invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  const addCollabMutation = trpc.admin.addCollaborator.useMutation({
    onSuccess: () => {
      toast.success("Colaborador autorizado correctamente.");
      setCollabEmail("");
      setCollabName("");
      utils.admin.listCollaborators.invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  const confirmPendingAction = () => {
    if (!pendingAction) return;

    if (pendingAction.type === "delete-custom") {
      deleteClipMutation.mutate({ id: pendingAction.id });
    } else if (pendingAction.type === "hide-static") {
      hideStaticClipMutation.mutate({
        clipId: pendingAction.clipId,
        title: pendingAction.title,
        platform: pendingAction.platform,
      });
    } else {
      restoreStaticClipMutation.mutate({ clipId: pendingAction.clipId });
    }

    setPendingAction(null);
  };

  const removeCollabMutation = trpc.admin.removeCollaborator.useMutation({
    onSuccess: () => {
      toast.success("Colaborador revocado.");
      utils.admin.listCollaborators.invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  if (authLoading || accessQuery.isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Verificando credenciales de administrador...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-6">
        <div className="max-w-md w-full rounded-2xl border border-border bg-card p-8 text-center shadow-lg space-y-4">
          <ShieldAlert className="mx-auto h-12 w-12 text-destructive" />
          <h2 className="text-xl font-bold text-foreground">Acceso Restringido</h2>
          <p className="text-sm text-muted-foreground">
            Esta suite administrativa es exclusiva para el propietario de BrayantheClips y colaboradores autorizados. Inicia sesión para continuar.
          </p>
          <Button asChild className="w-full gap-2">
            <a href={getLoginUrl()}>Iniciar sesión de propietario</a>
          </Button>
          <Link href="/">
            <Button variant="ghost" className="w-full gap-2 mt-2">
              <ArrowLeft className="h-4 w-4" /> Volver al sitio principal
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  if (!accessQuery.data?.authorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-6">
        <div className="max-w-md w-full rounded-2xl border border-destructive/30 bg-card p-8 text-center shadow-lg space-y-4">
          <ShieldAlert className="mx-auto h-12 w-12 text-destructive" />
          <h2 className="text-xl font-bold text-foreground">Acceso Denegado</h2>
          <p className="text-sm text-muted-foreground">
            Tu cuenta (<strong className="text-foreground">{user.email || user.name}</strong>) no está autorizada para administrar BrayantheClips. Solo el propietario o colaboradores con permisos explícitos pueden acceder.
          </p>
          <Link href="/">
            <Button className="w-full gap-2">
              <ArrowLeft className="h-4 w-4" /> Volver al sitio principal
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Admin Header */}
      <header className="border-b border-border/60 bg-card sticky top-0 z-50">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-md">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold">Suite de Administración · BrayantheClips</h1>
              <p className="text-xs text-muted-foreground">Sesión autorizada como {user.email || user.name}</p>
            </div>
          </div>
          <Link href="/">
            <Button variant="outline" className="gap-2">
              <ArrowLeft className="h-4 w-4" /> Ver sitio público
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8 space-y-8">
        {/* Navigation Tabs */}
        <div className="flex gap-2 border-b border-border/60 pb-4">
          <Button
            variant={activeTab === "clips" ? "default" : "outline"}
            className="gap-2"
            onClick={() => setActiveTab("clips")}
          >
            <Video className="h-4 w-4" /> Añadir Clips Personalizados
          </Button>
          <Button
            variant={activeTab === "static-clips" ? "default" : "outline"}
            className="gap-2"
            onClick={() => setActiveTab("static-clips")}
          >
            <Trash2 className="h-4 w-4" /> Eliminar Clips Existentes
          </Button>
          <Button
            variant={activeTab === "history" ? "default" : "outline"}
            className="gap-2"
            onClick={() => setActiveTab("history")}
          >
            <History className="h-4 w-4" /> Historial
          </Button>
          <Button
            variant={activeTab === "collaborators" ? "default" : "outline"}
            className="gap-2"
            onClick={() => setActiveTab("collaborators")}
          >
            <Users className="h-4 w-4" /> Colaboradores Autorizados
          </Button>
        </div>

        {activeTab === "history" ? (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold">Historial global de acciones</h3>
              <p className="text-sm text-muted-foreground">Consulta las eliminaciones y restauraciones recientes realizadas por administradores autorizados. Los correos electrónicos no se almacenan en este registro.</p>
            </div>
            {auditLogsQuery.isLoading ? (
              <div className="rounded-2xl border border-border bg-card p-12 text-center"><Loader2 className="mx-auto h-6 w-6 animate-spin text-primary" /></div>
            ) : auditLogsQuery.data?.length === 0 ? (
              <div className="rounded-2xl border border-border/60 bg-card p-12 text-center text-muted-foreground">
                Todavía no hay eliminaciones ni restauraciones registradas.
              </div>
            ) : (
              <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                <div className="divide-y divide-border/60">
                  {auditLogsQuery.data?.map((log) => {
                    const restored = log.action === "restored";
                    return (
                      <div key={log.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex min-w-0 items-start gap-3">
                          <div className={`mt-0.5 rounded-full p-2 ${restored ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"}`}>
                            {restored ? <History className="h-4 w-4" /> : <Trash2 className="h-4 w-4" />}
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-foreground truncate">{log.clipTitle}</p>
                            <p className="text-xs text-muted-foreground">{getAdminAuditActionLabel(log.action)} · {log.platform} · por {log.adminName}</p>
                          </div>
                        </div>
                        <time className="shrink-0 text-xs text-muted-foreground sm:text-right" dateTime={log.createdAt.toISOString()}>
                          {log.createdAt.toLocaleString("es-MX", { dateStyle: "medium", timeStyle: "short" })}
                        </time>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        ) : activeTab === "static-clips" ? (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold">Clips estáticos publicados en el sitio</h3>
              <p className="text-sm text-muted-foreground">Aquí puedes eliminar cualquier clip que venga por defecto en el sitio. La eliminación se persiste en base de datos y se notifica automáticamente a Discord.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(PLATFORM_CLIPS).flatMap(([plat, clips]) =>
                clips.map((clip) => {
                  const isHidden = (hiddenClipsQuery.data || []).some((h) => h.clipId === clip.id);
                  return (
                    <div key={clip.id} className={`flex items-center justify-between gap-4 rounded-xl border p-4 shadow-sm ${isHidden ? "border-destructive/40 bg-destructive/5 opacity-60" : "border-border bg-card"}`}>
                      <div className="flex items-center gap-3 min-w-0">
                        {clip.thumbnail ? (
                          <img src={clip.thumbnail} alt={clip.title} className="h-12 w-20 rounded-md object-cover shrink-0" />
                        ) : (
                          <div className="flex h-12 w-20 shrink-0 items-center justify-center rounded-md bg-secondary text-xs uppercase font-bold">{clip.platform}</div>
                        )}
                        <div className="min-w-0">
                          <h4 className="font-semibold text-sm truncate text-foreground">{clip.title}</h4>
                          <p className="text-xs text-muted-foreground capitalize">{clip.platform} · ID: {clip.id} · {isHidden ? "Eliminado (Oculto)" : "Activo"}</p>
                        </div>
                      </div>
                      {isHidden ? (
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={restoreStaticClipMutation.isPending}
                          onClick={() => setPendingAction({ type: "restore-static", clipId: clip.id, title: clip.title, platform: clip.platform })}
                          className="shrink-0"
                        >
                          Restaurar
                        </Button>
                      ) : (
                        <Button
                          variant="destructive"
                          size="sm"
                          disabled={hideStaticClipMutation.isPending}
                          onClick={() => setPendingAction({ type: "hide-static", clipId: clip.id, title: clip.title, platform: clip.platform })}
                          className="gap-1.5 shrink-0"
                        >
                          <Trash2 className="h-4 w-4" /> Eliminar
                        </Button>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        ) : activeTab === "clips" ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Add Clip Form */}
            <div className="lg:col-span-1 rounded-2xl border border-border bg-card p-6 shadow-sm space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Plus className="h-5 w-5 text-primary" /> Añadir nuevo clip
              </h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  addClipMutation.mutate({
                    platform,
                    title,
                    url,
                    thumbnail: thumbnail || undefined,
                    date,
                    metricLabel,
                    metricValue: Number(metricValue) || 0,
                    description: description || undefined,
                  });
                }}
                className="space-y-4"
              >
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Plataforma</label>
                  <select
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value as any)}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary"
                  >
                    <option value="twitch">Twitch</option>
                    <option value="youtube">YouTube</option>
                    <option value="instagram">Instagram</option>
                    <option value="kick">Kick</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Título del clip</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ej. Reacción épica de Brayan"
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">URL del clip</label>
                  <input
                    type="url"
                    required
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">URL de la miniatura (opcional)</label>
                  <input
                    type="url"
                    value={thumbnail}
                    onChange={(e) => setThumbnail(e.target.value)}
                    placeholder="https://..."
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground">Métrica (etiqueta)</label>
                    <input
                      type="text"
                      value={metricLabel}
                      onChange={(e) => setMetricLabel(e.target.value)}
                      placeholder="vistas / me gusta"
                      className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground">Valor métrico</label>
                    <input
                      type="number"
                      value={metricValue}
                      onChange={(e) => setMetricValue(e.target.value)}
                      className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Fecha o antigüedad</label>
                  <input
                    type="text"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    placeholder="Ej. Hace 2 días"
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Descripción</label>
                  <textarea
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Breve detalle del clip..."
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary"
                  />
                </div>

                <Button type="submit" disabled={addClipMutation.isPending} className="w-full gap-2 bg-primary hover:bg-primary/90">
                  {addClipMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
                  Publicar clip en el sitio
                </Button>
              </form>
            </div>

            {/* Clips List */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-lg font-bold">Clips añadidos manualmente ({clipsQuery.data?.length || 0})</h3>
              {clipsQuery.isLoading ? (
                <div className="py-12 text-center"><Loader2 className="mx-auto h-6 w-6 animate-spin text-primary" /></div>
              ) : clipsQuery.data?.length === 0 ? (
                <div className="rounded-2xl border border-border/60 bg-card p-12 text-center text-muted-foreground">
                  No hay clips personalizados añadidos todavía. Usa el formulario de la izquierda para publicar contenido.
                </div>
              ) : (
                <div className="space-y-3">
                  {clipsQuery.data?.map((clip) => (
                    <div key={clip.id} className="flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-4 shadow-sm">
                      <div className="flex items-center gap-3 min-w-0">
                        {clip.thumbnail ? (
                          <img src={clip.thumbnail} alt={clip.title} className="h-12 w-20 rounded-md object-cover shrink-0" />
                        ) : (
                          <div className="flex h-12 w-20 shrink-0 items-center justify-center rounded-md bg-secondary text-xs uppercase font-bold">{clip.platform}</div>
                        )}
                        <div className="min-w-0">
                          <h4 className="font-semibold text-sm truncate text-foreground">{clip.title}</h4>
                          <p className="text-xs text-muted-foreground capitalize">Plataforma: {clip.platform} · {clip.metricValue.toLocaleString("es-MX")} {clip.metricLabel}</p>
                        </div>
                      </div>
                      <Button
                        variant="destructive"
                        size="sm"
                        disabled={deleteClipMutation.isPending}
                        onClick={() => setPendingAction({ type: "delete-custom", id: clip.id, title: clip.title })}
                        className="gap-1.5 shrink-0"
                      >
                        <Trash2 className="h-4 w-4" /> Eliminar
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Add Collaborator Form */}
            <div className="lg:col-span-1 rounded-2xl border border-border bg-card p-6 shadow-sm space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" /> Autorizar colaborador
              </h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  addCollabMutation.mutate({ email: collabEmail, name: collabName });
                }}
                className="space-y-4"
              >
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Nombre del colaborador</label>
                  <input
                    type="text"
                    required
                    value={collabName}
                    onChange={(e) => setCollabName(e.target.value)}
                    placeholder="Ej. Administrador de confianza"
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Correo electrónico (OAuth)</label>
                  <input
                    type="email"
                    required
                    value={collabEmail}
                    onChange={(e) => setCollabEmail(e.target.value)}
                    placeholder="correo@ejemplo.com"
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary"
                  />
                </div>
                <Button type="submit" disabled={addCollabMutation.isPending} className="w-full gap-2 bg-primary hover:bg-primary/90">
                  {addCollabMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
                  Otorgar permisos de admin
                </Button>
              </form>
            </div>

            {/* Collaborators List */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-lg font-bold">Colaboradores con acceso administrativo ({collabsQuery.data?.length || 0})</h3>
              {collabsQuery.isLoading ? (
                <div className="py-12 text-center"><Loader2 className="mx-auto h-6 w-6 animate-spin text-primary" /></div>
              ) : collabsQuery.data?.length === 0 ? (
                <div className="rounded-2xl border border-border/60 bg-card p-12 text-center text-muted-foreground">
                  No hay colaboradores adicionales autorizados. Solo tú (propietario) tienes control total.
                </div>
              ) : (
                <div className="space-y-3">
                  {collabsQuery.data?.map((collab) => (
                    <div key={collab.id} className="flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-4 shadow-sm">
                      <div>
                        <h4 className="font-semibold text-sm text-foreground">{collab.name}</h4>
                        <p className="text-xs text-muted-foreground">{collab.email} · Añadido por {collab.addedBy}</p>
                      </div>
                      <Button
                        variant="destructive"
                        size="sm"
                        disabled={removeCollabMutation.isPending}
                        onClick={() => removeCollabMutation.mutate({ id: collab.id })}
                        className="gap-1.5"
                      >
                        <Trash2 className="h-4 w-4" /> Revocar acceso
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
        <AlertDialog open={Boolean(pendingAction)} onOpenChange={(open) => !open && setPendingAction(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>
                {getAdminConfirmationCopy(pendingAction?.type === "restore-static" ? "restore" : "delete", pendingAction?.title).title}
              </AlertDialogTitle>
              <AlertDialogDescription>
                {getAdminConfirmationCopy(pendingAction?.type === "restore-static" ? "restore" : "delete", pendingAction?.title).description}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => setPendingAction(null)}>Cancelar</AlertDialogCancel>
              <AlertDialogAction
                onClick={confirmPendingAction}
                className={pendingAction?.type === "restore-static" ? "bg-primary hover:bg-primary/90" : "bg-destructive text-destructive-foreground hover:bg-destructive/90"}
              >
                {getAdminConfirmationCopy(pendingAction?.type === "restore-static" ? "restore" : "delete", pendingAction?.title).actionLabel}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </main>
    </div>
  );
}
