import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { AlertTriangle, ArrowLeft, ExternalLink, Instagram, Twitch, Youtube } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { KickIcon } from "@/components/KickIcon";
import { SOCIAL_DIRECTORY_ENTRIES } from "@/lib/socialDirectory";
import { UnifiedSocialHubTabs } from "@/components/UnifiedSocialHubTabs";
import YouTubeHub from "./YouTubeHub";
import InstagramHub from "./InstagramHub";
import KickHub from "./KickHub";

const DIRECTORY_META = {
  youtube: {
    icon: Youtube,
    accent: "border-red-500/30 bg-red-500/5 text-red-600 dark:text-red-400",
    iconClass: "bg-red-600 text-white",
  },
  instagram: {
    icon: Instagram,
    accent: "border-pink-500/30 bg-pink-500/5 text-pink-600 dark:text-pink-400",
    iconClass: "bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white",
  },
  kick: {
    icon: KickIcon,
    accent: "border-emerald-500/30 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400",
    iconClass: "bg-emerald-600 text-white",
  },
  twitch: {
    icon: Twitch,
    accent: "border-amber-500/30 bg-amber-500/5 text-amber-700 dark:text-amber-300",
    iconClass: "bg-amber-600 text-white",
  },
} as const;

export default function SocialMedia() {
  const path = window.location.pathname;
  const requestedPlatform = new URLSearchParams(window.location.search).get("platform");
  const activePlatform = path === "/youtube"
    ? "youtube"
    : path === "/instagram"
      ? "instagram"
      : path === "/kick" || path === "/kickhub"
        ? "kick"
        : requestedPlatform === "youtube" || requestedPlatform === "instagram" || requestedPlatform === "kick"
          ? requestedPlatform
          : "overview";

  if (activePlatform === "youtube") return <YouTubeHub />;
  if (activePlatform === "instagram") return <InstagramHub />;
  if (activePlatform === "kick") return <KickHub />;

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
            <div>
              <h1 className="text-2xl font-bold text-foreground">Hub Social</h1>
              <p className="text-xs text-muted-foreground">Todas las plataformas de BrayantheClips</p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container py-12 space-y-10">
        <section aria-labelledby="social-directory-title" className="max-w-3xl space-y-3">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Hub social unificado</p>
          <h2 id="social-directory-title" className="text-3xl sm:text-4xl font-bold text-foreground">
            YouTube, Instagram y Kick en un solo lugar
          </h2>
          <p className="text-lg text-muted-foreground">
            Cambia de plataforma desde una sola vista. Cada pestaña conserva sus métricas, videos, reels, transmisiones y clips sin duplicar contenido.
          </p>
        </section>

        <UnifiedSocialHubTabs active="overview" />

        <section aria-labelledby="platform-list-title" className="space-y-5">
          <h2 id="platform-list-title" className="sr-only">Plataformas disponibles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SOCIAL_DIRECTORY_ENTRIES.map((entry) => {
              const meta = DIRECTORY_META[entry.id];
              const Icon = meta.icon;
              const unavailable = entry.status === "temporarily_unavailable";

              return (
                <article key={entry.id} className={`rounded-2xl border p-6 shadow-sm ${meta.accent}`}>
                  <div className="flex items-start gap-4">
                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${meta.iconClass}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-xl font-bold text-foreground">{entry.label}</h3>
                        {unavailable && (
                          <span className="rounded-full bg-amber-500/15 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300">
                            Temporalmente deshabilitado
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">{entry.description}</p>
                    </div>
                  </div>

                  <div className="mt-5">
                    {entry.route ? (
                      <Button asChild className="w-full gap-2">
                        <Link href={entry.route}>
                          Abrir {entry.label} <ExternalLink className="h-4 w-4" />
                        </Link>
                      </Button>
                    ) : (
                      <div role="status" className="flex items-start gap-2 rounded-xl bg-amber-500/10 px-4 py-3 text-sm text-amber-800 dark:text-amber-200">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>No hay contenido activo disponible en esta plataforma.</span>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="directory-note-title" className="rounded-2xl border border-border bg-card p-6">
          <h2 id="directory-note-title" className="text-lg font-semibold text-foreground">¿Dónde está cada contenido?</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            YouTube muestra canales y videos; Instagram muestra perfiles y reels; Kick muestra el directo, chat y clips sincronizados. Usa las pestañas superiores para cambiar de plataforma sin salir del hub.
          </p>
        </section>
      </main>

      <footer className="border-t border-border/50 bg-card/50 backdrop-blur-sm mt-16">
        <div className="container py-8">
          <p className="text-sm text-muted-foreground">
            © 2026 Ruitzo Studios Media. Canal: <span className="font-semibold text-primary">@brayanthecrack</span>. Todos los clips pertenecen a sus respectivos creadores.
          </p>
        </div>
      </footer>
    </div>
  );
}
