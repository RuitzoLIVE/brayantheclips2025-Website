export type MetricItem = {
  metricValue: number;
  platform?: string;
};

export function summarizeGlobalMetrics(items: MetricItem[], availablePlatforms?: ReadonlySet<string>) {
  const availableItems = availablePlatforms
    ? items.filter((item) => !item.platform || availablePlatforms.has(item.platform))
    : items;

  return {
    count: availableItems.length,
    total: availableItems.reduce((sum, item) => sum + Math.max(0, item.metricValue || 0), 0),
    mostPopular: availableItems.reduce((max, item) => Math.max(max, item.metricValue || 0), 0),
  };
}
