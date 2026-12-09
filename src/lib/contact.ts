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
