import { canonicalSlug } from "./category-aliases";

// Photos for each main product range, keyed by category slug (see category-aliases.ts).
// Only used for categories that exist in WordPress; one without a photo here gets an icon.
// A range with two photos slides between them (see CategoryPhotos.tsx).
const IMAGES: Record<string, string[]> = {
  weighing: ["/images/categories/weighing-1.webp", "/images/categories/weighing-2.webp"],
  "billing-solutions": ["/images/categories/billing-solutions.webp"],
  "printing-scales": ["/images/categories/printing-scales.webp"],
  counting: ["/images/categories/counting.webp"],
  sealing: ["/images/categories/sealing.webp"],
  labelling: ["/images/categories/labelling.webp"],
  filling: ["/images/categories/filling.webp"],
  other: ["/images/categories/other products.png"],
};

/** Every photo for a category, whatever spelling of its slug WordPress uses (empty when it has none). */
export function categoryImages(slug: string): string[] {
  return IMAGES[canonicalSlug(slug)] ?? [];
}

/** The main photo for a category. */
export function categoryImage(slug: string): string | undefined {
  return categoryImages(slug)[0];
}
