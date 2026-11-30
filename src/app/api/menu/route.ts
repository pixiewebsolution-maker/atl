import { NextResponse } from "next/server";
import { getCategoryTree } from "@/lib/category-tree";

// WordPress category tree for the navbar and footer.
// A GET route (instead of a Server Action) so the WooCommerce fetch is served from
// Next's data cache and the response can be cached by the browser and Vercel's CDN.
export const dynamic = "force-dynamic";

export async function GET() {
  const tree = await getCategoryTree();

  // WordPress unreachable or empty: cache the empty answer only briefly, so categories
  // show up soon after WordPress is back.
  const cacheControl = tree.length
    ? "public, max-age=300, s-maxage=300, stale-while-revalidate=86400"
    : "public, max-age=60, s-maxage=60";

  return NextResponse.json(tree, { headers: { "Cache-Control": cacheControl } });
}
