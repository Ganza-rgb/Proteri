import { site } from "./site";

export type Channel = "whatsapp" | "email";

/** At least 9 digits, e.g. 0788 123 456 or +250 788 123 456. */
export const isPhone = (v: string) => v.replace(/\D/g, "").length >= 9;

/** Turn label/value pairs into a message, skipping empty values. */
export const toMessage = (intro: string, lines: [string, string][]) =>
  [intro, ...lines.filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v}`)].join("\n");

/**
 * Hand a message to the visitor's WhatsApp or email app.
 * When a backend exists, replace this with a POST to /api/leads, keeping the signature.
 */
export function sendLead(text: string, channel: Channel, subject = "Proteri") {
  if (channel === "email") {
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  } else {
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  }
}
