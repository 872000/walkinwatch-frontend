// src/features/walkins/utils/formatSlotId.ts
import { format } from "date-fns";

/**
 * Walk-in slot IDs are stored as strings like:
 *   "2025-01-18T09:00"
 * or even ISO timestamps.
 * This helper tries to format them nicely.
 */
export function formatSlotId(raw?: string | null): string {
  if (!raw) return "—";

  // 1) If it's already a valid Date string
  const direct = Date.parse(raw);
  if (!Number.isNaN(direct)) {
    return format(new Date(direct), "PP p");
  }

  // 2) Normalize things like "2025-01-18 09:00" -> "2025-01-18T09:00"
  const normalized = raw.replace(" ", "T");
  const normalizedTs = Date.parse(normalized);
  if (!Number.isNaN(normalizedTs)) {
    return format(new Date(normalizedTs), "PP p");
  }

  // 3) Try very simple “date|time” or “dateTtime” pattern
  const parts = raw.split(/[T|]/);
  if (parts.length === 2) {
    const combined = `${parts[0]}T${parts[1]}`;
    const combinedTs = Date.parse(combined);
    if (!Number.isNaN(combinedTs)) {
      return format(new Date(combinedTs), "PP p");
    }
  }

  // 4) Fallback: show whatever we have instead of "—"
  return raw;
}
