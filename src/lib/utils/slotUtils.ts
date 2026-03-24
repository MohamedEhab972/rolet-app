const DIGITS = "0123456789";

/** Returns a random string of decimal digits with the given length. */
export function randomDigitString(length: number): string {
  return Array.from(
    { length },
    () => DIGITS[Math.floor(Math.random() * DIGITS.length)],
  ).join("");
}

/** Formats an ISO date string into a human-readable locale string. */
export function formatTransactionTime(isoString: string): string {
  return new Date(isoString).toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Returns today's date formatted as a long weekday + date label. */
export function getTodayLabel(): string {
  return new Date().toLocaleDateString(undefined, {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** Promise-based sleep utility. */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
