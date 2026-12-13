import { Suspense, useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, CheckCircle2, Layers3, Loader2, MessageCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { storefrontQuery } from "@/lib/storefront-queries";
import { whatsappLink } from "@/lib/desk-rules";
export function Storefront({ slug, ticketId }: { slug: string; ticketId?: string }) {
  return (
    <main className="storefront-page">
      <Suspense fallback={<p className="text-center">Loading your desk…</p>}>
        <StorefrontContent slug={slug} {...(ticketId ? { ticketId } : {})} />
      </Suspense>
    </main>
  );
}
function StorefrontContent({ slug, ticketId }: { slug: string; ticketId?: string }) {
  const { data: business } = useSuspenseQuery(storefrontQuery(slug));
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [details, setDetails] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const ticket = useQuery({
    queryKey: ["public-ticket", ticketId],
    enabled: !!ticketId,
    queryFn: async () => {
      if (!ticketId) return null;
      const { data, error } = await supabase.rpc("get_ticket", { p_id: ticketId });
      if (error) throw new Error("Could not update your ticket.");
      return data?.[0] ?? null;
    },
    refetchInterval: 5000,
  });
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { data, error } = await supabase.rpc("submit_ticket", {
        p_slug: slug,
        p_name: name,
        p_phone: phone,
        p_service: service || business?.services[0] || "",
        p_details: details,
      });
      if (error) throw error;
      if (!data) throw new Error("Could not create your ticket.");
      await navigate({ to: "/", search: { vendor: slug, ticket: data } });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create your ticket.");
    } finally {
      setBusy(false);
    }
  }
  if (!business)
    return (
      <div className="storefront-panel storefront-body">
        <h1>Desk not found.</h1>
        <p>Check the storefront link with your business.</p>
        <Button asChild className="mt-6">
          <Link to="/">Go to LurdDesk</Link>
        </Button>
      </div>
    );
  return (
    <div className={`storefront-panel brand-${business.accent}`}>
      <div className="booking-brand">
        <div className="brand-square">
          <Layers3 size={19} />
        </div>
        <div>
          <strong className="text-base">{business.name}</strong>
          <small>{business.location}</small>
        </div>
      </div>
      {ticketId ? (
        <div className="storefront-ticket">
          {ticket.isLoading ? (
            <Loader2 className="mx-auto animate-spin" />
          ) : ticket.data ? (
            <>
              <CheckCircle2 className="text-primary mx-auto" size={35} />
              <p>Your live queue ticket</p>
              <h1>#LRD-{ticket.data.number}</h1>
              <p>
                <strong>{ticket.data.customer_name}</strong> · {ticket.data.service}
              </p>
              <div className="queue-badge">
                <strong>
                  {ticket.data.status === "Done"
                    ? "Ready to collect"
                    : `#${ticket.data.queue_position} in live queue`}
                </strong>
                <span>{ticket.data.status}</span>
              </div>
              {ticket.data.public_note && <div className="notice">{ticket.data.public_note}</div>}
              <p>Keep this private link to check your status.</p>
              <Button asChild className="mt-5 w-full">
                <a
                  href={whatsappLink(
                    business.whatsapp,
                    `Hi ${business.name}, I’m checking ticket #LRD-${ticket.data.number}.`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle />
                  Contact on WhatsApp
                </a>
              </Button>
              <Button variant="ghost" className="mt-3" onClick={() => ticket.refetch()}>
                <RefreshCw />
                Refresh status
              </Button>
              {ticket.isError && (
                <p className="form-error">Updates are unavailable. Try refreshing.</p>
              )}
            </>
          ) : (
            <>
              <h1>Ticket unavailable</h1>
              <p>This ticket could not be found. Check your private ticket link.</p>
              <Button variant="ghost" className="mt-4" onClick={() => ticket.refetch()}>
                Try again
              </Button>
            </>
          )}
        </div>
      ) : (
        <div className="storefront-body">
          <h1>Let’s get you in the queue.</h1>
          <p>
            Choose your service and tell us what you need. You’ll receive a live ticket to track
            your request.
          </p>
          <form className="storefront-form" onSubmit={submit}>
            <div className="field">
              <label htmlFor="customer-name">Your name</label>
              <input
                id="customer-name"
                required
                minLength={2}
                maxLength={80}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
              />
            </div>
            <div className="field">
              <label htmlFor="customer-phone">WhatsApp number</label>
              <input
                id="customer-phone"
                required
                type="tel"
                pattern="[+0-9 ()-]{7,20}"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Include country code"
              />
            </div>
            <div className="field">
              <label htmlFor="customer-service">Service</label>
              <select
                id="customer-service"
                value={service || business.services[0]}
                onChange={(e) => setService(e.target.value)}
              >
                {business.services.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="customer-details">What do you need?</label>
              <textarea
                id="customer-details"
                maxLength={2000}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Add any details for the desk team."
              />
            </div>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <Button disabled={busy} type="submit" className="w-full h-11">
              {busy ? (
                <Loader2 className="animate-spin" />
              ) : (
                <>
                  Get My Queue Ticket <ArrowRight />
                </>
              )}
            </Button>
          </form>
        </div>
      )}
      <div className="booking-footer">
        Powered by LurdDesk · Your details stay with this business.
      </div>
    </div>
  );
}
