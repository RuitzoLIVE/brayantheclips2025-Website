import type { PlatformClip } from "./platformClipData";
import type { ClipSortOption } from "@/components/ClipGalleryControls";

function parseRelativeDate(dateStr: string): number {
  const lower = dateStr.toLowerCase();
  const now = Date.now();
  const day = 24 * 60 * 60 * 1000;

  const absoluteDate = Date.parse(dateStr);
  if (!Number.isNaN(absoluteDate)) return absoluteDate;

  if (lower.includes("day") || lower.includes("días") || lower.includes("dia")) {
    const match = lower.match(/\d+/);
    const days = match ? parseInt(match[0], 10) : 1;
    return now - days * day;
  }
  if (lower.includes("week") || lower.includes("semana")) {
    const match = lower.match(/\d+/);
    const weeks = match ? parseInt(match[0], 10) : 1;
    return now - weeks * 7 * day;
  }
  if (lower.includes("month") || lower.includes("mes")) {
    const match = lower.match(/\d+/);
    const months = match ? parseInt(match[0], 10) : 1;
    return now - months * 30 * day;
  }
  if (lower.includes("year") || lower.includes("año") || lower.includes("ano")) {
    const match = lower.match(/\d+/);
    const years = match ? parseInt(match[0], 10) : 1;
    return now - years * 365 * day;
  }
  return now - 90 * day; // Por defecto 3 meses atrás
}

export function sortClips(clips: PlatformClip[], sortBy: ClipSortOption): PlatformClip[] {
  const copy = [...clips];
  copy.sort((a, b) => {
    if (sortBy === "metric-desc") return b.metricValue - a.metricValue;
    if (sortBy === "metric-asc") return a.metricValue - b.metricValue;
    if (sortBy === "recent") return parseRelativeDate(b.date) - parseRelativeDate(a.date);
    if (sortBy === "oldest") return parseRelativeDate(a.date) - parseRelativeDate(b.date);
    // relevance: combinación ponderada de métrica y recencia
    const scoreA = a.metricValue * 2 + (parseRelativeDate(a.date) / 1e12);
    const scoreB = b.metricValue * 2 + (parseRelativeDate(b.date) / 1e12);
    return scoreB - scoreA;
  });
  return copy;
}
