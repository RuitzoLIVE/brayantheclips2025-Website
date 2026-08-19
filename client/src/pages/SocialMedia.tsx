import { Button } from "@/components/ui/button";
import { InstagramReelCard } from "@/components/InstagramReelCard";
import { YouTubeVideoCard } from "@/components/YouTubeVideoCard";
import { instagramReels, youtubeVideos } from "@/lib/socialMediaData";
import { TEMPORARY_TWITCH_NOTICE } from "@/lib/socialPlatformAvailability";
import { Link } from "wouter";
import { AlertTriangle, ArrowLeft, Instagram, Youtube, Twitch } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SocialFollowerCounter } from "@/components/SocialFollowerCounter";
import { SOCIAL_FOLLOWER_FALLBACKS } from "@/lib/socialFollowerData";
import { useState } from "react";

type SocialPlatform = "twitch" | "youtube" | "instagram";

export default function SocialMedia() {
  const [activePlatform, setActivePlatform] = useState<SocialPlatform>("youtube");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="icon" className="hover:bg-secondary">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold text-foreground">Redes Sociales</h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-12">
        {/* Platform Tabs */}
        <div className="flex gap-3 mb-12 border-b border-border/50 pb-6">
          <Button
            onClick={() => setActivePlatform("youtube")}
            variant={activePlatform === "youtube" ? "default" : "outline"}
            className={`gap-2 ${
              activePlatform === "youtube"
                ? "bg-red-500 hover:bg-red-600 text-white"
                : ""
            }`}
          >
            <Youtube className="w-4 h-4" />
            YouTube
          </Button>
          <Button
            onClick={() => setActivePlatform("instagram")}
            variant={activePlatform === "instagram" ? "default" : "outline"}
            className={`gap-2 ${
              activePlatform === "instagram"
                ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:from-pink-600 hover:to-purple-600"
                : ""
            }`}
          >
            <Instagram className="w-4 h-4" />
            Instagram
          </Button>
          <Button
            onClick={() => setActivePlatform("twitch")}
            variant={activePlatform === "twitch" ? "default" : "outline"}
            className={`gap-2 ${
              activePlatform === "twitch"
                ? "bg-amber-600 hover:bg-amber-700 text-white"
                : "border-amber-500/40 text-amber-700 hover:bg-amber-500/10 dark:text-amber-300"
            }`}
          >
            <Twitch className="w-4 h-4" />
            Twitch: temporalmente baneado
          </Button>
        </div>

        {/* Twitch Section */}
        {activePlatform === "twitch" && (
          <section aria-labelledby="twitch-status-title">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-2">
                <Twitch className="w-8 h-8 text-amber-600" />
                <h2 id="twitch-status-title" className="text-3xl font-bold text-foreground">Twitch</h2>
              </div>
            </div>

            <div role="alert" className="max-w-3xl rounded-xl bg-amber-500/10 px-6 py-5 text-amber-950 dark:text-amber-100">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-300" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Twitch temporalmente baneado</p>
                  <p className="mt-1 text-sm leading-6">{TEMPORARY_TWITCH_NOTICE}</p>
                </div>
              </div>
            </div>
            <div className="mt-6 max-w-3xl">
              <SocialFollowerCounter config={SOCIAL_FOLLOWER_FALLBACKS.twitch} />
            </div>
          </section>
        )}

        {/* YouTube Section */}
        {activePlatform === "youtube" && (
          <section>
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-2">
                <Youtube className="w-8 h-8 text-red-500" />
                <h2 className="text-3xl font-bold text-foreground">Videos de YouTube</h2>
              </div>
              <p className="text-muted-foreground">
                Clips y videos de <span className="font-semibold text-primary">@RuitzoLIVE</span> y <span className="font-semibold text-primary">@RuitClips</span>
              </p>
            </div>

            {/* Videos Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {youtubeVideos.map((video) => (
                <YouTubeVideoCard key={video.id} video={video} />
              ))}
            </div>

            {/* Empty State */}
            {youtubeVideos.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No hay videos disponibles en este momento.</p>
              </div>
            )}
          </section>
        )}

        {/* Instagram Section */}
        {activePlatform === "instagram" && (
          <section>
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-2">
                <Instagram className="w-8 h-8 text-pink-500" />
                <h2 className="text-3xl font-bold text-foreground">Instagram Reels</h2>
              </div>
              <p className="text-muted-foreground">
                Los mejores reels de <span className="font-semibold text-primary">@ruitzolive</span> y <span className="font-semibold text-primary">@brayanthecrack_</span>
              </p>
            </div>

            {/* Reels Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {instagramReels.map((reel) => (
                <InstagramReelCard key={reel.id} reel={reel} />
              ))}
            </div>

            {/* Empty State */}
            {instagramReels.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No hay reels disponibles en este momento.</p>
              </div>
            )}
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-card/50 backdrop-blur-sm mt-16">
        <div className="container py-8">
          <p className="text-sm text-muted-foreground">
            © 2026 Ruitzo Studios Media. Canal: <span className="font-semibold text-primary">@brayanthecrack</span>. Todos los clips pertenecen a su respectivos creadores.
          </p>
          <div className="flex items-center gap-4 mt-4">
            <a
              href="https://www.youtube.com/@brayancrackyt"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              YouTube
            </a>
            <a
              href="https://www.instagram.com/ruitzolive/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
