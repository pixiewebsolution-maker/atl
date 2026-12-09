import { fetchWooCommerce } from "./woocommerce";

// Products go on offer by giving them the WooCommerce product tag "Offer" (or "Offers").
// They show in the home page offers strip and on /products?offers=1 (linked from /offers).

/** The ID of the offer tag, or null when no product has it yet. */
export async function offerTagId(): Promise<number | null> {
  const tags: { id: number; name: string; slug: string }[] = await fetchWooCommerce(
    "products/tags?per_page=100&hide_empty=true&_fields=id,name,slug",
  );
  const tag = Array.isArray(tags)
    ? tags.find((t) => ["offer", "offers"].includes(t.slug) || /^offers?$/i.test(t.name.trim()))
    : undefined;
  return tag?.id ?? null;
}
