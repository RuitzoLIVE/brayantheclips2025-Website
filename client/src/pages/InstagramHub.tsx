import { InstagramReelCard } from "@/components/InstagramReelCard";
import { instagramReels } from "@/lib/socialMediaData";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft, Instagram, ExternalLink, ShieldCheck, Globe, BarChart3 } from "lucide-react";
import { SocialFollowerCounter } from "@/components/SocialFollowerCounter";
import { ThemeToggle } from "@/components/ThemeToggle";

const INSTAGRAM_PROFILES = [
  {
    username: "@ruitzolive",
    name: "Ruitzo Live",
    url: "https://www.instagram.com/ruitzolive/",
    description: "Cuenta autorizada de creador con métricas oficiales sincronizadas mediante la API de Meta.",
    authorized: true,
    metricType: "API de Meta no conectada",
  },
  {
    username: "@brayanthecrack_",
    name: "Brayan",
    url: "https://www.instagram.com/brayanthecrack_/",
    description: "Perfil público del streamer. Métricas obtenidas exclusivamente mediante consultas públicas de la API.",
    authorized: false,
    metricType: "Sin fuente pública compatible",
  },
];

export default function InstagramHub() {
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
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 flex items-center justify-center text-white">
                <Instagram className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground" style={{ fontFamily: "Poppins, sans-serif" }}>
                  Instagram Hub
                </h1>
                <p className="text-xs text-muted-foreground">Reels y perfiles oficiales</p>
              </div>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-12 space-y-12">
        {/* Profiles Section */}
        <section aria-labelledby="instagram-profiles-title" className="space-y-6">
          <div>
            <h2 id="instagram-profiles-title" className="text-3xl font-bold text-foreground">
              Perfiles de Instagram
            </h2>
            <p className="text-muted-foreground mt-1">
              Acceso a la cuenta autorizada y al perfil público con métricas abiertas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INSTAGRAM_PROFILES.map((profile) => (
              <div key={profile.username} className="p-6 rounded-2xl bg-card border border-border shadow-sm space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-bold text-foreground">{profile.name}</h3>
                      {profile.authorized ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                          <ShieldCheck className="w-3.5 h-3.5" /> API Oficial
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/10 px-2.5 py-0.5 text-xs font-semibold text-sky-600 dark:text-sky-400">
                          <Globe className="w-3.5 h-3.5" /> Métricas Públicas
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-medium text-rose-600 dark:text-rose-400">{profile.username}</p>
                  </div>
                  <Button asChild variant="default" className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white gap-2">
                    <a href={profile.url} target="_blank" rel="noopener noreferrer">
                      Seguir <ExternalLink className="w-4 h-4" />
                    </a>
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">{profile.description}</p>
                <SocialFollowerCounter
                  compact
                  config={{
                    platform: "instagram",
                    handle: profile.username,
                    profileUrl: profile.url,
                    source: "unavailable",
                    unavailableReason: "Livecounts.io no ofrece contador público de Instagram y no hay una conexión autorizada de Meta disponible.",
                  }}
                />
                <div className="flex items-center gap-2 border-t border-border/40 pt-3 text-sm">
                  <BarChart3 className="w-4 h-4 text-rose-500" />
                  <span className="text-muted-foreground">Fuente:</span>
                  <span className="font-semibold text-foreground">{profile.metricType}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Reels Section */}
        <section aria-labelledby="instagram-reels-title" className="space-y-6">
          <div>
            <h2 id="instagram-reels-title" className="text-2xl font-bold text-foreground">
              Reels destacados
            </h2>
            <p className="text-muted-foreground mt-1">
              Publicaciones y reels oficiales recopilados de las cuentas de referencia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {instagramReels.map((reel) => (
              <InstagramReelCard key={reel.id} reel={reel} />
            ))}
          </div>

          {instagramReels.length === 0 && (
            <div className="text-center py-12 bg-card rounded-2xl border border-border">
              <p className="text-muted-foreground">No hay reels disponibles en este momento.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
