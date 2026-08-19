import { AlertCircle, ExternalLink, Users } from "lucide-react";
import {
  formatFollowerCount,
  getFollowerSourceLabel,
  type SocialFollowerConfig,
  type SocialFollowerSource,
} from "@/lib/socialFollowerData";

type SocialFollowerCounterProps = {
  config: SocialFollowerConfig;
  followerCount?: number | null;
  source?: SocialFollowerSource;
  fetchedAt?: string;
  compact?: boolean;
};

function formatFetchedAt(value?: string) {
  if (!value) return null;
  return new Intl.DateTimeFormat("es-MX", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

export function SocialFollowerCounter({
  config,
  followerCount,
  source = config.source,
  fetchedAt,
  compact = false,
}: SocialFollowerCounterProps) {
  const fetchedLabel = formatFetchedAt(fetchedAt);

  if (source === "livecounts_html5" && config.embedUrl) {
    return (
      <div className={compact ? "rounded-xl border border-border/60 bg-background/60 p-3" : "rounded-2xl border border-border bg-card p-4 shadow-sm"}>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-primary" aria-hidden="true" />
            <span className="text-sm font-semibold text-foreground">Seguidores</span>
          </div>
          <span className="text-[11px] font-medium text-muted-foreground">HTML5</span>
        </div>
        <iframe
          title={`Contador de seguidores de ${config.handle}`}
          src={config.embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="mt-3 h-20 w-full rounded-lg border border-border/50 bg-background"
        />
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>{getFollowerSourceLabel(source)}</span>
          <a href={config.profileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-foreground">
            Ver perfil <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  if (source === "unavailable") {
    return (
      <div className={compact ? "rounded-xl border border-border/60 bg-background/60 p-3" : "rounded-2xl border border-border bg-card p-4 shadow-sm"}>
        <div className="flex items-start gap-2">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-foreground">Seguidores: No disponible</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">{config.unavailableReason || "La fuente pública no expone este dato."}</p>
          </div>
        </div>
        <div className="mt-2 flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>{getFollowerSourceLabel(source)}</span>
          <a href={config.profileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-foreground">
            Ver perfil <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className={compact ? "rounded-xl border border-border/60 bg-background/60 p-3" : "rounded-2xl border border-border bg-card p-4 shadow-sm"}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-primary" aria-hidden="true" />
          <span className="text-sm font-semibold text-foreground">Seguidores</span>
        </div>
        <span className="text-lg font-bold text-foreground">{formatFollowerCount(followerCount)}</span>
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>{getFollowerSourceLabel(source)}</span>
        {fetchedLabel && <span>Actualizado: {fetchedLabel}</span>}
      </div>
    </div>
  );
}
