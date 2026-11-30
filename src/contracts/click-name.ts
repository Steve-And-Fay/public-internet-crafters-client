import { safeLabel } from "./analytics-event.js";

const GENERATED_ID = /^(?:radix-|headlessui-|react-aria|:r)/iu;

/** True when an element id is safe to send: short, not generated, and unlikely to carry data. */
function usableId(value: unknown): value is string {
  if (typeof value !== "string" || value === "" || value.length > 64) return false;
  // Only ids that sanitizing cannot change. Otherwise a check made here on the raw value
  // (an "@", digits kept apart by spaces) says nothing about the label that is sent.
  if (!/^[a-zA-Z0-9._:-]+$/u.test(value)) return false;
  if (value.startsWith(":") || value.endsWith(":") || GENERATED_ID.test(value)) return false;
  // Count every digit, not the longest run: "520.555.0100" has no run of five.
  return value.replace(/\D/gu, "").length < 5;
}

/**
 * Structural name for a click, never taken from text, values, or URLs.
 * Order: explicit `data-ic-track` tag, own id as `id:<id>`, nearest ancestor id as `in:<id>`.
 */
export function structuralClickName(input: {
  tag?: unknown;
  id?: unknown;
  ancestorId?: unknown;
}): string | undefined {
  const tag = safeLabel(input.tag);
  if (tag) return tag;
  if (usableId(input.id)) return safeLabel(`id:${input.id}`);
  if (usableId(input.ancestorId)) return safeLabel(`in:${input.ancestorId}`);
  return undefined;
}
