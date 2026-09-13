// Class-name joiner.
//
// Before this existed, every conditional class in the codebase was a raw
// template literal with an inline ternary, and specificity fights were settled
// with `!important` (e.g. MagneticButton called with "!px-4 !py-2 !text-xs").
// A joiner plus components that accept a `className` override removes both.
//
// Deliberately dependency-free: no clsx, no tailwind-merge. Conflict resolution
// is not needed here because the design system owns the class strings — a caller
// overriding padding passes the override and nothing else fights it.

type ClassValue =
  | string
  | number
  | null
  | undefined
  | false
  | ClassValue[]
  | Record<string, boolean | null | undefined>;

export function cn(...inputs: ClassValue[]): string {
  const out: string[] = [];

  for (const input of inputs) {
    if (!input) continue;

    if (typeof input === "string" || typeof input === "number") {
      out.push(String(input));
    } else if (Array.isArray(input)) {
      const nested = cn(...input);
      if (nested) out.push(nested);
    } else {
      for (const key in input) {
        if (input[key]) out.push(key);
      }
    }
  }

  return out.join(" ");
}
