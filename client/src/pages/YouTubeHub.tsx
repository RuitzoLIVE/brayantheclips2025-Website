import { YouTubeVideoCard } from "@/components/YouTubeVideoCard";
import { youtubeVideos } from "@/lib/socialMediaData";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft, Youtube, ExternalLink, Users, Eye, Video, RefreshCw, AlertCircle } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SocialFollowerCounter } from "@/components/SocialFollowerCounter";
import { trpc } from "@/lib/trpc";
import { UnifiedSocialHubTabs } from "@/components/UnifiedSocialHubTabs";

function formatCount(value: number | null) {
  if (value === null) return "Oculto";
  return new Intl.NumberFormat("es-MX", { notation: "compact", maximumFractionDigits: 1 }).format(value);
}

function formatFetchedAt(value: string | undefined) {
  if (!value) return "Sin sincronización";
  return new Intl.DateTimeFormat("es-MX", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export default function YouTubeHub() {
  const channelsQuery = trpc.youtube.channels.useQuery(undefined, {
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="icon" className="hover:bg-secondary" aria-label="Volver a la portada">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-red-600 flex items-center justify-center text-white">
                <Youtube className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground" style={{ fontFamily: "Poppins, sans-serif" }}>
                  YouTube Hub
                </h1>
                <p className="text-xs text-muted-foreground">Canales y contenido oficial</p>
              </div>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-12 space-y-12">
        <UnifiedSocialHubTabs active="youtube" />

        <section aria-labelledby="youtube-channels-title" className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="youtube-channels-title" className="text-3xl font-bold text-foreground">
                Canales oficiales de YouTube
              </h2>
              <p className="text-muted-foreground mt-1">
                Métricas públicas actualizadas desde YouTube Data API v3.
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => void channelsQuery.refetch()}
              disabled={channelsQuery.isFetching}
              className="gap-2 self-start sm:self-auto"
            >
              <RefreshCw className={`h-4 w-4 ${channelsQuery.isFetching ? "animate-spin" : ""}`} />
              Actualizar métricas
            </Button>
          </div>

          {channelsQuery.isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6" aria-label="Cargando métricas de YouTube">
              {["channel-loading-1", "channel-loading-2"].map((key) => (
                <div key={key} className="h-52 rounded-2xl bg-card border border-border animate-pulse" />
              ))}
            </div>
          )}

          {channelsQuery.isError && (
            <div role="alert" className="rounded-2xl border border-red-500/30 bg-red-500/10 p-5 text-red-700 dark:text-red-300">
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                <div>
                  <p className="font-semibold">No se pudieron cargar las métricas de YouTube.</p>
                  <p className="mt-1 text-sm">{channelsQuery.error.message}</p>
                </div>
              </div>
            </div>
          )}

          {channelsQuery.data && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {channelsQuery.data.channels.map((channel) => (
                <article key={channel.id} className="p-6 rounded-2xl bg-card border border-border shadow-sm space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="text-xl font-bold text-foreground truncate">{channel.name}</h3>
                      <p className="text-sm font-medium text-red-600 dark:text-red-400">{channel.handle}</p>
                    </div>
                    <Button asChild variant="default" className="bg-red-600 hover:bg-red-700 text-white gap-2 shrink-0">
                      <a href={channel.url} target="_blank" rel="noopener noreferrer">
                        Visitar <ExternalLink className="w-4 h-4" />
                      </a>
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-3">{channel.description}</p>
                  <SocialFollowerCounter
                    compact
                    config={{
                      platform: "youtube",
                      handle: channel.handle,
                      profileUrl: channel.url,
                      source: channel.dataSource === "youtube_api" ? "official_api" : "audited_fallback",
                    }}
                    source={channel.dataSource === "youtube_api" ? "official_api" : "audited_fallback"}
                    followerCount={channel.subscriberCount}
                    fetchedAt={channel.fetchedAt}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-border/40">
                    <div className="flex items-center gap-2 text-sm">
                      <Eye className="w-4 h-4 text-red-500 shrink-0" />
                      <span className="text-muted-foreground">Vistas:</span>
                      <span className="font-semibold text-foreground">{formatCount(channel.viewCount)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Video className="w-4 h-4 text-red-500 shrink-0" />
                      <span className="text-muted-foreground">Videos:</span>
                      <span className="font-semibold text-foreground">{formatCount(channel.videoCount)}</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">Actualizado: {formatFetchedAt(channel.fetchedAt)}</p>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Videos Section */}
        <section aria-labelledby="youtube-videos-title" className="space-y-6">
          <div>
            <h2 id="youtube-videos-title" className="text-2xl font-bold text-foreground">
              Videos y transmisiones destacadas
            </h2>
            <p className="text-muted-foreground mt-1">
              Contenido de YouTube trasladado desde la página principal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {youtubeVideos.map((video) => (
              <YouTubeVideoCard key={video.id} video={video} />
            ))}
          </div>

          {youtubeVideos.length === 0 && (
            <div className="text-center py-12 bg-card rounded-2xl border border-border">
              <p className="text-muted-foreground">No hay videos disponibles en este momento.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
