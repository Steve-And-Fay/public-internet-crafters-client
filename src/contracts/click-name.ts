import { safeLabel } from "./analytics-event.js";

const GENERATED_ID = /^(?:radix-|headlessui-|react-aria|:r)/iu;

/** True when an element id is safe to send: short, not generated, and unlikely to carry data. */
function usableId(value: unknown): value is string {
  if (typeof value !== "string" || value === "" || value.length > 64) return false;
  if (value.startsWith(":") || value.endsWith(":") || GENERATED_ID.test(value)) return false;
  return !/\d{5,}/u.test(value) && !value.includes("@");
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
