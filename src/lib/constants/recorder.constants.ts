export const QUALITY_SETTINGS = {
  low: { videoBitsPerSecond: 1000000 },
  medium: { videoBitsPerSecond: 2500000 },
  high: { videoBitsPerSecond: 5000000 },
} as const;

export const DEFAULT_OPTIONS = {
  quality: "medium" as const,
  format: "webm",
};
