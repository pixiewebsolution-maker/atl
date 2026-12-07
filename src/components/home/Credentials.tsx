import SectionHeader from "./SectionHeader";
import Reveal from "@/components/motion/Reveal";

// Certification, government purchasing and finance partners, each with its own logo.
const credentials = [
  {
    logo: "/images/credentials/iso-9001.png",
    alt: "ISO 9001",
    title: "ISO 9001 certified",
    text: "Our quality management is certified to ISO 9001, from sales to installation and service.",
  },
  {
    logo: "/images/credentials/gem.png",
    alt: "GeM, Government e Marketplace",
    title: "On Government e Marketplace",
    text: "Government offices and institutions can buy our equipment through GeM.",
  },
  {
    logo: "/images/credentials/bajaj-finserv.png",
    alt: "Bajaj Finserv",
    title: "Easy EMI with Bajaj Finserv",
    text: "Spread the cost of your machine over easy monthly instalments.",
  },
];

export default function Credentials() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto">
        <SectionHeader
          title={<>Trusted from Kerala to India.</>}
          intro="Accurate Trade Links has supplied, installed and serviced machines for shops, factories and government offices since 2000."
        />

        <ul className="grid gap-4 sm:gap-5 md:grid-cols-3">
          {credentials.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 0.08}>
              <div className="flex h-full flex-col rounded-2xl border border-border bg-muted/60 p-2.5">
                <div className="flex h-36 items-center justify-center rounded-xl bg-white px-8">
                  <img src={c.logo} alt={c.alt} loading="lazy" decoding="async" className="max-h-24 max-w-full object-contain" />
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-secondary">{c.title}</h3>
                  <p className="mt-2 text-muted-foreground leading-relaxed">{c.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
