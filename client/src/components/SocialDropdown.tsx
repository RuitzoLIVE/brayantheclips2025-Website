import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Share2 } from "lucide-react";

export function SocialDropdown() {
  return (
    <Link href="/redes-sociales">
      <Button variant="outline" className="gap-2 border-primary/30 bg-primary/10 text-primary hover:bg-primary/20">
        <Share2 className="w-4 h-4" />
        Hub Social
      </Button>
    </Link>
  );
}
