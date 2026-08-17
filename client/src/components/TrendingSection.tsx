import { twitchClips } from "@/lib/socialMediaData";
import { clips } from "@/lib/clipsData";
import { TrendingUp } from "lucide-react";

interface TrendingItem {
  id: string;
  title: string;
  views: number;
  platform: "twitch" | "instagram";
  url: string;
  thumbnail?: string;
  rank: number;
}

export function TrendingSection() {
  const allContent: TrendingItem[] = [
    ...clips.map((clip) => ({
      id: clip.id,
      title: clip.title,
      views: clip.views,
      platform: "twitch" as const,
      url: clip.url,
      rank: 0,
    })),
    ...twitchClips.map((clip) => ({
      id: clip.id,
      title: clip.title,
      views: clip.views,
      platform: "twitch" as const,
      url: clip.url,
      rank: 0,
    })),
  ];

  const trending = allContent
    .sort((a, b) => b.views - a.views)
    .slice(0, 5)
    .map((item, index) => ({
      ...item,
      rank: index + 1,
    }));

  return (
    <section className="py-16 bg-gradient-to-b from-background via-background to-primary/5">
      <div className="container">
        {/* Header */}
        <div className="flex items-center gap-3 mb-12">
          <div className="p-3 rounded-lg bg-gradient-to-br from-primary to-accent">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-foreground">Tendencias de Clips</h3>
            <p className="text-sm text-muted-foreground">Los clips de Twitch más populares del sitio</p>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {trending.map((item) => (
            <div
              key={item.id}
              className="relative p-6 rounded-2xl bg-card border border-border/60 shadow-sm flex flex-col justify-between hover:border-primary/50 transition-all duration-300"
            >
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-sm">
                #{item.rank}
              </div>
              <div className="space-y-3 mb-6">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-500/10 text-purple-600 dark:text-purple-400">
                  Twitch Clip
                </span>
                <h4 className="font-semibold text-foreground line-clamp-2">{item.title}</h4>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  👁️ {item.views.toLocaleString()} vistas
                </p>
              </div>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center py-2 px-4 rounded-xl text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Ver clip
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
