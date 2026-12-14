import { useEffect, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  Loader2,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { supabase } from "@/integrations/supabase/client";
import { SERVICES, slugify, type Accent } from "@/lib/desk-rules";
import { inviteStaff } from "@/lib/staff.functions";
import { BookingPreview } from "./product-stage";
import { ColorPicker } from "./marketing";
import { useDeskAuth } from "./auth";
export function PasswordInput({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="password-field">
        <input
          id={id}
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required
          minLength={8}
          maxLength={100}
          autoComplete={id.includes("login") ? "current-password" : "new-password"}
          placeholder="At least 8 characters"
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={`${show ? "Hide" : "Show"} ${label.toLowerCase()}`}
          title={show ? "Hide password" : "Show password"}
          onClick={() => setShow(!show)}
        >
          {show ? <EyeOff /> : <Eye />}
        </Button>
      </div>
    </div>
  );
}
export function LinkCopy({ label, url }: { label: string; url: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Copy is unavailable. Select and copy the link manually.");
    }
  }
  return (
    <div className="link-copy-row">
      <label>{label}</label>
      <div className="link-copy-box">
        <code>{url}</code>
        <Button
          variant="ghost"
          size="icon"
          title="Copy link"
          aria-label={`Copy ${label}`}
          onClick={copy}
        >
          {copied ? <Check /> : <Copy />}
        </Button>
        <Button asChild variant="ghost" size="icon">
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${label}`}
            title="Open link"
          >
            <ExternalLink />
          </a>
        </Button>
      </div>
    </div>
  );
}
export function Onboarding() {
  const { session } = useDeskAuth();
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [customSlug, setCustomSlug] = useState(false);
  const [whatsapp, setWhatsapp] = useState("");
  const [location, setLocation] = useState("");
  const [accent, setAccent] = useState<Accent>("flame");
  const [services, setServices] = useState<string[]>(["Document Printing"]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [staff, setStaff] = useState(false);
  const [staffEmail, setStaffEmail] = useState("");
  const [staffPassword, setStaffPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [verify, setVerify] = useState(false);
  const [staffCreated, setStaffCreated] = useState(false);
  const [origin, setOrigin] = useState("");
  const createStaff = useServerFn(inviteStaff);
  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);
  useEffect(() => {
    if (session?.user.email) setEmail(session.user.email);
  }, [session?.user.email]);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    if (!services.length) {
      setError("Select at least one service module.");
      return;
    }
    if (staff && email.toLowerCase() === staffEmail.toLowerCase()) {
      setError("The owner and staff need different email addresses.");
      return;
    }
    setBusy(true);
    try {
      const { data: existing, error: checkError } = await supabase.rpc("get_storefront", {
        p_slug: slug,
      });
      if (checkError) throw checkError;
      if (existing?.length)
        throw new Error("That storefront link is taken. Please choose another slug.");
      let signedIn = !!session;
      if (session) {
        const { error: launchError } = await supabase.rpc("launch_business", {
          p_name: name,
          p_slug: slug,
          p_whatsapp: whatsapp,
          p_location: location,
          p_accent: accent,
          p_services: services,
        });
        if (launchError) throw launchError;
      } else {
        const { data, error: signupError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/desk.html`,
            data: { desk: { name, slug, whatsapp, location, accent, services } },
          },
        });
        if (signupError) throw signupError;
        if (!data.user || data.user.identities?.length === 0)
          throw new Error(
            "This email already has an account. Sign in to your Operator Desk instead.",
          );
        signedIn = !!data.session;
      }
      setVerify(!signedIn);
      if (staff && signedIn) {
        const { data: business } = await supabase
          .from("businesses")
          .select("id")
          .eq("slug", slug)
          .single();
        if (business) {
          try {
            await createStaff({
              data: {
                businessId: business.id,
                email: staffEmail,
                password: staffPassword,
                redirectTo: `${window.location.origin}/desk.html`,
              },
            });
            setStaffCreated(true);
          } catch (err) {
            toast.error(
              err instanceof Error ? err.message : "Add your staff account from the Operator Desk.",
            );
          }
        }
      }
      setPassword("");
      setStaffPassword("");
      setSuccess(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Your desk could not be created. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="section" id="onboarding">
      <div className="container">
        <div className="onboarding-heading">
          <span className="eyebrow">
            <span className="live-dot" />
            YOUR NEXT CUSTOMER IS ALREADY WAITING
          </span>
          <h2>Your desk. Ready in 60 seconds.</h2>
          <p>A name, a link, and a login. That’s all it takes to get started.</p>
        </div>
        {success ? (
          <div className="success-panel">
            <div className="success-heading">
              <CheckCircle2 />
              <div>
                <h3>Your desk is live.</h3>
                <p>{name} · 50 free ticket credits included</p>
              </div>
            </div>
            {verify && (
              <div className="notice">
                Check <strong>{email}</strong> for your verification email. Confirm your email
                before signing in to the Operator Desk.
              </div>
            )}
            <LinkCopy
              label="Customer Storefront Link"
              url={`${origin}/?vendor=${encodeURIComponent(slug)}`}
            />
            <LinkCopy label="Operator Desk Login Link" url={`${origin}/desk.html`} />
            <div className="account-summary">
              <span>
                Owner login: <strong className="text-foreground">{email}</strong>
              </span>
              {staff && (
                <span>
                  Staff login: <strong className="text-foreground">{staffEmail}</strong> —{" "}
                  {staffCreated
                    ? "Invitation sent. Staff must accept their email invitation."
                    : "Not created yet. After verification, add this account from your Operator Desk."}
                </span>
              )}
            </div>
            <Button asChild className="mt-6 w-full">
              <Link to="/desk.html">
                Go to Operator Login <ArrowUpRight />
              </Link>
            </Button>
          </div>
        ) : (
          <div className="onboarding-layout">
            <form className="onboarding-form" onSubmit={submit}>
              <div className="form-group">
                <h3>
                  <span className="form-number">01</span>Brand identity
                </h3>
                <div className="fields-grid">
                  <div className="field full-field">
                    <label htmlFor="business-name">Business name</label>
                    <input
                      id="business-name"
                      placeholder="e.g. Apex Digital Hub"
                      value={name}
                      required
                      minLength={2}
                      maxLength={80}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (!customSlug) setSlug(slugify(e.target.value));
                      }}
                    />
                  </div>
                  <div className="field full-field">
                    <label htmlFor="business-slug">Your storefront slug</label>
                    <input
                      id="business-slug"
                      placeholder="apex-digital"
                      value={slug}
                      pattern="[a-z0-9][a-z0-9-]{2,49}"
                      required
                      minLength={3}
                      maxLength={50}
                      onChange={(e) => {
                        setCustomSlug(true);
                        setSlug(slugify(e.target.value));
                      }}
                    />
                    <small>
                      {origin || "lurddesk-pwa.pages.dev"}/?vendor={slug || "your-business"}
                    </small>
                  </div>
                  <div className="field">
                    <label htmlFor="business-whatsapp">Business WhatsApp number</label>
                    <input
                      id="business-whatsapp"
                      type="tel"
                      placeholder="234 801 234 5678"
                      value={whatsapp}
                      required
                      pattern="[+0-9 ()-]{7,20}"
                      onChange={(e) => setWhatsapp(e.target.value)}
                    />
                    <small>Include your country code.</small>
                  </div>
                  <div className="field">
                    <label htmlFor="business-location">Campus / shop location</label>
                    <input
                      id="business-location"
                      placeholder="e.g. UNN, Nsukka"
                      value={location}
                      required
                      maxLength={120}
                      onChange={(e) => setLocation(e.target.value)}
                    />
                  </div>
                  <div className="field full-field">
                    <label>Brand accent color</label>
                    <ColorPicker value={accent} onChange={setAccent} />
                  </div>
                  <div className="field full-field">
                    <label>Service modules</label>
                    <div className="service-checks">
                      {SERVICES.map((s) => (
                        <label key={s}>
                          <input
                            type="checkbox"
                            checked={services.includes(s)}
                            onChange={(e) =>
                              setServices(
                                e.target.checked
                                  ? [...services, s]
                                  : services.filter((x) => x !== s),
                              )
                            }
                          />
                          {s}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group">
                <h3>
                  <span className="form-number">02</span>Owner desk credentials
                </h3>
                <div className="fields-grid">
                  <div className="field">
                    <label htmlFor="owner-email">Owner login email</label>
                    <input
                      id="owner-email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="you@yourbusiness.com"
                      value={email}
                      readOnly={!!session}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  {session ? (
                    <div className="notice m-0">
                      You’re signed in. Your current account will own this desk.
                    </div>
                  ) : (
                    <PasswordInput
                      id="owner-password"
                      label="Owner password"
                      value={password}
                      onChange={setPassword}
                    />
                  )}
                  <div className="full-field text-muted-foreground text-[9px] flex items-center gap-2">
                    <LockKeyhole size={11} />
                    Your login for the Operator Desk. Only you can manage settings.
                  </div>
                </div>
              </div>
              <div className="form-group">
                <div className="staff-toggle">
                  <div>
                    <label htmlFor="create-staff">Create a staff login</label>
                    <p>Queue-only access. Rates & settings stay locked.</p>
                  </div>
                  <Switch id="create-staff" checked={staff} onCheckedChange={setStaff} />
                </div>
                {staff && (
                  <div className="fields-grid mt-5">
                    <div className="field">
                      <label htmlFor="staff-email">Staff login email</label>
                      <input
                        id="staff-email"
                        type="email"
                        value={staffEmail}
                        onChange={(e) => setStaffEmail(e.target.value)}
                        required
                        placeholder="staff@yourbusiness.com"
                      />
                    </div>
                    <PasswordInput
                      id="staff-password"
                      label="Staff password"
                      value={staffPassword}
                      onChange={setStaffPassword}
                    />
                    <p className="full-field text-muted-foreground text-[9px]">
                      {session
                        ? "An invitation will be sent to this staff email."
                        : "Verify your owner email first. Staff setup is completed from your Operator Desk."}
                    </p>
                  </div>
                )}
              </div>
              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}
              <div>
                <Button type="submit" className="onboarding-submit" disabled={busy}>
                  {busy ? (
                    <>
                      <Loader2 className="animate-spin" />
                      Creating your desk…
                    </>
                  ) : (
                    <>
                      Generate My Desk & Links <ArrowUpRight />
                    </>
                  )}
                </Button>
                <p className="form-legal mt-3">
                  By creating a desk, you agree to our <Link to="/terms">Terms of Use</Link> and{" "}
                  <Link to="/privacy">Privacy Policy</Link>.
                </p>
              </div>
            </form>
            <aside className={`launch-summary brand-${accent}`}>
              <p>YOUR CUSTOMER STOREFRONT</p>
              <BookingPreview name={name || "Your Business"} />
              <div className="launch-perks">
                <div>
                  <CheckCircle2 />
                  50 free ticket credits, ready to use
                </div>
                <div>
                  <CheckCircle2 />
                  Your brand, not ours
                </div>
                <div>
                  <CheckCircle2 />
                  Owner & staff access, kept separate
                </div>
                <div>
                  <CheckCircle2 />
                  No monthly commitment
                </div>
              </div>
              <div className="secure-note">
                <ShieldCheck />
                Your account is protected. Passwords are never shared with customers or staff.
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
