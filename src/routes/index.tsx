import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { pageHead } from "@/lib/desk-rules";
import { storefrontQuery } from "@/lib/storefront-queries";
import { Hero, Workflow, Customizer, Pricing } from "@/components/lurddesk/marketing";
import { Onboarding } from "@/components/lurddesk/onboarding";
import { Storefront } from "@/components/lurddesk/storefront";
export const Route = createFileRoute("/")({
  loaderDeps: ({ search }) => ({ vendor: search.vendor }),
  loader: async ({ context, deps }) => {
    if (deps.vendor) await context.queryClient.ensureQueryData(storefrontQuery(deps.vendor));
  },
  validateSearch: z.object({
    vendor: z.string().max(50).optional(),
    ticket: z.string().uuid().optional(),
  }),
  head: () =>
    pageHead(
      "LurdDesk — Put your queue in order",
      "Turn chaotic DMs and walk-ins into an ordered queue. Branded intake, live ticket tracking, and WhatsApp handoffs. Start with 50 free credits.",
      "/",
    ),
  component: Home,
});
function Home() {
  const { vendor, ticket } = Route.useSearch();
  if (vendor) return <Storefront slug={vendor} {...(ticket ? { ticketId: ticket } : {})} />;
  return (
    <main>
      <Hero />
      <Workflow />
      <Customizer />
      <Pricing />
      <Onboarding />
    </main>
  );
}
