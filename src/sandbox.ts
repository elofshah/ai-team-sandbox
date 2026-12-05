export function sum(values: readonly number[]): number {
  return values.reduce((total, value) => total + value, 0);
}

export function normalizeLabels(labels: readonly string[]): string[] {
  const normalized = labels.map((label) => label.trim().toLowerCase());
  return [...new Set(normalized.filter((label) => label.length > 0))];
}
