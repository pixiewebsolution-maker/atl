// Different spellings of the same category's slug, the one WordPress uses now first.
// They only keep old links, range photos and the display order working when a category is
// renamed or recreated. They never add a category: the site shows what exists in WordPress.
const ALIASES: string[][] = [
  ["weighing", "weighing-scale"],
  ["jewellery-scale", "jewellary-scale", "jewellery-scales"],
  ["personal-weighing", "personnel-kitchen", "personal-kitchen"],
  ["lab-analytical-scales", "lab-amalytical-scales"],
  ["keypad-billing", "keypad-billing-machines"],
  ["cash-drawers", "cash-drawer"],
  ["receipt-label-printing-touch", "label-printing-touch"],
  ["token-dispenser", "token-dispensor"],
];

/** One spelling for every known variant of a slug ("weighing-scale" → "weighing"). Others come back unchanged. */
export function canonicalSlug(slug: string): string {
  return ALIASES.find((group) => group.includes(slug))?.[0] ?? slug;
}

/** Every known spelling of a slug, the current one first. */
export function slugSpellings(slug: string): string[] {
  return ALIASES.find((group) => group.includes(slug)) ?? [slug];
}
