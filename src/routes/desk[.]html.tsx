import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/desk-rules";
import { OperatorPage } from "@/components/lurddesk/operator";
export const Route = createFileRoute("/desk.html")({
  head: () =>
    pageHead(
      "Operator Desk Login",
      "Sign in to your LurdDesk owner or staff account to manage your business queue and WhatsApp handoffs.",
    ),
  component: OperatorPage,
});
