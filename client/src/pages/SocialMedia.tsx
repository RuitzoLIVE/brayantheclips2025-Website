import { ArrowLeft, Instagram, Share2, Youtube } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { KickIcon } from "@/components/KickIcon";
import YouTubeHub from "./YouTubeHub";
import InstagramHub from "./InstagramHub";
import KickHub from "./KickHub";

export default function SocialMedia() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="icon" className="hover:bg-secondary" aria-label="Volver a la portada">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Share2 className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground" style={{ fontFamily: "Poppins, sans-serif" }}>
                  Hub Social
                </h1>
                <p className="text-xs text-muted-foreground">YouTube, Instagram y Kick en una sola página</p>
              </div>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container py-12 space-y-16">
        <section aria-labelledby="social-hub-title" className="max-w-3xl space-y-3">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Contenido social unificado</p>
          <h2 id="social-hub-title" className="text-3xl sm:text-4xl font-bold text-foreground">
            Todas las plataformas de BrayantheClips en un solo lugar
          </h2>
          <p className="text-lg text-muted-foreground">
            Explora las métricas, videos, reels, transmisiones, chat y clips de YouTube, Instagram y Kick desplazándote por una sola página.
          </p>
        </section>

        <section aria-labelledby="youtube-section-title" className="space-y-6">
          <div className="flex items-center gap-3 border-b border-border pb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-600 text-white">
              <Youtube className="h-5 w-5" />
            </div>
            <div>
              <h2 id="youtube-section-title" className="text-2xl font-bold text-foreground">YouTube</h2>
              <p className="text-sm text-muted-foreground">Canales, métricas, videos y transmisiones destacadas.</p>
            </div>
          </div>
          <YouTubeHub embedded />
        </section>

        <section aria-labelledby="instagram-section-title" className="space-y-6">
          <div className="flex items-center gap-3 border-b border-border pb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white">
              <Instagram className="h-5 w-5" />
            </div>
            <div>
              <h2 id="instagram-section-title" className="text-2xl font-bold text-foreground">Instagram</h2>
              <p className="text-sm text-muted-foreground">Perfiles, contadores públicos y reels destacados.</p>
            </div>
          </div>
          <InstagramHub embedded />
        </section>

        <section aria-labelledby="kick-section-title" className="space-y-6">
          <div className="flex items-center gap-3 border-b border-border pb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <KickIcon className="h-5 w-5" />
            </div>
            <div>
              <h2 id="kick-section-title" className="text-2xl font-bold text-foreground">Kick</h2>
              <p className="text-sm text-muted-foreground">Estado del canal, transmisión, chat y clips sincronizados.</p>
            </div>
          </div>
          <KickHub embedded />
        </section>
      </main>

      <footer className="border-t border-border/50 bg-card/50 backdrop-blur-sm">
        <div className="container py-8">
          <p className="text-sm text-muted-foreground">
            © 2026 Ruitzo Studios Media. Canal: <span className="font-semibold text-primary">@brayanthecrack</span>. Todos los clips pertenecen a sus respectivos creadores.
          </p>
        </div>
      </footer>
    </div>
  );
}
