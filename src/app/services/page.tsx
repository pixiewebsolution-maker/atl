import type { Metadata } from "next";
import { Headphones, MessageCircle, Phone } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero, { HeroActions } from "@/components/layout/PageHero";
import Reveal from "@/components/motion/Reveal";
import BranchGallery from "@/components/branches/BranchGallery";
import { CALIBRATION_DESK, CUSTOMER_CARE, SERVICE_DESK, whatsappTo } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Services | Accurate Trade Links",
  description:
    "Installation, onsite support, calibration and government stamping, annual maintenance contracts, repairs and training for weighing, billing and packaging equipment across Kerala.",
};

type Desk = { phone: string; tel: string };

const services: {
  title: string;
  cta: string;
  desc: string;
  photos: string[];
  aspect: string;
  alt: string;
  features: string[];
  desk: Desk;
}[] = [
  {
    title: "Installation & onsite support",
    cta: "Book a visit",
    desc: "Our engineers set up your scales, billing and packing machines at your shop or factory, test them, show your staff how to use them, and come back whenever you need help.",
    photos: ["/images/services/installation.webp"],
    aspect: "aspect-[3/2]",
    alt: "An Accurate Trade Links engineer installing a weighing scale in a supermarket",
    features: ["Installation and setup", "Testing before handover", "User orientation", "Field engineers across Kerala"],
    desk: SERVICE_DESK,
  },
  {
    title: "Calibration & stamping",
    cta: "Book a calibration",
    desc: "Calibration and government stamping of weighing scales, at your premises or in our legal metrology lab. As the first Government Authorised Testing Centre in Kerala, we stamp scales directly.",
    photos: ["/images/services/calibration-stamping.webp", "/images/services/calibration-lab.webp"],
    aspect: "aspect-video",
    alt: "An Accurate Trade Links engineer calibrating a weighing scale with standard weights",
    features: ["Government stamping (GATC)", "Calibration certificates", "Certified standard weights", "On-site and lab calibration"],
    desk: CALIBRATION_DESK,
  },
  {
    title: "Annual maintenance (AMC)",
    cta: "Ask about an AMC",
    desc: "One yearly contract that keeps your platform, retail, bench, packing and floor scales serviced and calibrated, so they don't stop when you need them.",
    photos: ["/images/services/amc.webp"],
    aspect: "aspect-[3/2]",
    alt: "An Accurate Trade Links engineer servicing the indicator of a platform scale",
    features: ["Scheduled maintenance visits", "Regular calibration", "Priority support", "Less downtime"],
    desk: SERVICE_DESK,
  },
  {
    title: "Repairs",
    cta: "Book a repair",
    desc: "Repairs for weighing scales, billing machines and currency counting machines of all brands, at our service centre or on site.",
    photos: ["/images/services/repairs.webp"],
    aspect: "aspect-[3/2]",
    alt: "An Accurate Trade Links technician repairing a billing machine and a currency counter",
    features: ["Weighing scale repair", "Billing machine repair", "Currency counter repair", "All brands serviced"],
    desk: SERVICE_DESK,
  },
  {
    title: "Training & consultation",
    cta: "Arrange training",
    desc: "Hands-on training for your team and advice on calibration, legal metrology and keeping your equipment in good shape.",
    photos: ["/images/services/training.webp"],
    aspect: "aspect-video",
    alt: "An Accurate Trade Links engineer giving a training session on weighing scale calibration",
    features: ["Hands-on technical training", "Legal metrology and standards", "Maintenance and troubleshooting", "Practical field demonstration"],
    desk: SERVICE_DESK,
  },
];

const desks: { label: string; note: string; desk: Desk; whatsapp: boolean }[] = [
  { label: "Service desk", note: "Installation, AMC, repairs, onsite support, training", desk: SERVICE_DESK, whatsapp: true },
  { label: "Book a calibration", note: "Calibration and stamping", desk: CALIBRATION_DESK, whatsapp: true },
  { label: "Customer care", note: "Questions about an order or a visit", desk: CUSTOMER_CARE, whatsapp: false },
];

const promises = [
  { value: "4 hr", label: "Onsite response" },
  { value: "48 hr", label: "Typical repair turnaround" },
  { value: "90 days", label: "Warranty on repairs" },
  { value: "5,000+", label: "Active AMC contracts" },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <PageHero
        crumbs={[{ label: "Services" }]}
        title="Installed, calibrated and"
        accent="kept running."
        intro="From installation and calibration to annual maintenance and repairs, by our own engineers across Kerala."
      >
        <HeroActions
          whatsapp={whatsappTo(SERVICE_DESK.tel, "Hello ATL, I would like to book a service visit for:")}
          phoneHref={`tel:${SERVICE_DESK.tel}`}
          phoneLabel={`+91 ${SERVICE_DESK.phone}`}
        />
      </PageHero>

      {/* Who to call */}
      <section aria-label="Service numbers" className="border-b border-border bg-muted py-8">
        <ul className="container mx-auto grid gap-4 md:grid-cols-3">
          {desks.map((d) => (
            <li key={d.label} className="flex items-start gap-4 rounded-2xl border border-secondary/10 bg-white p-5">
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                {d.whatsapp ? <Phone className="h-4 w-4" /> : <Headphones className="h-4 w-4" />}
              </span>
              <span className="min-w-0">
                <span className="block font-semibold text-secondary">{d.label}</span>
                <span className="block text-sm text-muted-foreground">{d.note}</span>
                <span className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[15px] font-semibold">
                  <a href={`tel:${d.desk.tel}`} className="tabular-nums text-secondary transition-colors hover:text-primary">
                    +91 {d.desk.phone}
                  </a>
                  {d.whatsapp && (
                    <a
                      href={whatsappTo(d.desk.tel)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#1a8f47] transition-colors hover:text-[#1faa53]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                    </a>
                  )}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Service list */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto">
          <ol className="border-b border-secondary/15">
            {services.map((s, i) => (
              <Reveal
                as="li"
                key={s.title}
                className="grid grid-cols-1 items-center gap-8 border-t border-secondary/15 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16"
              >
                <div className={`lg:col-span-5 ${i % 2 ? "lg:order-2" : ""}`}>
                  <span className="text-sm font-semibold tabular-nums text-primary">0{i + 1}</span>
                  <h2 className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.05] text-secondary">{s.title}</h2>
                  <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">{s.desc}</p>
                  <ul className="mt-6 grid gap-2.5 text-[15px] text-secondary sm:grid-cols-2">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <span aria-hidden className="mt-[0.6em] h-px w-4 flex-shrink-0 bg-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <p className="mt-8 text-sm text-muted-foreground">
                    {s.cta}: call or WhatsApp <span className="font-semibold tabular-nums text-secondary">+91 {s.desk.phone}</span>
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <a
                      href={whatsappTo(s.desk.tel, `Hello ATL, I would like to enquire about ${s.title.toLowerCase()}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#1faa53] px-5 py-3 font-semibold text-white transition-colors hover:bg-[#22bd5c]"
                    >
                      <MessageCircle className="h-4 w-4" /> WhatsApp
                    </a>
                    <a
                      href={`tel:${s.desk.tel}`}
                      className="inline-flex items-center gap-2 rounded-full border border-secondary/15 px-5 py-3 font-semibold text-secondary transition-colors hover:border-secondary hover:bg-secondary hover:text-white"
                    >
                      <Phone className="h-4 w-4" /> Call
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <BranchGallery photos={s.photos} town="" alt={s.alt} aspect={s.aspect} />
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Service promises */}
      <section className="bg-muted py-16 lg:py-20">
        <div className="container mx-auto">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-y-10">
            {promises.map((p, i) => (
              <Reveal key={p.label} delay={i * 0.06} className={`${i % 2 ? "pl-4 sm:pl-6 border-l border-secondary/15" : "pr-4"} ${i === 2 ? "lg:pl-6 lg:border-l lg:border-secondary/15" : ""}`}>
                <dd className="font-display text-[2rem] sm:text-4xl lg:text-5xl text-secondary">{p.value}</dd>
                <dt className="mt-2 text-sm text-muted-foreground">{p.label}</dt>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <Footer />
    </main>
  );
}
