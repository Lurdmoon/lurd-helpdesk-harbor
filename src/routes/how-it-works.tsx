import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/desk-rules";
import { Workflow, Customizer } from "@/components/lurddesk/marketing";
export const Route = createFileRoute("/how-it-works")({
  head: () =>
    pageHead(
      "How It Works",
      "Share a branded link, work the queue in order, and close the loop on WhatsApp with LurdDesk.",
      "/how-it-works",
    ),
  component: Page,
});
function Page() {
  return (
    <main>
      <div className="container page-intro">
        <span className="eyebrow">
          <span className="live-dot" />
          FROM REQUEST TO READY
        </span>
        <h1>One link. One queue. Less chaos.</h1>
        <p>
          Bring online requests and walk-in customers into one numbered queue. Give your team a
          clear next step, and your customers a clear status.
        </p>
      </div>
      <Workflow />
      <Customizer />
    </main>
  );
}
