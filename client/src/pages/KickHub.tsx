import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft, Radio, ExternalLink, Play, Clock, Sparkles } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const KICK_CLIPS = [
  {
    id: "kick-1",
    title: "Momento épico en Kick - brayanthecrack",
    url: "https://kick.com/brayanthecrack",
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop",
    duration: "0:45",
    views: "340",
    category: "Just Chatting / Gaming",
    date: "Reciente",
  },
  {
    id: "kick-2",
    title: "Reacción imperdible en directo en Kick",
    url: "https://kick.com/brayanthecrack",
    thumbnail: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=600&auto=format&fit=crop",
    duration: "1:20",
    views: "512",
    category: "Gaming",
    date: "Hace 3 días",
  },
  {
    id: "kick-3",
    title: "La jugada que nadie vio venir en Kick",
    url: "https://kick.com/brayanthecrack",
    thumbnail: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=600&auto=format&fit=crop",
    duration: "0:58",
    views: "820",
    category: "Fortnite / Shooter",
    date: "Hace 5 días",
  },
];

export default function KickHub() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-emerald-500/5">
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
              <div className="w-9 h-9 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
                <Radio className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground" style={{ fontFamily: "Poppins, sans-serif" }}>
                  Kick Hub
                </h1>
                <p className="text-xs text-muted-foreground">Transmisiones alternativas y clips de Kick</p>
              </div>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-12 space-y-12">
        {/* Stream Alternative Banner */}
        <section aria-labelledby="kick-banner-title" className="p-8 rounded-3xl bg-emerald-600 text-white shadow-xl relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-emerald-500/30 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-700/60 text-emerald-100 text-xs font-semibold tracking-wide">
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              Canal oficial en Kick
            </div>
            <h2 id="kick-banner-title" className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Mientras siga baneado de Twitch, Hará Streams En Kick.
            </h2>
            <p className="text-emerald-100 text-base">
              Sigue en directo todas las transmisiones, partidas y momentos exclusivos del canal de brayanthecrack en Kick.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-white text-emerald-900 hover:bg-emerald-50 font-bold gap-2 shadow-md">
                <a href="https://kick.com/brayanthecrack" target="_blank" rel="noopener noreferrer">
                  Visitar Canal en Kick <ExternalLink className="w-4 h-4" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Clips Section */}
        <section aria-labelledby="kick-clips-title" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 id="kick-clips-title" className="text-2xl font-bold text-foreground flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-emerald-500" />
                Clips destacados de Kick
              </h2>
              <p className="text-muted-foreground mt-1">
                Momentos seleccionados de las transmisiones en directo en Kick.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {KICK_CLIPS.map((clip) => (
              <article key={clip.id} className="rounded-2xl bg-card border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
                <div className="relative aspect-video bg-muted overflow-hidden group">
                  <img
                    src={clip.thumbnail}
                    alt={clip.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-lg">
                      <Play className="w-5 h-5 fill-white ml-0.5" />
                    </span>
                  </div>
                  <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 text-white text-xs font-medium flex items-center gap-1">
                    <Clock className="w-3 h-3" />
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
                      <span>{clip.date}</span>
                    </p>
                  </div>

                  <Button asChild variant="outline" className="w-full border-emerald-500/40 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10 gap-2">
                    <a href={clip.url} target="_blank" rel="noopener noreferrer">
                      Ver en Kick <ExternalLink className="w-4 h-4" />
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
