import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/desk-rules";
export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead(
      "Terms of Use",
      "Terms for LurdDesk business accounts, ticket credits, staff access, and customer queue services.",
      "/terms",
    ),
  component: Page,
});
function Page() {
  return (
    <main>
      <div className="container page-intro">
        <span className="eyebrow">A CLEAR AGREEMENT</span>
        <h1>Terms of Use</h1>
        <p>Last updated 12 December 2026.</p>
      </div>
      <article className="container legal-content">
        <h2>Your business account</h2>
        <p>
          You are responsible for accurate storefront details, protecting your login credentials,
          and the actions of your authorized staff. Do not impersonate another business or use the
          platform for unlawful activity.
        </p>
        <h2>Ticket credits</h2>
        <p>
          New desks receive 50 free online ticket credits. Additional credits are priced at ₦100 per
          ticket, with no monthly subscription and no expiration. Walk-in quick tickets do not
          consume online ticket credits. Purchased credits are available only after a top-up has
          been completed and confirmed.
        </p>
        <h2>Services and customer requests</h2>
        <p>
          Your business remains responsible for the services it offers, prices it quotes, documents
          it processes, and communications it sends. LurdDesk organizes requests and does not supply
          the underlying printing, payment, ICT, or property services.
        </p>
        <h2>Staff access</h2>
        <p>
          Staff accounts can work their business queue and update customer-facing and internal
          notes. Business settings and account administration are reserved for the owner.
        </p>
        <h2>Availability and updates</h2>
        <p>
          Queue estimates are not a guarantee of service time. Network interruptions can delay
          updates. We may improve or change the service, and material changes to these terms will be
          reflected on this page.
        </p>
        <h2>Acceptable use</h2>
        <p>
          Do not submit harmful content, spam queues, attempt to access another business’s records,
          or collect information without an appropriate reason and permission.
        </p>
      </article>
    </main>
  );
}
