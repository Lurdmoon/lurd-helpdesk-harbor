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
export const SOCIAL_PREVIEW_URL = "https://lurd-helpdesk-harbor.lovable.app/og-preview.png";
const SITE_URL = "https://lurd-helpdesk-harbor.lovable.app";
export function pageHead(title: string, description: string, path?: string) {
  const pageTitle = title.includes("LurdDesk") ? title : `${title} | LurdDesk`;
  return {
    meta: [
      { title: pageTitle },
      { name: "description", content: description },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      ...(path ? [{ property: "og:url", content: `${SITE_URL}${path}` }] : []),
      { property: "og:site_name", content: "LurdDesk" },
      { property: "og:image", content: SOCIAL_PREVIEW_URL },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:type", content: "image/png" },
      {
        property: "og:image:alt",
        content:
          "LurdDesk — Buried DMs. Crowded counters. Any update? One branded link. One clear queue. Every customer in the loop.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: pageTitle },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: SOCIAL_PREVIEW_URL },
      {
        name: "twitter:image:alt",
        content: "LurdDesk — One branded link. One clear queue. Every customer in the loop.",
      },
    ],
    links: path ? [{ rel: "canonical", href: `${SITE_URL}${path}` }] : [],
  };
}
