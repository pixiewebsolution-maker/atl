import type { Metadata } from "next";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/motion/Reveal";
import BranchGallery from "@/components/branches/BranchGallery";
import { ADDRESS, BRANCHES, MAPS_URL, PHONE_DISPLAY, PHONE_NUMBER, SHOWROOMS } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Branches | Accurate Trade Links",
  description:
    "Visit an Accurate Trade Links showroom in Thiruvananthapuram, Attingal, Neyyattinkara, Parippally or Kollam for weighing scales, billing and packing machines.",
};

const embed = (lat: number, lng: number) => `https://www.google.com/maps?q=${lat},${lng}&z=16&output=embed`;

// Showrooms without their own section here yet (no photos or map pin shared).
const OTHER_SHOWROOMS = SHOWROOMS.filter((s) => s.town === "Nedumangadu");

export default function BranchesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <PageHero
        crumbs={[{ label: "Branches" }]}
        title="Find a showroom"
        accent="near you."
        intro="See the machines working before you buy. Every branch handles sales, installation, service and stamping."
      >
        <nav aria-label="Jump to a branch">
          <ul className="flex flex-wrap gap-2">
            {BRANCHES.map((b) => (
              <li key={b.slug}>
                <a
                  href={`#${b.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white/80 transition-colors hover:border-white hover:bg-white hover:text-secondary"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  {b.town}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <section className="py-16 lg:py-24">
        <div className="container mx-auto space-y-16 lg:space-y-24">
          {BRANCHES.map((b, i) => (
            <Reveal key={b.slug}>
              <article id={b.slug} aria-labelledby={`${b.slug}-name`} className="scroll-mt-28 grid gap-8 lg:grid-cols-12 lg:gap-12">
                <div className={`lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                  <BranchGallery photos={b.photos} town={b.town} />
                </div>

                <div className="flex flex-col lg:col-span-5">
                  <span className="font-display text-sm tabular-nums text-primary">{String(i + 1).padStart(2, "0")}</span>
                  <h2 id={`${b.slug}-name`} className="mt-2 font-display text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.05] text-secondary">
                    {b.town}
                  </h2>
                  {b.place !== b.town && <p className="mt-2 text-lg text-muted-foreground">{b.place}</p>}

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={`tel:${b.tel}`}
                      className="inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-3 font-semibold tabular-nums text-white transition-colors hover:bg-primary"
                    >
                      <Phone className="h-4 w-4" /> +91 {b.phone}
                    </a>
                    <a
                      href={b.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 rounded-full border border-secondary/15 px-5 py-3 font-semibold text-secondary transition-colors hover:border-secondary/40"
                    >
                      Get directions
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>

                  <iframe
                    title={`Map to the ${b.town} showroom`}
                    src={embed(b.lat, b.lng)}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="mt-8 h-64 w-full flex-1 rounded-2xl border border-secondary/10 lg:min-h-[16rem]"
                  />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-muted py-14 lg:py-16">
        <div className="container mx-auto grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-secondary/10 bg-white p-7">
            <h2 className="text-sm text-muted-foreground">Corporate office</h2>
            <address className="mt-2 not-italic text-lg font-semibold leading-snug tracking-[-0.02em] text-secondary">
              Accurate Trade Links
              <span className="mt-1 block text-base font-normal leading-relaxed text-muted-foreground">{ADDRESS}</span>
            </address>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
              <a href={`tel:${PHONE_NUMBER}`} className="tabular-nums text-secondary transition-colors hover:text-primary">
                {PHONE_DISPLAY}
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-secondary transition-colors hover:text-primary"
              >
                Get directions
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {OTHER_SHOWROOMS.map((s) => (
            <a
              key={s.town}
              href={`tel:${s.tel}`}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-secondary/10 bg-white p-7 transition-colors hover:border-secondary/25"
            >
              <span>
                <span className="block text-sm text-muted-foreground">Also in</span>
                <span className="mt-2 block text-lg font-semibold tracking-[-0.02em] text-secondary">{s.town}</span>
                <span className="mt-1 block tabular-nums text-muted-foreground transition-colors group-hover:text-primary">
                  +91 {s.phone}
                </span>
              </span>
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-muted text-secondary transition-colors group-hover:bg-primary group-hover:text-white">
                <Phone className="h-4 w-4" />
              </span>
            </a>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
