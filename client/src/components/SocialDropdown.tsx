import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ChevronDown, Youtube, Instagram, Radio, Share2 } from "lucide-react";

export function SocialDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="gap-2 border-primary/30 bg-primary/10 text-primary hover:bg-primary/20"
        aria-expanded={isOpen}
      >
        <Share2 className="w-4 h-4" />
        Redes Sociales
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
      </Button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-card border border-border shadow-lg p-2 z-50 space-y-1 animate-in fade-in-50 zoom-in-95">
          <Link
            href="/redes-sociales"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-foreground hover:bg-secondary transition-colors"
          >
            <Share2 className="w-4 h-4 text-primary" />
            <span>Resumen general</span>
          </Link>
          <Link
            href="/kick"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-foreground hover:bg-secondary transition-colors"
          >
            <Radio className="w-4 h-4 text-emerald-500" />
            <span>Kick Hub & Streams</span>
          </Link>
          <Link
            href="/youtube"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-foreground hover:bg-secondary transition-colors"
          >
            <Youtube className="w-4 h-4 text-red-500" />
            <span>YouTube Hub & Canales</span>
          </Link>
          <Link
            href="/instagram"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-foreground hover:bg-secondary transition-colors"
          >
            <Instagram className="w-4 h-4 text-rose-500" />
            <span>Instagram & Reels</span>
          </Link>
        </div>
      )}
    </div>
  );
}
