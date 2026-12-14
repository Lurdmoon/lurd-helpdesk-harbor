import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/desk-rules";
import { OperatorPage } from "@/components/lurddesk/operator";
import { z } from "zod";
export const Route = createFileRoute("/desk.html")({
  validateSearch: z.object({ reset: z.coerce.boolean().optional() }),
  head: () =>
    pageHead(
      "Operator Desk Login",
      "Sign in to your LurdDesk owner or staff account to manage your business queue and WhatsApp handoffs.",
    ),
  component: Desk,
});
function Desk() {
  const { reset } = Route.useSearch();
  return <OperatorPage resetPassword={reset ?? false} />;
}
