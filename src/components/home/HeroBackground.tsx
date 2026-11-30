import Image from "next/image";
import { categoryImage } from "@/lib/category-images";

// Scales, billing and packing machines, like the headline. The billing screen is bright and sits
// right behind the text, so that photo is dimmed more than the others. The weighing photo is zoomed
// from the left to crop out the crane scale on its right, which isn't in the catalogue.
const SLIDES = [
  { slug: "weighing", look: "origin-left scale-[1.28]" },
  { slug: "billing-solutions", look: "brightness-[0.62]" },
  { slug: "sealing", look: "" },
  { slug: "filling", look: "brightness-[0.85]" },
];

// Must match `hero-slide` in globals.css: a 28s loop (7s per photo) with a fade-in over its first 6%.
const SECONDS_PER_SLIDE = 7;
const FADE_IN = 28 * 0.06;

// Photos behind the home hero, cross-fading with a slow zoom (CSS only, so it needs no JavaScript).
// With reduced motion, only the first photo shows. The overlays keep the text readable, and the
// photos fade into the section's navy before the category cards.
export default function HeroBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[50rem] overflow-hidden lg:h-[56rem]">
      {SLIDES.map(({ slug, look }, i) => {
        const src = categoryImage(slug);
        if (!src) return null;
        return (
          <div
            key={slug}
            className={`absolute inset-0 animate-hero-slide ${i === 0 ? "" : "opacity-0"}`}
            // The first photo starts already faded in, so there's something to see straight away.
            style={{ animationDelay: `${i * SECONDS_PER_SLIDE - FADE_IN}s` }}
          >
            <Image
              src={src}
              alt=""
              fill
              // Phones crop the sides off, so they need a photo wider than the screen.
              sizes="(max-width: 767px) 150vw, 100vw"
              {...(i === 0 ? { preload: true } : { fetchPriority: "low" as const })}
              className={`object-cover ${look}`}
            />
          </div>
        );
      })}

      {/* Overall tint, then extra darkness behind the centred text (the full width on phones) */}
      <div className="absolute inset-0 bg-[#080c15]/45" />
      <div className="absolute inset-0 bg-[#080c15]/65 lg:bg-transparent lg:bg-[radial-gradient(ellipse_58%_62%_at_50%_46%,rgb(8_12_21/0.7)_60%,transparent)]" />
      {/* Darker under the menu, and solid navy by the category cards */}
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#080c15]/85 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#080c15] from-10% to-transparent" />
    </div>
  );
}
