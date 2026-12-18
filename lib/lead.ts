import { site } from "./site";

export type Lead = {
  name: string;
  phone: string;
  type: string;
  location: string;
  message: string;
};

export type Channel = "whatsapp" | "email";

export function validateLead(l: Lead): Partial<Record<keyof Lead, string>> {
  const errors: Partial<Record<keyof Lead, string>> = {};
  if (!l.name.trim()) errors.name = "Please add your name.";
  const digits = l.phone.replace(/\D/g, "");
  if (digits.length < 9) errors.phone = "Please add a phone number we can call.";
  return errors;
}

export function leadText(l: Lead): string {
  return [
    "Hello Proteri, I'd like a site visit.",
    `Name: ${l.name}`,
    `Phone: ${l.phone}`,
    `I am a: ${l.type}`,
    l.location && `Location: ${l.location}`,
    l.message && `Message: ${l.message}`,
  ]
    .filter(Boolean)
    .join("\n");
}

/**
 * Hands the lead to the visitor's WhatsApp or email app.
 * When a backend exists, replace this with a POST to /api/leads and keep the same signature.
 */
export function sendLead(l: Lead, channel: Channel) {
  const text = leadText(l);
  if (channel === "email") {
    const subject = encodeURIComponent("Proteri site visit request");
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(text)}`;
  } else {
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  }
}
