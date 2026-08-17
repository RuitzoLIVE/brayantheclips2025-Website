import { useState, useMemo } from "react";
import { ClipCard } from "@/components/ClipCard";
import { CategoryFilter } from "@/components/CategoryFilter";
import { clips } from "@/lib/clipsData";
import { Button } from "@/components/ui/button";
import { AlertTriangle, BadgeCheck, Twitch, Link as LinkIcon, Search, Instagram, Youtube, Menu, X } from "lucide-react";
import { Link } from "wouter";
import { ThemeToggle } from "@/components/ThemeToggle";
import { TrendingSection } from "@/components/TrendingSection";
import { useAuth } from "@/_core/hooks/useAuth";
import { DisqusComments } from "@/components/DisqusComments";
import { HEADER_SOCIAL_SOURCES } from "@/lib/headerSocialSources";
import { HEADER_INTERNAL_LINKS, MOBILE_MENU_LABEL } from "@/lib/headerNavigation";
import { KICK_STREAM_NOTICE, TWITCH_BAN_NOTICE } from "@/lib/availabilityNotices";

export default function Home() {
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const filteredClips = useMemo(() => {
    if (!selectedCategory) return clips;
    return clips.filter((clip) => clip.category === selectedCategory);
  }, [selectedCategory]);

  const totalViews = clips.reduce((sum, clip) => sum + clip.views, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container py-4 md:py-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Twitch className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground" style={{ fontFamily: "Poppins, sans-serif" }}>
                  BrayantheClips
                </h1>
                <p className="text-xs text-muted-foreground">Clips destacados</p>
              </div>
            </div>
            <div className="hidden items-center justify-end gap-2 md:flex">
              <ThemeToggle />
              <Link href={HEADER_INTERNAL_LINKS[0].href}>
                <Button variant="outline" className="gap-2 border-primary/30 bg-primary/10 text-primary hover:bg-primary/20">
                  <Search className="w-4 h-4" />
                  {HEADER_INTERNAL_LINKS[0].label}
                </Button>
              </Link>
              <Link href={HEADER_INTERNAL_LINKS[1].href}>
                <Button variant="outline" className="gap-2 border-primary/30 bg-primary/10 text-primary hover:bg-primary/20">
                  <LinkIcon className="w-4 h-4" />
                  {HEADER_INTERNAL_LINKS[1].label}
                </Button>
              </Link>
              {HEADER_SOCIAL_SOURCES.map((source) => {
                const SourceIcon = source.platform === "youtube" ? Youtube : Instagram;

                return (
                  <a
                    key={source.label}
                    href={source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Abrir ${source.label}`}
                    className={`inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                      source.highlighted
                        ? "bg-primary text-primary-foreground hover:bg-primary/90"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    }`}
                  >
                    <SourceIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    {source.label}
                  </a>
                );
              })}
            </div>
            <div className="flex items-center gap-2 md:hidden">
              <ThemeToggle />
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-header-menu"
                className="gap-2 border-primary/30 bg-primary/10 text-primary hover:bg-primary/20"
              >
                {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                {MOBILE_MENU_LABEL}
              </Button>
            </div>
          </div>
          {isMobileMenuOpen && (
            <nav
              id="mobile-header-menu"
              aria-label="Menú principal"
              className="mt-4 grid gap-2 rounded-2xl bg-card/95 p-3 shadow-sm ring-1 ring-border/40 md:hidden"
            >
              {HEADER_INTERNAL_LINKS.map((link) => (
                <Link key={link.href} href={link.href}>
                  <Button
                    variant="outline"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full justify-start gap-2 border-primary/30 bg-primary/10 text-primary hover:bg-primary/20"
                  >
                    {link.label === "Buscar" ? <Search className="h-4 w-4" /> : <LinkIcon className="h-4 w-4" />}
                    {link.label}
                  </Button>
                </Link>
              ))}
              <div className="grid grid-cols-2 gap-2 pt-1">
                {HEADER_SOCIAL_SOURCES.map((source) => {
                  const SourceIcon = source.platform === "youtube" ? Youtube : Instagram;

                  return (
                    <a
                      key={source.label}
                      href={source.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Abrir ${source.label}`}
                      className={`inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl px-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                        source.highlighted
                          ? "bg-primary text-primary-foreground hover:bg-primary/90"
                          : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                      }`}
                    >
                      <SourceIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      {source.label}
                    </a>
                  );
                })}
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="container py-12 md:py-16">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
            Los mejores clips de Brayan
          </h2>
          <p className="text-lg text-muted-foreground mb-6">
            Descubre los momentos más graciosos, absurdos y memorables del canal de brayanthecrack. Reacciones exageradas, jugadas épicas y interacciones con la comunidad que te harán reír.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-card border border-border">
              <p className="text-sm text-muted-foreground">Total de Clips</p>
              <p className="text-2xl font-bold text-primary">{clips.length}</p>
            </div>
            <div className="p-4 rounded-lg bg-card border border-border">
              <p className="text-sm text-muted-foreground">Visualizaciones</p>
              <p className="text-2xl font-bold text-primary">{totalViews}</p>
            </div>
            <div className="p-4 rounded-lg bg-card border border-border">
              <p className="text-sm text-muted-foreground">Más Popular</p>
              <p className="text-2xl font-bold text-primary">{clips[0].views}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container pb-8" aria-label="Avisos de disponibilidad">
        <div className="grid gap-4">
          <article role="alert" className="rounded-2xl bg-red-600 px-5 py-5 text-red-50 shadow-lg shadow-red-950/20 md:px-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="font-bold">Aviso sobre Twitch</h3>
                <p className="mt-1 text-sm leading-6 text-red-50/95 md:text-base">{TWITCH_BAN_NOTICE}</p>
              </div>
            </div>
          </article>
          <article className="rounded-2xl bg-emerald-600 px-5 py-5 text-emerald-50 shadow-lg shadow-emerald-950/20 md:px-6">
            <div className="flex items-start gap-3">
              <BadgeCheck className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="font-bold">Streams alternativos</h3>
                <p className="mt-1 text-sm leading-6 text-emerald-50/95 md:text-base">{KICK_STREAM_NOTICE}</p>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Trending Section */}
      <TrendingSection />

      {/* Main Content */}
      <section className="container pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filter */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <CategoryFilter
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
              />

              {/* Stats */}
              <div className="p-4 rounded-lg bg-card border border-border space-y-3">
                <h4 className="font-semibold text-foreground">Estadísticas</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Clips mostrados:</span>
                    <span className="font-semibold text-primary">{filteredClips.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total views:</span>
                    <span className="font-semibold text-primary">
                      {filteredClips.reduce((sum, clip) => sum + clip.views, 0)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Clips Grid */}
          <div className="lg:col-span-3">
            {filteredClips.length > 0 ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-foreground">
                    {selectedCategory ? `${filteredClips.length} Clips` : "Todos los Clips"}
                  </h3>
                  <span className="text-sm text-muted-foreground">
                    Ordenados por popularidad
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredClips.map((clip) => (
                    <ClipCard key={clip.id} clip={clip} />
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">
                  No hay clips en esta categoría
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <DisqusComments
        identifier="brayantheclips2025-home"
        title="BrayantheClips"
      />

      {/* Footer */}
      <footer className="border-t border-border/50 bg-card/50 backdrop-blur-sm">
        <div className="container py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © 2026 Ruitzo Studios Media. Todos los clips pertenecen a su respectivos creadores.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.twitch.tv/brayanthecrack"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary hover:text-primary/80 transition-colors"
              >
                Twitch
              </a>
              <a
                href="https://www.youtube.com/@brayancrackyt"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary hover:text-primary/80 transition-colors"
              >
                YouTube
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
