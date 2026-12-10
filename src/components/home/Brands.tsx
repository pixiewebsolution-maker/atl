import Marquee from "@/components/motion/Marquee";
import { BRANDS } from "@/lib/brands";

// Brand logos gliding across the full width of the page (pauses on hover, still for reduced motion).
export default function Brands() {
  return (
    <section aria-label="Brands we supply" className="bg-white border-b border-border py-10">
      <Marquee duration={45}>
        {/* Each logo sits in the same box, so wide and tall logos look about the same size */}
        {BRANDS.map((b) => (
          <span key={b.name} className="flex h-14 w-[150px] shrink-0 items-center justify-center px-3">
            <img src={b.logo} alt={b.name} loading="lazy" decoding="async" className="max-h-11 max-w-full object-contain" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
