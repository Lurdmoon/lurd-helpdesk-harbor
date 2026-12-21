import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/desk-rules";
import { Customizer } from "@/components/lurddesk/marketing";
import { ProductStage } from "@/components/lurddesk/product-stage";
export const Route = createFileRoute("/live-preview")({
  head: () =>
    pageHead(
      "Live Product Preview",
      "Explore the connected customer storefront and operator command desk. See your business brand live in LurdDesk.",
      "/live-preview",
    ),
  component: Page,
});
function Page() {
  return (
    <main>
      <div className="container page-intro text-center">
        <span className="eyebrow">
          <span className="live-dot" />
          LIVE PRODUCT PREVIEW
        </span>
        <h1>Two sides. One ordered queue.</h1>
        <p className="mx-auto">
          A customer ticket and the desk behind it. Move through the queue statuses to see the
          customer’s ticket update.
        </p>
        <ProductStage />
      </div>
      <Customizer />
    </main>
  );
}
