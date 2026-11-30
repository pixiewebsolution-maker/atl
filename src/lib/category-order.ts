import { canonicalSlug } from "./category-aliases";

// Display order for product categories, from the catalogue sheet (menus, filters, home page, footer).
//
// Keys are the parent category slug ("root" = top level); values list child slugs in order.
// Renamed categories are matched through category-aliases.ts.
//
// This is only an order: a slug listed here that isn't in WordPress is ignored, and
// WordPress categories that aren't listed come after the listed ones, alphabetically.
const CATEGORY_ORDER: Record<string, string[]> = {
  root: ["weighing", "billing-solutions", "printing-scales", "counting", "sealing", "labelling", "filling", "other"],
  weighing: [
    "retail-scales",
    "portable-scales",
    "platform-scales",
    "hanging-scales",
    "jewellery-scale",
    "personal-weighing",
    "lab-analytical-scales",
    "industrial-scales",
  ],
  "billing-solutions": [
    "keypad-billing",
    "android-touch-billing",
    "windows-touch-billing",
    "pos-printers",
    "label-printers",
    "barcode-scanners",
    "cash-drawers",
  ],
  "printing-scales": [
    "receipt-printing-keypad",
    "receipt-printing-touch",
    "label-printing-keypad",
    "receipt-label-printing-touch",
  ],
  counting: ["currency-counting", "value-counting", "coin-counting", "accessories-counting"],
  sealing: [
    "hand-sealing",
    "band-sealing",
    "foil-sealing",
    "induction-sealing",
    "vacuum-sealing",
    "cup-sealing",
    "tin-sealing",
    "heat-shrinking",
    "bag-closer",
    "accessories-sealing",
  ],
  labelling: ["batch-coder", "inkjet-printers", "bottle-labelling", "label-printers-labelling"],
  filling: ["weigh-filler", "liquid-filler", "paste-filler", "milk-filler", "pneumatic-filler", "automatic-packing"],
  other: ["token-dispenser", "gold-purity-analyser", "locker"],
};

// Returns the sort rank of `slug` among the children of `parentSlug`,
// or Infinity if it has no configured position.
export function getCategoryRank(parentSlug: string, slug: string): number {
  const idx = CATEGORY_ORDER[canonicalSlug(parentSlug)]?.indexOf(canonicalSlug(slug)) ?? -1;
  return idx === -1 ? Infinity : idx;
}
