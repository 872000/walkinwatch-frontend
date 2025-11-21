// src/lib/safeTime.ts
import { format } from "date-fns";

/**
 * Safely formats an ISO-ish date string.
 * Returns "—" if the value is missing or invalid.
 */
export function safeFormatTime(
  value: string | null | undefined,
  pattern: string = "p" // "p" = localized time, use "PP p" for date + time
): string {
  if (!value) return "—";

  const d = new Date(value);
  if (Number.isNaN(d.getTime())) {
    return "—";
  }

  try {
    return format(d, pattern);
  } catch {
    return "—";
  }
}

export function safeFormatDateTime(
  value: string | null | undefined
): string {
  return safeFormatTime(value, "PP p");
}
