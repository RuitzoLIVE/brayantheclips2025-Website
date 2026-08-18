import React from "react";
import { Button } from "@/components/ui/button";
import { ExternalLink, Eye, Play } from "lucide-react";
import type { PlatformClip } from "@/lib/platformClipData";
import { getClipCardAriaLabels, isActivationKey } from "@/lib/platformClipCardA11y";

const PLATFORM_STYLES = {
  twitch: "bg-purple-600/90",
  youtube: "bg-red-600/90",
  instagram: "bg-pink-600/90",
  kick: "bg-emerald-600/90",
} as const;

export function PlatformClipCard({ clip, onFocus }: { clip: PlatformClip; onFocus?: () => void }) {
  const labels = getClipCardAriaLabels(clip.platform, clip.title);

  return (
    <article aria-label={labels.article} className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-xl focus-within:ring-2 focus-within:ring-primary/40 flex flex-col justify-between">
      <div>
        {clip.thumbnail ? (
          <div 
            onClick={(e) => {
              e.stopPropagation();
              onFocus?.();
            }}
            role="button"
            tabIndex={0}
            aria-label={labels.focus}
            onKeyDown={(e) => {
              if (isActivationKey(e.key)) {
                e.preventDefault();
                onFocus?.();
              }
            }}
            className="relative aspect-video overflow-hidden bg-muted cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
          >
            <img src={clip.thumbnail} alt={clip.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 transition-opacity group-hover:opacity-100">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-foreground shadow-lg"><Play className="ml-0.5 h-5 w-5 fill-current" /></span>
            </div>
            {clip.duration && <span className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-0.5 text-xs font-medium text-white">{clip.duration}</span>}
            <span className={`absolute left-2 top-2 rounded-full px-2.5 py-1 text-xs font-semibold text-white ${PLATFORM_STYLES[clip.platform]}`}>{clip.platform}</span>
          </div>
        ) : (
          <div 
            onClick={(e) => {
              e.stopPropagation();
              onFocus?.();
            }}
            role="button"
            tabIndex={0}
            aria-label={labels.focus}
            onKeyDown={(e) => {
              if (isActivationKey(e.key)) {
                e.preventDefault();
                onFocus?.();
              }
            }}
            className={`flex aspect-video items-center justify-center ${PLATFORM_STYLES[clip.platform]} p-6 text-center text-white cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white`}
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider">{clip.platform}</p>
              <p className="mt-2 font-bold">Contenido dedicado a Brayan</p>
            </div>
          </div>
        )}
        <div className="space-y-4 p-5">
          <div>
            <h4 className="line-clamp-2 font-bold text-foreground cursor-pointer hover:text-primary transition-colors" onClick={() => onFocus?.()}>{clip.title}</h4>
            <p className="mt-2 text-xs text-muted-foreground">{clip.description}</p>
          </div>
          <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1"><Eye className="h-3.5 w-3.5" /> {clip.metricValue.toLocaleString("es-MX")} {clip.metricLabel}</span>
            <span>{clip.date}</span>
          </div>
        </div>
      </div>
        <div className="p-5 pt-0 flex gap-2">
        <Button aria-label={labels.focus} variant="secondary" className="flex-1 gap-1.5 text-xs transition-transform hover:-translate-y-0.5" onClick={() => onFocus?.()}>
          <Play className="h-3.5 w-3.5" /> Enfoque
        </Button>
        <Button asChild variant="outline" className="flex-1 gap-1.5 text-xs">
          <a aria-label={labels.original} href={clip.url} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
            Original <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </Button>
      </div>
    </article>
  );
}
