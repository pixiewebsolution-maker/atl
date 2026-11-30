import { buildCategoryTree, type CategoryNode } from "./category-data";
import { getWooCommerceCategories } from "./woocommerce-categories";

// Only what pages need, so ids etc. aren't sent to the browser.
const toNode = ({ title, slug, children }: CategoryNode): CategoryNode => ({
  title,
  slug,
  ...(children?.length ? { children: children.map(toNode) } : {}),
});

/**
 * The categories that exist in WordPress, in catalogue order. Every menu, filter and list on
 * the site uses this. Empty only if WordPress has none or can't be reached. Server only.
 */
export async function getCategoryTree(): Promise<CategoryNode[]> {
  return buildCategoryTree(await getWooCommerceCategories()).map(toNode);
}
