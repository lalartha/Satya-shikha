export const CONTACT_EMAIL = "info@satyashikha.org";
export const CONTACT_PHONE_DISPLAY = "+91 8658675196";
export const CONTACT_PHONE_E164 = "+918658675196";
export const WHATSAPP_NUMBER = "918658675196";

export const WHATSAPP_MESSAGES = {
  general:
    "Hello! I'm interested in learning more about Satya Shikha and how I can get involved.",
  admissions:
    "Hello! I would like to enquire about school admissions at Satya Shikha.",
  computerDonation:
    "Hello, I would like to know more about donating computer equipment to Satya Shikha. Could you please share the details?",
  volunteering:
    "Hello Satya Shikha! I am interested in volunteering with your organisation. I would like to know more about the available opportunities and how I can contribute.",
} as const;

export function buildMailtoHref(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString().replace(/\+/g, "%20");
  return query ? `mailto:${CONTACT_EMAIL}?${query}` : `mailto:${CONTACT_EMAIL}`;
}

export function buildWhatsAppHref(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
