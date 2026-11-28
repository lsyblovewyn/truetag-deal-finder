// Verdict vocabulary and price math for TrueTag.
// The verdict on each deal lives in deals.js (set by hand from the evidence);
// this module owns the labels, the discount arithmetic and money formatting.

export const VERDICTS = {
  "true-low": { label: "True low", hint: "Lowest seen or 55%+ off" },
  "strong": { label: "Strong price", hint: "30-54% off list" },
  "routine": { label: "Routine sale", hint: "12-29% off list" },
  "thin": { label: "Thin discount", hint: "Under 12% off" },
};

export function discountPercent(deal) {
  if (!deal.was || deal.was <= deal.price) return 0;
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savingAmount(deal) {
  if (!deal.was || deal.was <= deal.price) return 0;
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export function formatMoney(value) {
  const fixed = value.toFixed(2);
  return "$" + fixed.replace(/\.00$/, "");
}

export function formatChecked(iso) {
  const date = new Date(iso);
  const day = date.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
  const time = date.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "UTC" });
  return `Checked ${day}, ${time} UTC`;
}
