import { YouTubeVideoCard } from "@/components/YouTubeVideoCard";
import { youtubeVideos } from "@/lib/socialMediaData";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft, Youtube, ExternalLink, BarChart3, Users, Eye } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const YOUTUBE_CHANNELS = [
  {
    name: "RuitzoLIVE",
    handle: "@RuitzoLIVE",
    url: "https://www.youtube.com/@RuitzoLIVE",
    description: "Canal principal de transmisiones, reacciones y videos destacados.",
    subscribers: "12.4K",
    views: "1.2M",
  },
  {
    name: "RuitClips",
    handle: "@RuitClips",
    url: "https://www.youtube.com/@RuitClips",
    description: "Resúmenes rápidos y clips cortos de las mejores partidas.",
    subscribers: "5.8K",
    views: "450K",
  },
];

export default function YouTubeHub() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="icon" className="hover:bg-secondary">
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
        {/* Channels Overview */}
        <section aria-labelledby="youtube-channels-title" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 id="youtube-channels-title" className="text-3xl font-bold text-foreground">
                Canales oficiales de YouTube
              </h2>
              <p className="text-muted-foreground mt-1">
                Explora los canales principales y sus métricas públicas actualizadas.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {YOUTUBE_CHANNELS.map((channel) => (
              <div key={channel.name} className="p-6 rounded-2xl bg-card border border-border shadow-sm space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{channel.name}</h3>
                    <p className="text-sm font-medium text-red-600 dark:text-red-400">{channel.handle}</p>
                  </div>
                  <Button asChild variant="default" className="bg-red-600 hover:bg-red-700 text-white gap-2">
                    <a href={channel.url} target="_blank" rel="noopener noreferrer">
                      Visitar <ExternalLink className="w-4 h-4" />
                    </a>
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">{channel.description}</p>
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border/40">
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="w-4 h-4 text-red-500" />
                    <span className="text-muted-foreground">Suscriptores:</span>
                    <span className="font-semibold text-foreground">{channel.subscribers}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Eye className="w-4 h-4 text-red-500" />
                    <span className="text-muted-foreground">Vistas totales:</span>
                    <span className="font-semibold text-foreground">{channel.views}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Videos Section */}
        <section aria-labelledby="youtube-videos-title" className="space-y-6">
          <div>
            <h2 id="youtube-videos-title" className="text-2xl font-bold text-foreground">
              Videos y transmisiones destacadas
            </h2>
            <p className="text-muted-foreground mt-1">
              Todo el contenido en video de YouTube trasladado desde la página principal.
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
