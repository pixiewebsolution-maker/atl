// Single source for contact details used in CTAs across the site.
export const WHATSAPP_NUMBER = "919847141007"; // international format, no "+"
export const PHONE_NUMBER = "+919847141007";
export const PHONE_DISPLAY = "+91 98471 41007";

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

// Corporate office (also the main showroom).
export const ADDRESS = "TC-26-640-27, Future Center, Oottukuzhy Road, Thiruvananthapuram 695001";
export const MAP_EMBED = "https://www.google.com/maps?q=Accurate+Trade+Links+Oottukuzhy+Thiruvananthapuram&output=embed";
export const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Accurate+Trade+Links+Oottukuzhy+Trivandrum";

// Showrooms (from the 2027 calendar; Kollam's number given separately). `tel` is in international format.
export const SHOWROOMS: { town: string; phone: string; tel: string }[] = [
  { town: "Thiruvananthapuram", phone: "97475 41006", tel: "+919747541006" },
  { town: "Attingal", phone: "99474 99600", tel: "+919947499600" },
  { town: "Nedumangadu", phone: "98477 41007", tel: "+919847741007" },
  { town: "Chalai", phone: "97475 41007", tel: "+919747541007" },
  { town: "Neyyattinkara", phone: "98471 80929", tel: "+919847180929" },
  { town: "Paripalli", phone: "94951 44855", tel: "+919495144855" },
  { town: "Kollam", phone: "98474 73201", tel: "+919847473201" },
];

// Branches page. Map links are the ones the client shared; `lat`/`lng` come from those pins.
// Photos are in public/images/branches, the first one leads.
export type Branch = {
  slug: string;
  town: string;
  /** Where in town, or the shop's own name when it differs. */
  place: string;
  phone: string;
  tel: string;
  lat: number;
  lng: number;
  mapsUrl: string;
  photos: string[];
};

export const BRANCHES: Branch[] = [
  {
    slug: "chalai",
    town: "Thiruvananthapuram",
    place: "Chalai",
    phone: "97475 41007",
    tel: "+919747541007",
    lat: 8.482361793518066,
    lng: 76.95115661621094,
    mapsUrl: "https://www.google.com/maps?q=8.482361793518066,76.95115661621094&z=17&hl=en",
    photos: ["/images/branches/chalai-1.webp"],
  },
  {
    slug: "attingal",
    town: "Attingal",
    place: "Attingal",
    phone: "99474 99600",
    tel: "+919947499600",
    lat: 8.6930729,
    lng: 76.8082439,
    mapsUrl: "https://maps.app.goo.gl/14Hfg4vTW8M7YQTA7",
    photos: ["/images/branches/attingal-2.webp", "/images/branches/attingal-1.webp", "/images/branches/attingal-3.webp"],
  },
  {
    slug: "neyyattinkara",
    town: "Neyyattinkara",
    place: "Thrass Kada, Vlangamuri, Neyyattinkara 695121",
    phone: "98471 80929",
    tel: "+919847180929",
    lat: 8.3903841,
    lng: 77.0885796,
    mapsUrl: "https://maps.app.goo.gl/dwYwXfNgXyF2RTALA",
    photos: [
      "/images/branches/neyyattinkara-2.webp",
      "/images/branches/neyyattinkara-1.webp",
      "/images/branches/neyyattinkara-3.webp",
    ],
  },
  {
    slug: "parippally",
    town: "Parippally",
    place: "Madathara Road, Parippally",
    phone: "94951 44855",
    tel: "+919495144855",
    lat: 8.8118419,
    lng: 76.7622798,
    mapsUrl: "https://maps.app.goo.gl/bkbPGCSURnwMgNXN9",
    photos: ["/images/branches/parippally-1.webp", "/images/branches/parippally-2.webp"],
  },
  {
    slug: "kollam",
    town: "Kollam",
    place: "Add Tech Weighing Systems",
    phone: "98474 73201",
    tel: "+919847473201",
    lat: 8.8807699,
    lng: 76.5920987,
    mapsUrl: "https://maps.app.goo.gl/8EwnUWy2sCejU6Nt7",
    photos: ["/images/branches/kollam-2.webp", "/images/branches/kollam-1.webp"],
  },
];
