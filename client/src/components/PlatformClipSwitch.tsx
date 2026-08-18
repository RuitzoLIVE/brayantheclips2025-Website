import { motion } from "framer-motion";
import { Instagram, Radio, Twitch, Youtube } from "lucide-react";
import type { ClipPlatform } from "@/lib/platformClipData";

const OPTIONS: Array<{ value: ClipPlatform; label: string; icon: typeof Twitch; activeClass: string }> = [
  { value: "twitch", label: "Twitch", icon: Twitch, activeClass: "bg-purple-600 text-white" },
  { value: "youtube", label: "YouTube", icon: Youtube, activeClass: "bg-red-600 text-white" },
  { value: "instagram", label: "Instagram", icon: Instagram, activeClass: "bg-pink-600 text-white" },
  { value: "kick", label: "Kick", icon: Radio, activeClass: "bg-emerald-600 text-white" },
];

type PlatformClipSwitchProps = {
  value: ClipPlatform;
  onChange: (value: ClipPlatform) => void;
};

export function PlatformClipSwitch({ value, onChange }: PlatformClipSwitchProps) {
  return (
    <div className="relative inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-border/60 bg-card/80 p-1 shadow-sm" role="tablist" aria-label="Plataforma de clips">
      {OPTIONS.map((option) => {
        const Icon = option.icon;
        const isActive = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(option.value)}
            className={`relative inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${isActive ? option.activeClass : "text-muted-foreground hover:bg-secondary hover:text-foreground"}`}
          >
            {isActive && (
              <motion.span
                layoutId="active-platform-pill"
                className="absolute inset-0 -z-0 rounded-full"
                transition={{ type: "spring", stiffness: 420, damping: 30 }}
              />
            )}
            <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
            <span className="relative z-10">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
