// Single source for contact details used in CTAs across the site.
export const WHATSAPP_NUMBER = "919847141007"; // international format, no "+"
export const PHONE_NUMBER = "+919847141007";
export const PHONE_DISPLAY = "+91 98471 41007";

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
