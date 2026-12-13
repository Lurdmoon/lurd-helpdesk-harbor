export const STARTER_CREDITS = 50;
export const TICKET_PRICE_NAIRA = 100;
export const STATUSES = ["Pending", "Working", "Waiting", "Done"] as const;
export const SERVICES = [
  "ICT & Payments",
  "Document Printing",
  "Lodge & Property Inspection",
] as const;
export const ACCENTS = ["flame", "green", "blue", "rose"] as const;
export type Accent = (typeof ACCENTS)[number];
export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 50);
}
export function canManageSettings(role: string) {
  return role === "owner";
}
export function creditCost(walkIn: boolean) {
  return walkIn ? 0 : 1;
}
export function whatsappLink(phone: string, text: string) {
  return `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | LurdDesk` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | LurdDesk` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
