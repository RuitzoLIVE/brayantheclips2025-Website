import { Button } from "@/components/ui/button";
import { categoryLabels, categoryDescriptions } from "@/lib/clipsData";
import { Zap, Sparkles, Gamepad2, MessageCircle, Trophy, Laugh, Tag } from "lucide-react";

interface CategoryFilterProps {
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
  categories: string[];
}

export function CategoryFilter({ selectedCategory, onCategoryChange, categories }: CategoryFilterProps) {
  const icons = {
    reactions: Zap,
    absurd: Sparkles,
    gameplay: Gamepad2,
    community: MessageCircle,
    epic: Trophy,
    dark_humor: Laugh,
  } as const;

  const sortedCategories = [...categories].sort((a, b) => a.localeCompare(b, "es", { sensitivity: "base" }));

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3">Filtrar por Categoría</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
          {/* All Button */}
          <Button
            onClick={() => onCategoryChange(null)}
            variant={selectedCategory === null ? "default" : "outline"}
            className="h-auto flex flex-col items-center justify-center py-3 gap-1 transition-all"
          >
            <span className="text-lg">🎬</span>
            <span className="text-xs font-medium">Todos</span>
          </Button>

          {/* Category Buttons */}
          {sortedCategories.map((id) => {
            const Icon = icons[id as keyof typeof icons] ?? Tag;
            const label = categoryLabels[id] ?? id;
            const description = categoryDescriptions[id] ?? `Clips clasificados como ${label.toLowerCase()}.`;

            return (
            <Button
              key={id}
              onClick={() => onCategoryChange(id)}
              variant={selectedCategory === id ? "default" : "outline"}
              className="h-auto flex flex-col items-center justify-center py-3 gap-1 transition-all"
              title={description}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[11px] font-medium leading-tight text-center">{label}</span>
            </Button>
            );
          })}
        </div>
        {sortedCategories.length === 0 && <p className="text-xs text-muted-foreground">No hay categorías disponibles para este feed.</p>}
      </div>

      {/* Category Description */}
      {selectedCategory && (
        <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
          <p className="text-sm text-foreground">
            <span className="font-semibold">{categoryLabels[selectedCategory] ?? selectedCategory}:</span>{" "}
            {categoryDescriptions[selectedCategory] ?? `Clips clasificados como ${selectedCategory.toLowerCase()}.`}
          </p>
        </div>
      )}
    </div>
  );
}
