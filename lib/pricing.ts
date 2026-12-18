/**
 * Monthly prices in Rwandan francs (RWF).
 * Leave a price as null to show "On quote" on the pricing page.
 * Set a number (e.g. 15000) to show "From 15,000 RWF / month".
 */
export const prices: Record<string, number | null> = {
  farmer: null,
  cooperative: null,
};

export const currency = "RWF";

export function formatPrice(n: number, locale: string) {
  return new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-US").format(n);
}
