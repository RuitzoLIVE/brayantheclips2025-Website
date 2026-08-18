import { ArrowDownUp, SlidersHorizontal } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type ClipSortOption = "relevance" | "metric-desc" | "metric-asc" | "recent" | "oldest";
export type ClipMetricFilter = "all" | "10" | "50" | "100";

type ClipGalleryControlsProps = {
  sortBy: ClipSortOption;
  metricFilter: ClipMetricFilter;
  onSortChange: (value: ClipSortOption) => void;
  onMetricFilterChange: (value: ClipMetricFilter) => void;
  resultCount: number;
};

export function ClipGalleryControls({
  sortBy,
  metricFilter,
  onSortChange,
  onMetricFilterChange,
  resultCount,
}: ClipGalleryControlsProps) {
  return (
    <div className="rounded-2xl border border-border/60 bg-card/70 p-4 shadow-sm">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 rounded-lg bg-primary/10 p-2 text-primary" aria-hidden="true">
            <SlidersHorizontal className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">Explora los clips</p>
            <p className="text-xs text-muted-foreground" aria-live="polite">
              {resultCount} {resultCount === 1 ? "resultado visible" : "resultados visibles"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex lg:items-center">
          <div className="space-y-1.5">
            <label htmlFor="clip-sort" className="text-xs font-medium text-muted-foreground">Ordenar por</label>
            <Select value={sortBy} onValueChange={(value) => onSortChange(value as ClipSortOption)}>
              <SelectTrigger id="clip-sort" size="sm" className="w-full bg-background sm:w-[190px]">
                <ArrowDownUp className="h-3.5 w-3.5" aria-hidden="true" />
                <SelectValue placeholder="Ordenar clips" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Relevancia</SelectItem>
                <SelectItem value="metric-desc">Más populares</SelectItem>
                <SelectItem value="metric-asc">Menos populares</SelectItem>
                <SelectItem value="recent">Más recientes</SelectItem>
                <SelectItem value="oldest">Más antiguos</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="clip-metric-filter" className="text-xs font-medium text-muted-foreground">Métrica mínima</label>
            <Select value={metricFilter} onValueChange={(value) => onMetricFilterChange(value as ClipMetricFilter)}>
              <SelectTrigger id="clip-metric-filter" size="sm" className="w-full bg-background sm:w-[190px]">
                <SelectValue placeholder="Métrica mínima" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Cualquier métrica</SelectItem>
                <SelectItem value="10">10 o más</SelectItem>
                <SelectItem value="50">50 o más</SelectItem>
                <SelectItem value="100">100 o más</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </div>
  );
}
