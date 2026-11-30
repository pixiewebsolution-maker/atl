import { canonicalSlug } from "./category-aliases";

// Photo for each main product range, keyed by category slug (see category-aliases.ts).
// Only used for categories that exist in WordPress; one without a photo here gets an icon.
const IMAGES: Record<string, string> = {
  weighing: "/images/categories/Weighing Systems.png",
  "billing-solutions": "/images/categories/Billing Solutions.png",
  "printing-scales": "/images/categories/Printing Scales.png",
  counting: "/images/categories/Counting Machines.png",
  sealing: "/images/categories/Sealing Machines.png",
  labelling: "/images/categories/Labelling Systems.png",
  filling: "/images/categories/Filling Machines.png",
  other: "/images/categories/other products.png",
};

/** The range photo for a category, whatever spelling of its slug WordPress uses. */
export function categoryImage(slug: string): string | undefined {
  return IMAGES[canonicalSlug(slug)];
}
