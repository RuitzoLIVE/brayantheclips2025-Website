import { Instagram, Youtube } from "lucide-react";
import { Link } from "wouter";
import { KickIcon } from "@/components/KickIcon";

type Platform = "youtube" | "instagram" | "kick";

type UnifiedSocialHubTabsProps = {
  active: Platform | "overview";
};

const tabs: Array<{ id: Platform; label: string; icon: typeof Youtube; activeClass: string }> = [
  { id: "youtube", label: "YouTube", icon: Youtube, activeClass: "bg-red-600 text-white shadow-red-500/20" },
  { id: "instagram", label: "Instagram", icon: Instagram, activeClass: "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-pink-500/20" },
  { id: "kick", label: "Kick", icon: KickIcon, activeClass: "bg-emerald-600 text-white shadow-emerald-500/20" },
];

export function UnifiedSocialHubTabs({ active }: UnifiedSocialHubTabsProps) {
  return (
    <nav aria-label="Plataformas del hub unificado" className="flex flex-wrap gap-2 rounded-2xl border border-border bg-card/80 p-2 shadow-sm">
      <Link
        href="/redes-sociales"
        className={`inline-flex min-h-10 items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
          active === "overview" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
        }`}
      >
        Todas las redes
      </Link>
      {tabs.map(({ id, label, icon: Icon, activeClass }) => (
        <Link
          key={id}
          href={`/redes-sociales?platform=${id}`}
          className={`inline-flex min-h-10 items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
            active === id ? activeClass : "text-muted-foreground hover:bg-secondary hover:text-foreground"
          }`}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
          {label}
        </Link>
      ))}
    </nav>
  );
}
