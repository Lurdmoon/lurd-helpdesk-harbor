import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/desk-rules";
import { Onboarding } from "@/components/lurddesk/onboarding";
export const Route = createFileRoute("/onboarding")({
  head: () =>
    pageHead(
      "Launch Your Business Desk",
      "Create your branded LurdDesk storefront, owner account, and live queue with 50 free ticket credits.",
      "/onboarding",
    ),
  component: Onboarding,
});
