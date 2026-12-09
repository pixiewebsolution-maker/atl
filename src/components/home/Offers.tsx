import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Marquee from "@/components/motion/Marquee";
import { fetchAllWooCommerce } from "@/lib/woocommerce";
import { offerTagId } from "@/lib/offers";
import { decodeEntities } from "@/lib/html";
import { formatINR, getPriceNote, getPricing, gstLabel } from "@/lib/product-utils";

const FIELDS = "id,name,price,regular_price,price_html,images,short_description";
// How many stand-in discounts to show while no product is tagged (tagged offers have no limit).
const MAX_STAND_IN = 14;

type Offer = { id: number; name: string; image: string; price: number; mrp: number | null; save: number; gst: string | null };

function toOffer(p: any): Offer | null {
  const note = getPriceNote(p.short_description);
  const { price, mrp } = getPricing(p);
  const image = p.images?.[0]?.src;
  // Offers need a photo and a price to show (not "price on request").
  if (!image || !price || note === "request") return null;
  return {
    id: p.id,
    name: decodeEntities(p.name),
    image,
    price,
    mrp,
    save: mrp ? Math.round(((mrp - price) / mrp) * 100) : 0,
    gst: gstLabel(note),
  };
}

// Products to show: every product tagged "Offer" in WooCommerce, even just one, so the shop chooses
// its offers; until any are tagged, the on-sale products with the biggest discounts. `tagged` says which.
async function getOffers(): Promise<{ offers: Offer[]; tagged: boolean }> {
  try {
    const tagId = await offerTagId();
    if (tagId) {
      const tagged = (await fetchAllWooCommerce(`products?status=publish&tag=${tagId}&orderby=menu_order&order=asc&_fields=${FIELDS}`))
        .map(toOffer)
        .filter((o): o is Offer => o !== null);
      if (tagged.length > 0) return { offers: tagged, tagged: true };
    }

    const discounted = (await fetchAllWooCommerce(`products?status=publish&on_sale=true&_fields=${FIELDS}`, 5))
      .map(toOffer)
      .filter((o): o is Offer => o !== null && o.save > 0)
      .sort((a, b) => b.save - a.save)
      .slice(0, MAX_STAND_IN);
    return { offers: discounted, tagged: false };
  } catch (err) {
    console.error("Failed fetching offers:", err);
    return { offers: [], tagged: false };
  }
}

// Offers strip under the hero: product cards gliding slowly sideways (pauses on hover, and stays
// still for reduced motion). Hidden when WordPress has nothing to offer or can't be reached.
export default async function Offers() {
  const { offers, tagged } = await getOffers();
  if (offers.length === 0) return null;
  // A short list repeats so the strip is always wider than the screen and keeps moving.
  const loop = Array.from({ length: Math.ceil(8 / offers.length) }, () => offers).flat();

  return (
    <section className="bg-muted py-14 lg:py-16 overflow-hidden">
      <div className="container mx-auto mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.05] text-secondary">Offers</h2>
          <p className="mt-2 text-muted-foreground">Special prices on selected machines.</p>
        </div>
        {/* Tagged offers have their own page; the stand-in discounts don't, so they link to all products */}
        <Link
          href={tagged ? "/offers" : "/products"}
          className="group inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-secondary/15 bg-white px-5 py-2.5 text-sm font-semibold text-secondary transition-colors hover:bg-secondary hover:text-white"
        >
          {tagged ? "All offers" : "All products"}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      <Marquee duration={Math.max(40, loop.length * 6)}>
        {loop.map((o, i) => (
          <div key={`${o.id}-${i}`} className="w-[220px] sm:w-[250px] shrink-0 pr-4">
            <Link
              href={`/products/${o.id}`}
              className="group flex h-full flex-col rounded-2xl bg-white p-2.5 transition-shadow duration-300 hover:shadow-[0_20px_40px_-20px_rgba(18,26,43,0.3)]"
            >
              <div className="relative aspect-square overflow-hidden rounded-xl bg-muted/60">
                <img
                  src={o.image}
                  alt={o.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain p-4 mix-blend-multiply transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                {o.save > 0 && (
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-primary px-2.5 py-1 text-xs font-bold text-white tabular-nums">
                    {o.save}% off
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col px-2 pb-1.5 pt-3">
                <h3 className="font-semibold leading-snug tracking-[-0.02em] text-secondary line-clamp-2">{o.name}</h3>
                <div className="mt-auto flex flex-wrap items-baseline gap-x-2 pt-3">
                  <span className="text-lg font-semibold tracking-[-0.02em] text-secondary tabular-nums">{formatINR(o.price)}</span>
                  {o.mrp && <s className="text-sm text-muted-foreground tabular-nums">{formatINR(o.mrp)}</s>}
                </div>
                {o.gst && <p className="mt-0.5 text-xs text-muted-foreground">{o.gst}</p>}
              </div>
            </Link>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
