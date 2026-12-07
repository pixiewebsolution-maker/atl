import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import BlurText from "@/components/motion/BlurText";
import TextLoop from "@/components/motion/TextLoop";
import CountUp from "@/components/motion/CountUp";
import Magnetic from "@/components/motion/Magnetic";
import HeroBackground from "./HeroBackground";
import { getCategoryTree } from "@/lib/category-tree";
import { categoryImages } from "@/lib/category-images";
import CategoryPhotos from "@/components/products/CategoryPhotos";
import { iconFor } from "@/lib/product-icon";

const customers = ["supermarket.", "bakery.", "jewellery.", "pharmacy.", "factory.", "warehouse."];

const stats: { value: React.ReactNode; label: string }[] = [
  { value: "2000", label: "Serving Kerala since" },
  { value: <CountUp to={500000} suffix="+" />, label: "Customers" },
  { value: <CountUp to={50} suffix="+" />, label: "Brands supplied" },
  { value: <CountUp to={5000} suffix="+" />, label: "Active AMC contracts" },
];

// Centred hero over cross-fading product photos, with the product ranges gliding past on a
// tilted conveyor belt below the search, and the stats underneath.
export default async function Hero() {
  // The main WordPress categories, riding the conveyor under the search.
  const ranges = (await getCategoryTree()).map((c) => ({
    title: c.title,
    slug: c.slug,
    count: c.children?.length ?? 0,
    images: categoryImages(c.slug),
    Icon: iconFor(c.title),
  }));
  // The belt loops by sliding half its length, so each half needs at least 8 cards to stay
  // wider than the screen: with fewer ranges, they repeat.
  const half = ranges.length ? Array.from({ length: Math.ceil(8 / ranges.length) }, () => ranges).flat() : [];

  return (
    <section className="relative isolate overflow-hidden bg-[#080c15] text-white">
      <HeroBackground />

      <div className="container mx-auto pt-[120px] lg:pt-[152px] text-center">
        <div className="mx-auto max-w-[66rem]">
          {/* The company name, first thing above the headline */}
          <p className="animate-blur-in mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#080c15]/50 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-md">
            <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-[#ff4b56]" />
            {/* The town is left out on phones so the pill stays on one line */}
            Accurate Trade Links · <span className="hidden sm:inline">Thiruvananthapuram, </span>since 2000
          </p>
          <h1 className="font-display text-[clamp(2.2rem,4.6vw,4.4rem)] leading-[1.04]">
            <BlurText text="Weighing Scales, Billing, Counting & Packing Machines for every" delay={0.1} />
            {/* The rotating word gets its own line, centred, so the headline never has a gap in it.
                Lighter than the brand red, which is too dark to read over the photos. */}
            <span className="block">
              <TextLoop words={customers} className="justify-items-center text-[#ff4b56]" />
            </span>
          </h1>

          <div className="animate-blur-in" style={{ animationDelay: "0.55s" }}>
            <p className="mx-auto mt-7 max-w-2xl text-lg sm:text-xl leading-relaxed text-white/85">
              At Accurate Trade Links, 50+ brands are sold, installed and serviced by our own engineers, from a
              bakery&apos;s first billing machine to a factory&apos;s platform scales.
            </p>
          </div>

          <div className="animate-blur-in" style={{ animationDelay: "0.7s" }}>
            <form
              action="/products"
              role="search"
              className="mx-auto mt-10 flex max-w-2xl items-center rounded-2xl border border-white/25 bg-[#080c15]/60 p-1.5 text-left backdrop-blur-md transition-colors focus-within:border-white/40"
            >
              <label htmlFor="hero-search" className="sr-only">
                Search products
              </label>
              <Search aria-hidden className="ml-3 h-5 w-5 flex-shrink-0 text-white/70" />
              <input
                id="hero-search"
                name="q"
                type="search"
                placeholder="Search scales, billing machines, sealers…"
                className="min-w-0 flex-1 bg-transparent px-3 py-3.5 text-base text-white outline-none placeholder:text-white/70"
              />
              <Magnetic strength={0.25}>
                <button
                  type="submit"
                  className="rounded-xl bg-primary px-6 py-3.5 font-semibold text-white shadow-[0_8px_30px_-6px_rgba(227,6,19,0.7)] transition-colors hover:bg-[#ff1a27]"
                >
                  Search
                </button>
              </Magnetic>
            </form>
          </div>
        </div>
      </div>

      {/* Conveyor: the ranges glide past on a belt tilted away from the viewer. Pauses on hover. */}
      {half.length > 0 && (
      <div className="animate-blur-in relative mt-14 lg:mt-20" style={{ animationDelay: "0.85s" }}>
        <div className="mask-fade-x [perspective:1400px]">
          <div className="group/belt [transform:rotateX(14deg)] [transform-origin:50%_100%]">
            <ul className="flex w-max animate-marquee pb-6 group-hover/belt:[animation-play-state:paused] [--marquee-duration:60s]">
              {[...half, ...half].map((r, i) => (
                <li key={`${r.slug}-${i}`} aria-hidden={i >= ranges.length || undefined} className="pr-4">
                  <Link
                    href={`/products?cat=${r.slug}`}
                    tabIndex={i >= ranges.length ? -1 : undefined}
                    className="group relative block h-[200px] w-[260px] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] sm:h-[230px] sm:w-[300px]"
                  >
                    {r.images.length > 0 ? (
                      <CategoryPhotos
                        images={r.images}
                        sizes="300px"
                        className="opacity-80 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:opacity-100"
                      />
                    ) : (
                      <r.Icon
                        aria-hidden
                        strokeWidth={1.25}
                        className="absolute left-1/2 top-[38%] h-16 w-16 -translate-x-1/2 -translate-y-1/2 text-white/25"
                      />
                    )}
                    <span className="absolute inset-0 bg-gradient-to-t from-[#080c15] via-[#080c15]/45 to-transparent" />
                    <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-left">
                      <span>
                        <span className="block text-lg font-semibold tracking-[-0.02em]">{r.title}</span>
                        {r.count > 0 && <span className="block text-sm text-white/55">{r.count} ranges</span>}
                      </span>
                      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur transition-all duration-300 group-hover:rotate-45 group-hover:bg-primary">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            {/* The belt: a rail with dashes running in the same direction as the cards */}
            <div aria-hidden className="relative h-3 border-y border-white/10 bg-white/[0.03]">
              <div className="absolute inset-0 animate-belt bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.18)_0_14px,transparent_14px_44px)] [background-size:44px_100%]" />
            </div>
          </div>
        </div>
      </div>
      )}

      <div className="container mx-auto pb-14 lg:pb-16">
        <dl className="mt-12 lg:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-y-8 border-t border-white/10 pt-8 lg:pt-10 text-center">
          {stats.map((s, i) => (
            <div key={s.label} className={`px-2 ${i % 2 ? "border-l border-white/10" : ""} ${i === 2 ? "lg:border-l lg:border-white/10" : ""}`}>
              <dd className="font-display text-[2rem] sm:text-4xl lg:text-5xl">{s.value}</dd>
              <dt className="mt-2 text-sm text-white/55">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
