import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/desk-rules";
import { Pricing } from "@/components/lurddesk/marketing";
export const Route = createFileRoute("/pricing")({
  head: () =>
    pageHead(
      "Pricing — Free to Start, ₦100 per Ticket",
      "50 free ticket credits. Then ₦100 per online ticket. No subscriptions, no expiring balances, and unlimited walk-in quick tickets.",
      "/pricing",
    ),
  component: Pricing,
});
