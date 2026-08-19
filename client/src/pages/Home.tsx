import { useState, useMemo } from "react";
import { CategoryFilter } from "@/components/CategoryFilter";
import { PlatformClipCard } from "@/components/PlatformClipCard";
import { PlatformClipSwitch } from "@/components/PlatformClipSwitch";
import { ClipGalleryControls, type ClipMetricFilter, type ClipSortOption } from "@/components/ClipGalleryControls";
import { ClipFocusModal } from "@/components/ClipFocusModal";
import { Button } from "@/components/ui/button";
import { AlertTriangle, BadgeCheck, Twitch, Link as LinkIcon, Search, Menu, X, Share2, Youtube, Instagram, Radio, ExternalLink, Eye, RefreshCw, ShieldCheck } from "lucide-react";
import { KickIcon } from "@/components/KickIcon";
import { Link } from "wouter";
import { ThemeToggle } from "@/components/ThemeToggle";
import { TrendingSection } from "@/components/TrendingSection";
import { useAuth } from "@/_core/hooks/useAuth";
import { DisqusComments } from "@/components/DisqusComments";
import { HEADER_INTERNAL_LINKS, MOBILE_MENU_LABEL } from "@/lib/headerNavigation";
import { AVAILABILITY_NOTICE_STYLES, KICK_STREAM_NOTICE, TWITCH_BAN_NOTICE } from "@/lib/availabilityNotices";
import { SocialDropdown } from "@/components/SocialDropdown";
import { trpc } from "@/lib/trpc";
import { PLATFORM_CLIPS, PLATFORM_LABELS, type ClipPlatform } from "@/lib/platformClipData";
import { sortClips } from "@/lib/clipSorting";
import { summarizeGlobalMetrics } from "@/lib/globalMetrics";

export default function Home() {
  const { user } = useAuth();
  const kickQuery = trpc.kick.channel.useQuery(undefined, {
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedPlatform, setSelectedPlatform] = useState<ClipPlatform>("twitch");
  const [twitchUnavailable, setTwitchUnavailable] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [sortBy, setSortBy] = useState<ClipSortOption>("relevance");
  const [metricFilter, setMetricFilter] = useState<ClipMetricFilter>("all");
  const [focusedClip, setFocusedClip] = useState<any | null>(null);

  const adminClipsQuery = trpc.admin.listCustomClips.useQuery(undefined, {
    staleTime: 60 * 1000,
  });

  const hiddenClipsQuery = trpc.admin.listHiddenClips.useQuery(undefined, {
    staleTime: 60 * 1000,
  });

  const activePlatformClips = useMemo(() => {
    if (selectedPlatform === "twitch" && twitchUnavailable) return [];
    
    const hiddenIds = new Set((hiddenClipsQuery.data || []).map((h) => h.clipId));
    const baseClips = PLATFORM_CLIPS[selectedPlatform].filter((c) => !hiddenIds.has(c.id));
    const customForPlatform = (adminClipsQuery.data || [])
      .filter((c) => c.platform === selectedPlatform)
      .map((c) => ({
        id: `custom-${c.id}`,
        platform: c.platform as ClipPlatform,
        title: c.title,
        url: c.url,
        thumbnail: c.thumbnail || undefined,
        duration: c.duration || undefined,
        date: c.date,
        category: c.category || undefined,
        description: c.description || undefined,
        metricLabel: c.metricLabel,
        metricValue: c.metricValue,
      }));

    let clipsList = [...customForPlatform, ...baseClips];

    if (selectedPlatform === "twitch" && selectedCategory) {
      clipsList = clipsList.filter((clip) => clip.category === selectedCategory);
    }

    if (metricFilter !== "all") {
      const minVal = Number(metricFilter);
      clipsList = clipsList.filter((clip) => clip.metricValue >= minVal);
    }

    clipsList = sortClips(clipsList, sortBy);

    return clipsList;
  }, [selectedCategory, selectedPlatform, twitchUnavailable, sortBy, metricFilter, adminClipsQuery.data, hiddenClipsQuery.data]);

  const totalPlatformMetric = activePlatformClips.reduce((sum, clip) => sum + clip.metricValue, 0);
  const mostPopularMetric = activePlatformClips.length > 0 ? Math.max(...activePlatformClips.map((clip) => clip.metricValue)) : 0;
  const platformMetricLabel = selectedPlatform === "instagram" ? "Me gusta" : "Visualizaciones";

  const availableGlobalPlatforms = useMemo(() => {
    const platforms = new Set<ClipPlatform>(["youtube", "instagram", "kick"]);
    if (!twitchUnavailable) platforms.add("twitch");
    return platforms;
  }, [twitchUnavailable]);

  const globalMetricItems = useMemo(
    (): Array<{ metricValue: number; platform?: string }> => [
      ...Object.values(PLATFORM_CLIPS).flat().filter((clip) => !(hiddenClipsQuery.data || []).some((hidden) => hidden.clipId === clip.id)),
      ...(adminClipsQuery.data || []).map((clip) => ({ metricValue: clip.metricValue, platform: clip.platform })),
    ],
    [adminClipsQuery.data, hiddenClipsQuery.data]
  );
  const globalMetrics = summarizeGlobalMetrics(globalMetricItems, availableGlobalPlatforms);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/85 backdrop-blur-md sticky top-0 z-50">
        <div className="container py-4 md:py-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-md">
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
              <Link href="/kick">
                <Button variant="outline" className="gap-2 border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20">
                  <KickIcon className="w-4 h-4" />
                  Kick Hub
                </Button>
              </Link>
              <Link href="/admin">
                <Button variant="outline" className="gap-2 border-primary/40 bg-primary/10 text-primary hover:bg-primary/20">
                  <ShieldCheck className="w-4 h-4" />
                  Panel Admin
                </Button>
              </Link>
              <SocialDropdown />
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

          {/* Mobile Menu Dropdown */}
          {isMobileMenuOpen && (
            <nav id="mobile-header-menu" className="mt-4 flex flex-col gap-2 rounded-2xl border border-border/60 bg-card p-4 shadow-lg md:hidden">
              <Link href={HEADER_INTERNAL_LINKS[0].href} onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start gap-2 text-foreground">
                  <Search className="w-4 h-4" />
                  {HEADER_INTERNAL_LINKS[0].label}
                </Button>
              </Link>
              <Link href={HEADER_INTERNAL_LINKS[1].href} onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start gap-2 text-foreground">
                  <LinkIcon className="w-4 h-4" />
                  {HEADER_INTERNAL_LINKS[1].label}
                </Button>
              </Link>
              <Link href="/kick" onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start gap-2 text-emerald-600 dark:text-emerald-400">
                  <KickIcon className="w-4 h-4" />
                  Kick Hub
                </Button>
              </Link>
              <Link href="/admin" onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start gap-2 text-primary">
                  <ShieldCheck className="w-4 h-4" />
                  Panel Admin (Propietario)
                </Button>
              </Link>
              <div className="border-t border-border/50 pt-2">
                <p className="px-3 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Redes sociales</p>
                <Link href="/youtube" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start gap-2 text-foreground">
                    <Youtube className="w-4 h-4 text-red-500" />
                    YouTube Hub
                  </Button>
                </Link>
                <Link href="/instagram" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start gap-2 text-foreground">
                    <Instagram className="w-4 h-4 text-pink-500" />
                    Instagram Hub
                  </Button>
                </Link>
                <Link href="/redes-sociales" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start gap-2 text-foreground">
                    <Share2 className="w-4 h-4 text-primary" />
                    Fuentes de referencia
                  </Button>
                </Link>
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
            <div className="p-4 rounded-lg bg-card border border-border shadow-sm">
              <p className="text-sm text-muted-foreground">Clips globales visibles</p>
              <p className="text-2xl font-bold text-primary">{globalMetrics.count.toLocaleString("es-MX")}</p>
            </div>
            <div className="p-4 rounded-lg bg-card border border-border shadow-sm" title="Suma de las métricas disponibles de Twitch, YouTube, Instagram y Kick">
              <p className="text-sm text-muted-foreground">Métricas globales (suma)</p>
              <p className="text-2xl font-bold text-primary">{globalMetrics.total.toLocaleString("es-MX")}</p>
              <p className="mt-1 text-xs text-muted-foreground">Vistas y me gusta combinados de las plataformas disponibles</p>
            </div>
            <div className="p-4 rounded-lg bg-card border border-border shadow-sm">
              <p className="text-sm text-muted-foreground">Mayor métrica global</p>
              <p className="text-2xl font-bold text-primary">{globalMetrics.mostPopular.toLocaleString("es-MX")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Notices */}
      <section className="container pb-8" aria-label="Avisos de disponibilidad">
        <div className="grid gap-4">
          <article role="alert" className={AVAILABILITY_NOTICE_STYLES.twitch}>
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="font-bold">Aviso sobre Twitch</h3>
                <p className="mt-1 text-sm leading-6 text-white md:text-base">{TWITCH_BAN_NOTICE}</p>
              </div>
            </div>
          </article>
          <article className={AVAILABILITY_NOTICE_STYLES.kick}>
            <div className="flex items-start gap-3">
              <BadgeCheck className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="font-bold">Streams alternativos</h3>
                <p className="mt-1 text-sm leading-6 text-white md:text-base">{KICK_STREAM_NOTICE}</p>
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
          <aside className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {selectedPlatform === "twitch" ? (
                <CategoryFilter selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />
              ) : (
                <div className="rounded-xl border border-border/50 bg-card p-4 shadow-sm">
                  <h4 className="font-semibold text-sm text-foreground">Contenido dedicado</h4>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">Se muestran publicaciones disponibles que tienen a Brayan como protagonista o tema principal.</p>
                </div>
              )}
              <div className="space-y-2 rounded-xl border border-border/50 bg-card p-4 shadow-sm">
                <h4 className="font-semibold text-sm text-foreground">Estadísticas</h4>
                <p className="text-xs text-muted-foreground">Clips mostrados: <span className="font-medium text-foreground">{activePlatformClips.length}</span></p>
                <p className="text-xs text-muted-foreground">Métricas agregadas: <span className="font-medium text-foreground">{totalPlatformMetric.toLocaleString("es-MX")}</span></p>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-3 space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-xl font-bold text-foreground">Clips dedicados a Brayan · {PLATFORM_LABELS[selectedPlatform]}</h3>
                <p className="mt-1 text-xs text-muted-foreground">Solo contenido disponible y verificable; haz clic en cualquier tarjeta para abrir el modo de enfoque.</p>
              </div>
              <PlatformClipSwitch
                value={selectedPlatform}
                onChange={(platform) => { setSelectedPlatform(platform); setSelectedCategory(null); }}
                disabledPlatforms={{ twitch: twitchUnavailable }}
              />
            </div>

            <ClipGalleryControls
              sortBy={sortBy}
              metricFilter={metricFilter}
              onSortChange={setSortBy}
              onMetricFilterChange={setMetricFilter}
              resultCount={activePlatformClips.length}
            />

            {selectedPlatform === "kick" && (
              <article className="rounded-2xl border border-emerald-500/30 bg-card p-5 shadow-sm">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">Métricas públicas de Kick</p>
                    <p className="mt-1 text-sm text-muted-foreground">{kickQuery.data?.isLive ? `En directo: ${kickQuery.data.streamTitle || "Transmisión activa"}` : "Brayanthecrack está offline en Kick."}</p>
                  </div>
                  <Button variant="outline" onClick={() => void kickQuery.refetch()} disabled={kickQuery.isFetching} className="gap-2"><RefreshCw className={`h-4 w-4 ${kickQuery.isFetching ? "animate-spin" : ""}`} />Actualizar métricas</Button>
                </div>
                {kickQuery.data && <div className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-3"><span className="text-muted-foreground">Espectadores: <strong className="text-foreground">{kickQuery.data.isLive ? kickQuery.data.viewerCount.toLocaleString("es-MX") : "—"}</strong></span><span className="text-muted-foreground">Categoría: <strong className="text-foreground">{kickQuery.data.category || "—"}</strong></span><span className="text-muted-foreground">Consulta: <strong className="text-foreground">{new Date(kickQuery.data.fetchedAt).toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" })}</strong></span></div>}
              </article>
            )}

            {selectedPlatform === "twitch" && twitchUnavailable ? (
              <div className="rounded-2xl border border-amber-500/30 bg-card p-8 text-center shadow-sm space-y-3">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <AlertTriangle className="h-6 w-6" />
                </div>
                <h4 className="text-lg font-bold text-foreground">Deshabilitado temporalmente</h4>
                <p className="text-sm text-muted-foreground max-w-md mx-auto">
                  El canal de Twitch y sus clips se encuentran temporalmente deshabilitados debido al estado actual del canal. Puedes explorar las demás plataformas mediante el switch superior.
                </p>
                <Button variant="outline" size="sm" onClick={() => setTwitchUnavailable(false)} className="mt-2">Reintentar conexión</Button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {activePlatformClips.map((clip) => (
                    <PlatformClipCard key={clip.id} clip={clip} onFocus={() => setFocusedClip(clip)} />
                  ))}
                </div>

                <ClipFocusModal clip={focusedClip} open={Boolean(focusedClip)} onOpenChange={(open) => { if (!open) setFocusedClip(null); }} />

                {activePlatformClips.length === 0 && (
                  <div className="rounded-xl border border-border/50 bg-card py-16 text-center">
                    <p className="font-semibold text-foreground">No hay clips verificables de Brayan en {PLATFORM_LABELS[selectedPlatform]} con los filtros seleccionados.</p>
                    <p className="mt-2 text-xs text-muted-foreground">Prueba restableciendo los filtros de métricas o explorando otra plataforma.</p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      {/* Disqus Comments Section */}
      <section className="container pb-16" aria-labelledby="comments-heading">
        <div className="max-w-4xl mx-auto rounded-2xl bg-card border border-border/60 p-6 md:p-8 shadow-sm">
          <h3 id="comments-heading" className="text-2xl font-bold text-foreground mb-2">Comentarios de la comunidad</h3>
          <p className="text-sm text-muted-foreground mb-6">Comparte tu opinión sobre los mejores momentos de Brayan.</p>
          <DisqusComments />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/60 bg-card py-8 text-center text-xs text-muted-foreground">
        <div className="container space-y-2">
          <p>© 2026 Ruitzo Studios Media. Todos los derechos reservados.</p>
          <p>Sitio dedicado a <a href="https://www.twitch.tv/brayanthecrack" target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">brayanthecrack</a> y sus transmisiones alternativas.</p>
        </div>
      </footer>
    </div>
  );
}
