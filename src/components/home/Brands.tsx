import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Marquee from "@/components/motion/Marquee";
import { BRANDS } from "@/lib/brands";

export default function Brands() {
  return (
    <section className="bg-white border-b border-border">
      <div className="container mx-auto flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10 py-10">
        <Link
          href="/brands"
          className="group flex-shrink-0 lg:w-56 text-sm leading-snug text-muted-foreground hover:text-secondary transition-colors"
        >
          Authorised dealer for{" "}
          <span className="whitespace-nowrap font-semibold text-secondary">
            50+ brands
            <ArrowUpRight className="inline w-4 h-4 ml-0.5 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </Link>
        <Marquee duration={45} className="flex-1 min-w-0">
          {/* Each logo sits in the same box, so wide and tall logos look about the same size */}
          {BRANDS.map((b) => (
            <span key={b.name} className="flex h-14 w-[150px] shrink-0 items-center justify-center px-3">
              <img src={b.logo} alt={b.name} loading="lazy" decoding="async" className="max-h-11 max-w-full object-contain" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
