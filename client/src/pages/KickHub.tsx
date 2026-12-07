import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft, Radio, ExternalLink, RefreshCw, AlertCircle, Eye, Clock3, Play, Sparkles } from "lucide-react";
import { KickIcon } from "@/components/KickIcon";
import { ThemeToggle } from "@/components/ThemeToggle";
import { trpc } from "@/lib/trpc";
import { VERIFIED_KICK_CLIPS } from "@/lib/verifiedKickClips";
import { SocialFollowerCounter } from "@/components/SocialFollowerCounter";
import { SOCIAL_FOLLOWER_FALLBACKS } from "@/lib/socialFollowerData";
import { KICK_CHAT_SRC, KICK_PLAYER_SRC, KICK_THUMBNAIL_FALLBACK, shouldShowKickPlayer } from "@/lib/kickPlayer";
import { UnifiedSocialHubTabs } from "@/components/UnifiedSocialHubTabs";

function formatFetchedAt(value: string | undefined) {
  if (!value) return "Sin sincronización";
  return new Intl.DateTimeFormat("es-MX", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

function formatStartedAt(value: string | null) {
  if (!value) return "No hay directo activo";
  return new Intl.DateTimeFormat("es-MX", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

function formatClipDate(value: string) {
  if (!value) return "Fecha no disponible";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("es-MX", { dateStyle: "medium" }).format(date);
}

export default function KickHub() {
  const channelQuery = trpc.kick.channel.useQuery(undefined, {
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
  const clipsQuery = trpc.kick.clips.useQuery(undefined, {
    staleTime: 5 * 60 * 1000,
    refetchInterval: 10 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
  const channel = channelQuery.data;
  const syncedClips = clipsQuery.data?.clips ?? [];
  const clips = [...syncedClips, ...VERIFIED_KICK_CLIPS.filter((clip) => !syncedClips.some((syncedClip) => syncedClip.id === clip.id))];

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
                <KickIcon className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground" style={{ fontFamily: "Poppins, sans-serif" }}>
                  Kick Hub
                </h1>
                <p className="text-xs text-muted-foreground">Transmisiones y clips oficiales de brayanthecrack</p>
              </div>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container py-12 space-y-10">
        <UnifiedSocialHubTabs active="kick" />

        {shouldShowKickPlayer(channel?.isLive) && (
          <section aria-labelledby="kick-player-title" className="space-y-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500 animate-pulse" aria-hidden="true" />
                <h2 id="kick-player-title" className="text-2xl font-bold text-foreground">Transmisión en directo</h2>
              </div>
              <p className="mt-1 text-muted-foreground">Mira el stream y participa en el chat mientras brayanthecrack está en vivo.</p>
            </div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(18rem,1fr)]">
              <div className="overflow-hidden rounded-2xl border border-border bg-black shadow-xl">
                <iframe
                  src={KICK_PLAYER_SRC}
                  title="Transmisión en directo de brayanthecrack en Kick"
                  width="1280"
                  height="720"
                  className="block aspect-video h-auto min-h-[280px] w-full"
                  frameBorder="0"
                  scrolling="no"
                  allowFullScreen
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
                <div className="flex items-center justify-between border-b border-border px-4 py-3">
                  <h3 className="font-semibold text-foreground">Chat en vivo</h3>
                  <span className="text-xs text-muted-foreground">KickCX</span>
                </div>
                <iframe
                  src={KICK_CHAT_SRC}
                  title="Chat en vivo de brayanthecrack en Kick"
                  className="block h-[28rem] min-h-[280px] w-full lg:h-[clamp(280px,31.5vw,720px)]"
                  frameBorder="0"
                  scrolling="no"
                />
              </div>
            </div>
            <p className="text-xs text-muted-foreground">El reproductor usa el embed oficial de Kick. El chat está proporcionado por KickCX, un servicio externo no afiliado oficialmente con Kick.</p>
          </section>
        )}

        <section aria-labelledby="kick-banner-title" className="p-8 rounded-3xl bg-emerald-600 text-white shadow-xl relative overflow-hidden">
          {channel?.bannerPicture && (
            <img
              src={channel.bannerPicture}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover opacity-20"
              loading="lazy"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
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
              Consulta las transmisiones en directo y los clips públicos recopilados directamente desde el canal de brayanthecrack en Kick.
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
                onClick={() => void Promise.all([channelQuery.refetch(), clipsQuery.refetch()])}
                disabled={channelQuery.isFetching || clipsQuery.isFetching}
                className="border-white/50 bg-white/10 text-white hover:bg-white/20 gap-2"
              >
                <RefreshCw className={`w-4 h-4 ${channelQuery.isFetching || clipsQuery.isFetching ? "animate-spin" : ""}`} />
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
                <p className="font-semibold">No se pudieron cargar los datos oficiales de Kick.</p>
                <p className="mt-1 text-sm">{channelQuery.error.message}</p>
              </div>
            </div>
          </div>
        )}

        {channel && (
          <section aria-labelledby="kick-status-title" className="space-y-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 id="kick-status-title" className="text-2xl font-bold text-foreground">Estado público del canal</h2>
                <p className="text-muted-foreground mt-1">Sincronizado con la API oficial de Kick.</p>
              </div>
              <span className="text-xs text-muted-foreground whitespace-nowrap">Actualizado: {formatFetchedAt(channel.fetchedAt)}</span>
            </div>

            <SocialFollowerCounter config={SOCIAL_FOLLOWER_FALLBACKS.kick} />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <article className="rounded-2xl bg-card border border-border p-5 space-y-3">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400"><KickIcon className="w-5 h-5" /><span className="font-semibold">Estado</span></div>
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
        )}

        {/* Verified Clips Section */}
        <section aria-labelledby="kick-clips-title" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 id="kick-clips-title" className="text-2xl font-bold text-foreground flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-emerald-500" />
                Clips públicos recopilados de Kick ({clips.length})
              </h2>
              <p className="text-muted-foreground mt-1">
                {clipsQuery.isError
                  ? "No se pudo sincronizar Kick ahora; se muestran los clips verificados guardados."
                  : "Momentos del canal sincronizados automáticamente, más los clips verificados guardados."}
              </p>
              <p className="mt-1 text-xs text-muted-foreground/80">
                Fuente automática: endpoint público del sitio de Kick; los clips verificados se conservan como respaldo.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clips.map((clip) => (
              <article key={clip.id} className="rounded-2xl bg-card border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
                <div className="relative aspect-video bg-muted overflow-hidden group">
                  <img
                    src={clip.thumbnail}
                    alt={clip.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = KICK_THUMBNAIL_FALLBACK;
                    }}
                  />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-lg">
                      <Play className="w-5 h-5 fill-white ml-0.5" />
                    </span>
                  </div>
                  <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 text-white text-xs font-medium flex items-center gap-1">
                    <Clock3 className="w-3 h-3" />
                    {clip.duration}
                  </span>
                  <span className="absolute top-2 left-2 px-2.5 py-1 rounded-full bg-emerald-600/90 text-white text-xs font-semibold">
                    {clip.category}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1">
                    <h3 className="font-bold text-foreground text-base line-clamp-2">{clip.title}</h3>
                    <p className="text-xs text-muted-foreground flex items-center gap-2">
                      <span>{clip.views} vistas</span>
                      <span>•</span>
                      <span>{formatClipDate(clip.date)}</span>
                    </p>
                  </div>

                  <Button asChild variant="outline" className="w-full border-emerald-500/40 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10 gap-2">
                    <a href={clip.url} target="_blank" rel="noopener noreferrer">
                      Ver clip en Kick <ExternalLink className="w-4 h-4" />
                    </a>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
