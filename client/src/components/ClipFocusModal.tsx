import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ExternalLink, Eye, Play } from "lucide-react";
import type { PlatformClip } from "@/lib/platformClipData";
import { getTwitchClipEmbedUrl } from "@/lib/twitchEmbed";

type ClipFocusModalProps = {
  clip: PlatformClip | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const PLATFORM_CLASSES = {
  twitch: "bg-purple-600 text-white",
  youtube: "bg-red-600 text-white",
  instagram: "bg-pink-600 text-white",
  kick: "bg-emerald-600 text-white",
} as const;

export function ClipFocusModal({ clip, open, onOpenChange }: ClipFocusModalProps) {
  if (!clip) return null;

  const twitchEmbedUrl = clip.platform === "twitch" ? getTwitchClipEmbedUrl(clip.url, window.location.hostname) : null;
  const youtubeMatch = clip.platform === "youtube" ? clip.url.match(/(?:v=|youtu\.be\/)([^&#?]+)/) : null;
  const youtubeEmbedUrl = youtubeMatch?.[1] ? `https://www.youtube.com/embed/${youtubeMatch[1]}` : null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl overflow-hidden p-0 sm:max-w-3xl">
        <div className="relative aspect-video w-full bg-black">
          {twitchEmbedUrl ? (
            <iframe src={twitchEmbedUrl} height="100%" width="100%" allowFullScreen className="h-full w-full border-0" />
          ) : youtubeEmbedUrl ? (
            <iframe src={youtubeEmbedUrl} height="100%" width="100%" allowFullScreen className="h-full w-full border-0" />
          ) : clip.thumbnail ? (
            <img src={clip.thumbnail} alt={clip.title} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center p-6 text-center text-white">
              <p className="text-lg font-bold">Contenido dedicado a Brayan</p>
            </div>
          )}
          <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider shadow-md ${PLATFORM_CLASSES[clip.platform]}`}>
            {clip.platform}
          </span>
        </div>

        <div className="space-y-4 p-6">
          <DialogHeader className="text-left">
            <DialogTitle className="text-xl font-bold text-foreground">{clip.title}</DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">{clip.description || "Clip verificado y dedicado al canal de brayanthecrack."}</DialogDescription>
          </DialogHeader>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
              <Eye className="h-4 w-4 text-primary" /> {clip.metricValue.toLocaleString("es-MX")} {clip.metricLabel}
            </span>
            <span>Publicado: {clip.date}</span>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cerrar
            </Button>
            <Button asChild className="gap-2 bg-primary hover:bg-primary/90">
              <a href={clip.url} target="_blank" rel="noopener noreferrer">
                Ver en {clip.platform} original <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
