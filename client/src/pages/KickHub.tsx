import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft, Radio, ExternalLink, RefreshCw, AlertCircle, Eye, Clock3, Info, Play } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { trpc } from "@/lib/trpc";

function formatFetchedAt(value: string | undefined) {
  if (!value) return "Sin sincronización";
  return new Intl.DateTimeFormat("es-MX", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

function formatStartedAt(value: string | null) {
  if (!value) return "No hay directo activo";
  return new Intl.DateTimeFormat("es-MX", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

export default function KickHub() {
  const channelQuery = trpc.kick.channel.useQuery(undefined, {
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
  const channel = channelQuery.data;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-emerald-500/5">
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="icon" className="hover:bg-secondary" aria-label="Volver a la portada">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
                <Radio className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground" style={{ fontFamily: "Poppins, sans-serif" }}>
                  Kick Hub
                </h1>
                <p className="text-xs text-muted-foreground">Datos oficiales del canal y transmisiones públicas</p>
              </div>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container py-12 space-y-10">
        <section aria-labelledby="kick-banner-title" className="p-8 rounded-3xl bg-emerald-600 text-white shadow-xl relative overflow-hidden">
          {channel?.bannerPicture && (
            <img src={channel.bannerPicture} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-20" loading="lazy" />
          )}
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-emerald-500/30 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-700/60 text-emerald-100 text-xs font-semibold tracking-wide">
              <Radio className={channel?.isLive ? "w-3.5 h-3.5 animate-pulse" : "w-3.5 h-3.5"} />
              {channel?.isLive ? "En directo ahora" : "Canal oficial en Kick"}
            </div>
            <h2 id="kick-banner-title" className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Mientras siga baneado de Twitch, Hará Streams En Kick.
            </h2>
            <p className="text-emerald-100 text-base">
              Consulta el estado público y las transmisiones oficiales de brayanthecrack directamente desde Kick.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-white text-emerald-900 hover:bg-emerald-50 font-bold gap-2 shadow-md">
                <a href="https://kick.com/brayanthecrack" target="_blank" rel="noopener noreferrer">
                  Visitar canal en Kick <ExternalLink className="w-4 h-4" />
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => void channelQuery.refetch()}
                disabled={channelQuery.isFetching}
                className="border-white/50 bg-white/10 text-white hover:bg-white/20 gap-2"
              >
                <RefreshCw className={`w-4 h-4 ${channelQuery.isFetching ? "animate-spin" : ""}`} />
                Actualizar
              </Button>
            </div>
          </div>
        </section>

        {channelQuery.isLoading && (
          <div className="h-56 rounded-2xl bg-card border border-border animate-pulse" aria-label="Cargando datos de Kick" />
        )}

        {channelQuery.isError && (
          <div role="alert" className="rounded-2xl border border-red-500/30 bg-red-500/10 p-5 text-red-700 dark:text-red-300">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
              <div>
                <p className="font-semibold">No se pudieron cargar los datos de Kick.</p>
                <p className="mt-1 text-sm">{channelQuery.error.message}</p>
              </div>
            </div>
          </div>
        )}

        {channel && (
          <>
            <section aria-labelledby="kick-status-title" className="space-y-5">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h2 id="kick-status-title" className="text-2xl font-bold text-foreground">Estado público del canal</h2>
                  <p className="text-muted-foreground mt-1">Información recibida desde la API oficial de Kick.</p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">Actualizado: {formatFetchedAt(channel.fetchedAt)}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <article className="rounded-2xl bg-card border border-border p-5 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400"><Radio className="w-5 h-5" /><span className="font-semibold">Estado</span></div>
                  <p className="text-2xl font-bold text-foreground">{channel.isLive ? "En directo" : "Offline"}</p>
                  <p className="text-sm text-muted-foreground">{channel.isLive ? channel.streamTitle || "Transmisión activa" : "No hay transmisión activa en este momento."}</p>
                </article>
                <article className="rounded-2xl bg-card border border-border p-5 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400"><Eye className="w-5 h-5" /><span className="font-semibold">Espectadores</span></div>
                  <p className="text-2xl font-bold text-foreground">{channel.isLive ? channel.viewerCount.toLocaleString("es-MX") : "—"}</p>
                  <p className="text-sm text-muted-foreground">La cifra puede ser 0 si el streamer decide no compartirla.</p>
                </article>
                <article className="rounded-2xl bg-card border border-border p-5 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400"><Clock3 className="w-5 h-5" /><span className="font-semibold">Inicio del directo</span></div>
                  <p className="text-base font-bold text-foreground">{formatStartedAt(channel.streamStartedAt)}</p>
                  <p className="text-sm text-muted-foreground">Categoría: {channel.category || "No disponible"}</p>
                </article>
              </div>
            </section>

            <section aria-labelledby="kick-clips-title" className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-6">
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
                <div className="space-y-2">
                  <h2 id="kick-clips-title" className="text-xl font-bold text-foreground">Clips de Kick</h2>
                  <p className="text-sm text-muted-foreground">{channel.clipsMessage}</p>
                  <Button asChild variant="outline" className="mt-2 border-emerald-500/40 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10 gap-2">
                    <a href={channel.url} target="_blank" rel="noopener noreferrer">
                      Abrir el canal público <Play className="w-4 h-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
