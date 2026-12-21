import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/desk-rules";
export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead(
      "Privacy Policy",
      "How LurdDesk handles business accounts, customer ticket details, and WhatsApp handoffs.",
      "/privacy",
    ),
  component: Page,
});
function Page() {
  return (
    <main>
      <div className="container page-intro">
        <span className="eyebrow">YOUR DATA, HANDLED WITH CARE</span>
        <h1>Privacy Policy</h1>
        <p>Last updated 12 December 2026.</p>
      </div>
      <article className="container legal-content">
        <h2>Information we collect</h2>
        <p>
          LurdDesk stores business branding, service modules, location, WhatsApp number, account
          email addresses, and customer ticket information. Passwords are processed by our account
          provider and are not displayed to desk operators.
        </p>
        <h2>How information is used</h2>
        <p>
          Business details create your storefront. Ticket details let your business process requests
          and share customer-facing status updates. Staff notes remain within your business’s
          operator desk.
        </p>
        <h2>Who can see your information</h2>
        <p>
          Business storefront details are public. Customers can view their own ticket using its
          private link. Authorized owner and staff accounts can access their business queue. Do not
          share private ticket links publicly.
        </p>
        <h2>WhatsApp handoffs</h2>
        <p>
          WhatsApp messages open in WhatsApp and are sent only when the operator chooses to send
          them. WhatsApp’s own privacy policy governs messages after they leave LurdDesk.
        </p>
        <h2>Retention and requests</h2>
        <p>
          Account and ticket data are retained to operate your desk and maintain reporting.
          Customers should direct requests about their tickets to the business shown on their
          storefront. Business owners can raise account-related requests through their LurdDesk
          service contact.
        </p>
        <h2>Account security</h2>
        <p>
          Keep login credentials private, use strong passwords, and limit staff access to people who
          work for your business. LurdDesk separates staff queue access from owner-only account
          administration.
        </p>
      </article>
    </main>
  );
}
