import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Marquee from "@/components/motion/Marquee";
import { fetchAllWooCommerce } from "@/lib/woocommerce";
import { offerTagId } from "@/lib/offers";
import { decodeEntities } from "@/lib/html";
import { formatINR, getPriceNote, getPricing, gstLabel } from "@/lib/product-utils";

const FIELDS = "id,name,price,regular_price,price_html,images,short_description";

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

// Products to show: every product tagged "Offer" in WooCommerce, even just one, with no limit.
// None when nothing is tagged.
async function getOffers(): Promise<Offer[]> {
  try {
    const tagId = await offerTagId();
    if (!tagId) return [];
    return (await fetchAllWooCommerce(`products?status=publish&tag=${tagId}&orderby=menu_order&order=asc&_fields=${FIELDS}`))
      .map(toOffer)
      .filter((o): o is Offer => o !== null);
  } catch (err) {
    console.error("Failed fetching offers:", err);
    return [];
  }
}

// With at least this many offers they glide sideways; fewer would show the same card twice on a wide
// screen, so they sit still in a row instead (swipeable on phones). Each product shows once.
const MOVING_FROM = 6;

// Offers under the hero. Hidden when no product is tagged "Offer" or WordPress can't be reached.
export default async function Offers() {
  const offers = await getOffers();
  if (offers.length === 0) return null;

  return (
    <section className="bg-muted py-14 lg:py-16 overflow-hidden">
      <div className="container mx-auto mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.05] text-secondary">Offers</h2>
          <p className="mt-2 text-muted-foreground">Special prices on selected machines.</p>
        </div>
        <Link
          href="/offers"
          className="group inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-secondary/15 bg-white px-5 py-2.5 text-sm font-semibold text-secondary transition-colors hover:bg-secondary hover:text-white"
        >
          All offers
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      {offers.length >= MOVING_FROM ? (
        // Pauses on hover, and stays still for reduced motion.
        <Marquee duration={offers.length * 6}>
          {offers.map((o) => (
            <div key={o.id} className="w-[220px] sm:w-[250px] shrink-0 pr-4">
              <OfferCard offer={o} />
            </div>
          ))}
        </Marquee>
      ) : (
        <div className="container mx-auto">
          <ul className="thin-scrollbar -mx-1 flex snap-x gap-4 overflow-x-auto px-1 pb-2">
            {offers.map((o) => (
              <li key={o.id} className="w-[220px] sm:w-[250px] shrink-0 snap-start">
                <OfferCard offer={o} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

function OfferCard({ offer: o }: { offer: Offer }) {
  return (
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
  );
}
