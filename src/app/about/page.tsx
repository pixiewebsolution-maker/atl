import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight, Award, Banknote, BadgeCheck, Boxes, Layers, MapPin, Package, Phone, Receipt, Scale, ShieldCheck, Stamp, Tags, Users, Wrench,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/motion/Reveal";
import CountUp from "@/components/motion/CountUp";
import { ADDRESS, BRANCHES, MAP_EMBED, MAPS_URL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "About us | Accurate Trade Links",
  description:
    "Since 2000, Accurate Trade Links, an ISO 9001 company, has supplied weighing, billing, currency counting and packaging solutions to businesses, institutions, hospitals and government offices across Kerala.",
};

const segments = [
  {
    icon: Scale,
    title: "Weighing solutions",
    text: "Accurate, reliable weighing scales for commercial, institutional, healthcare and public-sector use.",
    href: "/products?cat=weighing",
  },
  {
    icon: Receipt,
    title: "Billing solutions",
    text: "Practical billing systems with software that speed up checkout, invoicing and daily transactions.",
    href: "/products?cat=billing-solutions",
  },
  {
    icon: Banknote,
    title: "Currency counting machines",
    text: "Efficient currency counters for smooth, accurate cash handling.",
    href: "/products?cat=counting",
  },
  {
    icon: Package,
    title: "Packaging solutions",
    text: "Dependable packaging machines that protect goods and make handling faster.",
    href: "/products?cat=sealing",
  },
];

const strengths = [
  { icon: Award, title: "26+ years of experience", text: "Domain knowledge and technical skill built over more than two decades." },
  { icon: ShieldCheck, title: "ISO 9001 quality", text: "Structured quality practices that keep our work consistent and accountable." },
  { icon: Layers, title: "900+ models", text: "Machines for every counter, from a single retail scale to a complete packing line." },
  { icon: Boxes, title: "Large spare parts stock", text: "Spares ready on the shelf, so repairs and maintenance don't leave you waiting." },
  { icon: Wrench, title: "Modern service centre", text: "A well-equipped workshop for repairs, calibration and servicing." },
  { icon: Users, title: "Dedicated service team", text: "An experienced after-sales team that looks after your machines once they are installed." },
  { icon: Stamp, title: "On-site stamping assistance", text: "Help with statutory stamping and compliance, done at your premises." },
  { icon: Tags, title: "Our own brands", text: "ATL Casio, Yes Weigh and Scangle, made for Kerala's counters and serviced by us." },
];

const principles = [
  {
    title: "Vision",
    text: "To be a trusted leader delivering ISO 9001-grade weighing, billing, currency counting and packaging solutions that improve accuracy, compliance and operational efficiency for business firms, institutions, hospitals and the government sector.",
  },
  {
    title: "Mission",
    text: "To equip business firms, institutions, hospitals and government establishments with dependable weighing scales, billing systems, currency counters and packaging solutions, supported by an extensive spare parts inventory, prompt stamping assistance and responsive technical service that keep operations running without downtime.",
  },
  {
    title: "Quality policy",
    text: "Grounded in ISO 9001 quality management principles and more than 25 years of operational integrity, we are dedicated to supplying reliable equipment and services. Precision. Integrity. Innovation. Customer first. We stand behind every product and service we deliver.",
  },
];

const milestones = [
  { year: "2000", text: "ATL founded in Thiruvananthapuram to provide precision weighing solutions, with the Astra and CAS brands." },
  { year: "2002", text: "Added currency counting machines." },
  { year: "2003", text: "Became a dealer for Essae Teraoka." },
  { year: "2005", text: "Added billing solutions." },
  { year: "2007", text: "Expanded to four branches." },
  { year: "2011", text: "Launched our own brand, ATL Casio, with legal metrology approval for 12 weighing scale models." },
  { year: "2012", text: "Launched the POS division and touch screen billing solutions." },
  { year: "2015", text: "Added packing solutions." },
  { year: "2016", text: "Launched cloud-based weighing scales." },
  { year: "2020", text: "Added two more brands of our own, Yes Weigh and Scangle." },
  { year: "2021", text: "Reached 1,00,000 customers and launched a digital-first service and support platform." },
  { year: "2022", text: "Opened our biggest showroom yet, in Thiruvananthapuram." },
  { year: "2025", text: "Reached 5,00,000 customers." },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <PageHero
        crumbs={[{ label: "About us" }]}
        title="Weighing Kerala's trade"
        accent="since 2000."
        intro="An ISO 9001 company providing complete weighing and billing solutions for retail, industries, laboratories and weighbridges."
        image="/images/about/office.webp"
      >
        <dl className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-y-8 border-t border-white/10 pt-8">
          <div className="pr-4">
            <dd className="font-display text-[2rem] sm:text-4xl lg:text-5xl">2000</dd>
            <dt className="mt-2 text-sm text-white/55">Founded in Thiruvananthapuram</dt>
          </div>
          <div className="pl-4 sm:pl-6 border-l border-white/10">
            <dd className="font-display text-[2rem] sm:text-4xl lg:text-5xl"><CountUp to={500000} suffix="+" /></dd>
            <dt className="mt-2 text-sm text-white/55">Satisfied customers</dt>
          </div>
          <div className="lg:pl-6 lg:border-l lg:border-white/10">
            <dd className="font-display text-[2rem] sm:text-4xl lg:text-5xl"><CountUp to={900} suffix="+" /></dd>
            <dt className="mt-2 text-sm text-white/55">Models of machines</dt>
          </div>
          <div className="pl-4 sm:pl-6 border-l border-white/10">
            <dd className="font-display text-[2rem] sm:text-4xl lg:text-5xl">{BRANCHES.length}</dd>
            <dt className="mt-2 text-sm text-white/55">Showrooms in Kerala</dt>
          </div>
        </dl>
      </PageHero>

      {/* Story, beside the corporate office */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[1.04] text-secondary">
                Built on precision, kept by trust.
              </h2>
            </Reveal>
            <Reveal className="mt-8 space-y-6 text-lg leading-relaxed text-muted-foreground" delay={0.08}>
              <p>
                <span className="font-semibold text-secondary">Accurate Trade Links started in 2000 as the brainchild of Mr. Harish.</span>{" "}
                Today it is an ISO 9001 company providing complete weighing and billing solutions for retail, industries,
                laboratories and weighbridges.
              </p>
              <p>
                We started out as a dealer for Astra and CAS, and gradually added the major brands in the trade, growing our
                customer base along the way. Our own brand, <span className="font-semibold text-secondary">ATL Casio</span>, was
                launched with one commitment: customer satisfaction. It holds legal metrology manufacturing approval for more than 12
                models.
              </p>
              <p>
                With 26+ years of experience and over 5,00,000 satisfied customers, we supply and support business firms,
                institutions, hospitals and the government sector, working to ISO 9001 quality standards with a focus on accuracy,
                durability and service on time.
              </p>
            </Reveal>

            {/* The GATC approval sets ATL apart, so it gets its own panel */}
            <Reveal delay={0.12} className="mt-10">
              <div className="flex gap-5 rounded-2xl border border-primary/20 bg-primary/[0.04] p-6 sm:p-7">
                <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary text-white">
                  <BadgeCheck className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-secondary">The first GATC in Kerala (Interweighing Pvt Ltd)</h3>
                  <p className="mt-1.5 text-muted-foreground leading-relaxed">
                    We are the first Government Authorised Testing Centre (Government of India) in Kerala, with the authority to
                    stamp weighing scales directly.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-5" delay={0.1}>
            <figure>
              <div className="overflow-hidden rounded-2xl bg-secondary">
                <img
                  src="/images/about/office.webp"
                  alt="The Accurate Trade Links corporate office at Future Center, Oottukuzhy Road, Thiruvananthapuram"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-sm text-muted-foreground">Our corporate office and showroom at Future Center, Oottukuzhy Road.</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Core product segments */}
      <section className="bg-muted py-20 lg:py-28">
        <div className="container mx-auto">
          <Reveal>
            <h2 className="max-w-2xl font-display text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[1.04] text-secondary">What we supply</h2>
          </Reveal>
          <ul className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {segments.map(({ icon: Icon, title, text, href }, i) => (
              <Reveal as="li" key={title} delay={i * 0.06}>
                <Link
                  href={href}
                  className="group flex h-full flex-col rounded-2xl border border-secondary/10 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-secondary/25 hover:shadow-[0_16px_32px_-18px_rgba(18,26,43,0.3)]"
                >
                  <Icon className="h-7 w-7 text-primary" strokeWidth={1.75} />
                  <h3 className="mt-6 text-lg font-semibold tracking-[-0.02em] text-secondary">{title}</h3>
                  <p className="mt-2 flex-1 text-muted-foreground leading-relaxed">{text}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-secondary transition-colors group-hover:text-primary">
                    See products
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Service and operational strengths */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto">
          <Reveal>
            <h2 className="max-w-2xl font-display text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[1.04] text-secondary">
              Why businesses stay with us
            </h2>
          </Reveal>
          <ul className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {strengths.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={(i % 4) * 0.06} className="border-t border-secondary/15 pt-6">
                <Icon className="h-6 w-6 text-primary" strokeWidth={1.75} />
                <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-secondary">{title}</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">{text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Showroom video and the team */}
      <section className="bg-muted py-20 lg:py-28">
        <div className="container mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal className="lg:col-span-5 lg:order-2">
            <div className="mx-auto w-full max-w-[22rem] overflow-hidden rounded-2xl bg-secondary shadow-[0_24px_60px_-28px_rgba(18,26,43,0.5)]">
              <video
                src="/videos/showroom.mp4"
                poster="/images/about/showroom-poster.jpg"
                controls
                playsInline
                preload="none"
                className="aspect-[9/16] w-full object-cover"
              >
                A walk through the Accurate Trade Links showroom.
              </video>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7 lg:order-1" delay={0.06}>
            <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[1.04] text-secondary">Walk through our showroom</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Weighing scales, billing machines, currency counters and packing machines on display, ready to try before you buy, at
              our showroom on Oottukuzhy Road, Thiruvananthapuram.
            </p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex items-center gap-2 rounded-full border border-secondary/15 bg-white px-5 py-2.5 text-sm font-semibold text-secondary transition-colors hover:bg-secondary hover:text-white"
            >
              <MapPin className="h-4 w-4" /> Get directions
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="container mx-auto mt-20 lg:mt-28">
          <Reveal>
            <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[1.04] text-secondary">Team ATL</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
              The people who sell, install, stamp and service your machines.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="mt-10">
            <img
              src="/images/about/team.webp"
              alt="The Accurate Trade Links team together for Onam"
              loading="lazy"
              decoding="async"
              className="aspect-[3/2] w-full rounded-2xl object-cover"
            />
          </Reveal>
        </div>
      </section>

      {/* Vision, mission, quality policy */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto">
          <ol className="grid md:grid-cols-3 gap-10 md:gap-8">
            {principles.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.08} className="border-t border-secondary/15 pt-6">
                <span className="text-sm font-semibold tabular-nums text-primary">0{i + 1}</span>
                <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-secondary">{p.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Journey */}
      <section className="relative isolate overflow-hidden bg-[#080c15] py-20 lg:py-32 text-white">
        <div aria-hidden className="absolute inset-0 -z-10 bg-dot-grid [mask-image:radial-gradient(ellipse_50%_70%_at_85%_40%,#000,transparent)]" />
        <div aria-hidden className="absolute -right-32 top-1/3 -z-10 h-[420px] w-[420px] rounded-full bg-primary/20 blur-[140px]" />
        <div className="container mx-auto grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-36">
              <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[1.04]">Our journey since 2000.</h2>
            </Reveal>
          </div>
          <ol className="lg:col-span-8 border-b border-white/10">
            {milestones.map((m, i) => (
              <Reveal
                as="li"
                key={m.year}
                delay={(i % 4) * 0.04}
                className="group grid grid-cols-[5.5rem_1fr] sm:grid-cols-[10rem_1fr] items-baseline gap-4 border-t border-white/10 py-7 sm:py-9"
              >
                <span className="font-display text-4xl sm:text-6xl tabular-nums text-white/25 transition-colors duration-300 group-hover:text-primary">
                  {m.year}
                </span>
                <p className="text-white/70 text-base sm:text-lg leading-relaxed">{m.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Showrooms and the corporate office */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto">
          <Reveal>
            <h2 className="max-w-2xl font-display text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[1.04] text-secondary">Our showrooms</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Visit or call the showroom nearest you. On-site service and stamping assistance for retail, industries, laboratories
              and institutions.
            </p>
          </Reveal>

          <ul className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {BRANCHES.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={(i % 3) * 0.06}>
                <div className="flex h-full items-center justify-between gap-4 rounded-2xl border border-secondary/10 bg-white p-6 transition-colors hover:border-secondary/25">
                  <span>
                    <Link
                      href={`/branches#${s.slug}`}
                      className="block text-lg font-semibold tracking-[-0.02em] text-secondary transition-colors hover:text-primary"
                    >
                      {s.town}
                    </Link>
                    <a
                      href={`tel:${s.tel}`}
                      className="mt-1 block tabular-nums text-muted-foreground transition-colors hover:text-primary"
                    >
                      +91 {s.phone}
                    </a>
                  </span>
                  <span className="flex flex-shrink-0 gap-2">
                    <a
                      href={s.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Directions to the ${s.town} showroom`}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-muted text-secondary transition-colors hover:bg-primary hover:text-white"
                    >
                      <MapPin className="h-4 w-4" />
                    </a>
                    <a
                      href={`tel:${s.tel}`}
                      aria-label={`Call the ${s.town} showroom`}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-muted text-secondary transition-colors hover:bg-primary hover:text-white"
                    >
                      <Phone className="h-4 w-4" />
                    </a>
                  </span>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-10" delay={0.06}>
            <div className="grid overflow-hidden rounded-2xl border border-secondary/10 bg-white lg:grid-cols-12">
              <div className="p-7 sm:p-9 lg:col-span-5">
                <h3 className="text-sm text-muted-foreground">Corporate office</h3>
                <address className="mt-2 not-italic text-xl font-semibold leading-snug tracking-[-0.02em] text-secondary">
                  Accurate Trade Links
                  <br />
                  <span className="text-base font-normal leading-relaxed text-muted-foreground">{ADDRESS}</span>
                </address>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-6 inline-flex items-center gap-1 font-semibold text-secondary transition-colors hover:text-primary"
                >
                  Get directions
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
              <iframe
                title="Map to the Accurate Trade Links corporate office"
                src={MAP_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full border-0 lg:col-span-7 lg:h-full lg:min-h-[20rem]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
