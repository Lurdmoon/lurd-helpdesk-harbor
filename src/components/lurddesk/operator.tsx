import { Suspense, useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowUpRight,
  Download,
  Inbox,
  Loader2,
  LogOut,
  MessageCircle,
  Plus,
  RefreshCw,
  UserPlus,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { canManageSettings, STATUSES, whatsappLink } from "@/lib/desk-rules";
import { inviteStaff } from "@/lib/staff.functions";
import { Wordmark } from "./brand";
import { LinkCopy, PasswordInput } from "./onboarding";
import { useDeskAuth } from "./auth";
type TicketRow = Database["public"]["Tables"]["tickets"]["Row"];
export function OperatorPage({ resetPassword = false }: { resetPassword?: boolean }) {
  const { session, loading } = useDeskAuth();
  return (
    <main className="desk-page">
      <div className="container">
        {loading ? (
          <div className="empty-state">
            <Loader2 className="animate-spin" />
            Loading your account…
          </div>
        ) : !session ? (
          <Login />
        ) : resetPassword ? (
          <ResetPassword />
        ) : (
          <Suspense fallback={<div className="empty-state">Loading your queue…</div>}>
            <Operator userId={session.user.id} email={session.user.email || ""} />
          </Suspense>
        )}
      </div>
    </main>
  );
}
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [reset, setReset] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (reset) {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/desk.html?reset=true`,
        });
        if (error) throw error;
        toast.success("Check your email for a password reset link.");
        setReset(false);
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not sign in.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="login-panel">
      <Wordmark />
      <h1>{reset ? "Reset your password." : "Your desk is waiting."}</h1>
      <p>
        {reset
          ? "Enter your owner or staff email to receive a reset link."
          : "Sign in with your owner or staff credentials to work your queue."}
      </p>
      <form onSubmit={submit}>
        <div className="field">
          <label htmlFor="login-email">Login email</label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@yourbusiness.com"
          />
        </div>
        {!reset && (
          <PasswordInput
            id="login-password"
            label="Password"
            value={password}
            onChange={setPassword}
          />
        )}{" "}
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <Button className="w-full h-11" disabled={busy}>
          {busy ? (
            <Loader2 className="animate-spin" />
          ) : reset ? (
            "Send Reset Link"
          ) : (
            "Sign In to Your Desk"
          )}
          <ArrowUpRight />
        </Button>
      </form>
      <Button variant="link" className="w-full mt-3" onClick={() => setReset(!reset)}>
        {reset ? "Back to sign in" : "Forgot password?"}
      </Button>
      <p className="text-center mt-4">
        New to LurdDesk?{" "}
        <Link className="text-primary" to="/onboarding">
          Create your desk
        </Link>
      </p>
    </div>
  );
}
function ResetPassword() {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) {
      setError(error.message);
      return;
    }
    setPassword("");
    toast.success("Your password has been updated.");
    await navigate({ to: "/desk.html", search: {}, replace: true });
  }
  return (
    <div className="login-panel">
      <h1>Choose a new password.</h1>
      <form onSubmit={submit}>
        <PasswordInput
          id="reset-password"
          label="New password"
          value={password}
          onChange={setPassword}
        />
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <Button disabled={busy}>
          {busy ? <Loader2 className="animate-spin" /> : "Save New Password"}
        </Button>
      </form>
    </div>
  );
}
function Operator({ userId, email }: { userId: string; email: string }) {
  const client = useQueryClient();
  const navigate = useNavigate();
  const [status, setStatus] = useState<string>("Pending");
  const [walkIn, setWalkIn] = useState(false);
  const [staff, setStaff] = useState(false);
  const [wn, setWn] = useState("");
  const [wp, setWp] = useState("");
  const [ws, setWs] = useState("");
  const [staffEmail, setStaffEmail] = useState("");
  const [staffPassword, setStaffPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [staffBusy, setStaffBusy] = useState(false);
  const addStaff = useServerFn(inviteStaff);
  const { data: account } = useSuspenseQuery({
    queryKey: ["desk-account", userId],
    refetchInterval: 5000,
    queryFn: async () => {
      const { data: role, error } = await supabase
        .from("user_roles")
        .select("business_id,role")
        .eq("user_id", userId)
        .order("id")
        .limit(1)
        .maybeSingle();
      if (error) throw error;
      if (!role) return null;
      const { data: business, error: bError } = await supabase
        .from("businesses")
        .select("*")
        .eq("id", role.business_id)
        .single();
      if (bError) throw bError;
      return { role: role.role, business };
    },
  });
  const { data: tickets } = useSuspenseQuery({
    queryKey: ["desk-tickets", userId, account?.business.id],
    queryFn: async () => {
      if (!account) return [];
      const { data, error } = await supabase
        .from("tickets")
        .select("*")
        .eq("business_id", account.business.id)
        .order("created_at", { ascending: true })
        .limit(200);
      if (error) throw error;
      return data;
    },
    refetchInterval: 5000,
  });
  async function logout() {
    await client.cancelQueries();
    client.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/desk.html", replace: true });
  }
  async function update(
    id: string,
    values: { status?: string; public_note?: string; internal_note?: string },
  ) {
    const { error } = await supabase.from("tickets").update(values).eq("id", id);
    if (error) {
      toast.error("Could not save the ticket.");
      return;
    }
    await client.invalidateQueries({ queryKey: ["desk-tickets", userId] });
    toast.success("Ticket updated.");
  }
  async function createWalkIn(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!account) return;
    setBusy(true);
    const { error } = await supabase.rpc("create_walk_in", {
      p_business: account.business.id,
      p_name: wn,
      p_phone: wp,
      p_service: ws || account.business.services[0] || "",
    });
    setBusy(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    setWalkIn(false);
    setWn("");
    setWp("");
    await Promise.all([
      client.invalidateQueries({ queryKey: ["desk-tickets", userId] }),
      client.invalidateQueries({ queryKey: ["desk-account", userId] }),
    ]);
    toast.success("Walk-in ticket added. No credits used.");
  }
  async function createStaff(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!account) return;
    setStaffBusy(true);
    try {
      await addStaff({
        data: {
          businessId: account.business.id,
          email: staffEmail,
          password: staffPassword,
          redirectTo: `${window.location.origin}/desk.html`,
        },
      });
      setStaff(false);
      setStaffPassword("");
      toast.success(
        "Staff invitation sent. They must accept the email invitation before signing in.",
      );
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not create staff account.");
    } finally {
      setStaffBusy(false);
    }
  }
  function exportCSV() {
    const columns = [
      "Ticket",
      "Customer",
      "Phone",
      "Service",
      "Status",
      "Public note",
      "Internal note",
      "Created",
    ];
    const safe = (v: unknown) =>
      `"${String(v ?? "")
        .replace(/^[=+@-]/, "'")
        .replace(/"/g, '""')}"`;
    const rows = tickets.map((t) =>
      [
        t.number,
        t.customer_name,
        t.phone,
        t.service,
        t.status,
        t.public_note,
        t.internal_note,
        t.created_at,
      ]
        .map(safe)
        .join(","),
    );
    const blob = new Blob([columns.join(",") + "\n" + rows.join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "lurddesk-queue.csv";
    a.click();
    URL.revokeObjectURL(url);
  }
  if (!account)
    return (
      <div className="success-panel">
        <h1 className="text-2xl font-bold">No desk linked to this account.</h1>
        <p className="text-muted-foreground my-4">
          Create a business desk, or ask your owner to invite this email.
        </p>
        <Button onClick={logout} variant="secondary">
          <LogOut />
          Sign out
        </Button>
        <Button asChild className="ml-3">
          <Link to="/onboarding">Create a Desk</Link>
        </Button>
      </div>
    );
  const { business, role } = account;
  return (
    <>
      <div className="desk-header">
        <div>
          <span className="eyebrow">
            <span className="live-dot" />
            {role.toUpperCase()} COMMAND DESK
          </span>
          <h1 className="mt-3">{business.name}</h1>
          <p>
            {email} · {business.location}
            {canManageSettings(role)
              ? ` · ${business.credits} online credits remaining`
              : " · Queue-only access"}
          </p>
        </div>
        <div className="desk-controls">
          <Button variant="secondary" onClick={exportCSV}>
            <Download />
            CSV Report
          </Button>
          <Button
            variant="secondary"
            onClick={() => {
              setWalkIn(!walkIn);
              setStaff(false);
            }}
          >
            <Plus />
            Walk-in
          </Button>
          {canManageSettings(role) && (
            <Button
              variant="secondary"
              onClick={() => {
                setStaff(!staff);
                setWalkIn(false);
              }}
            >
              <UserPlus />
              Add staff
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={logout}
            title="Sign out"
            aria-label="Sign out"
          >
            <LogOut />
          </Button>
        </div>
      </div>
      <LinkCopy
        label="Your Customer Storefront"
        url={`${window.location.origin}/?vendor=${business.slug}`}
      />
      {walkIn && (
        <form className="walkin-form" onSubmit={createWalkIn}>
          <div className="field">
            <label htmlFor="walkin-name">Customer name</label>
            <input
              id="walkin-name"
              required
              minLength={2}
              value={wn}
              onChange={(e) => setWn(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="walkin-phone">WhatsApp number</label>
            <input
              id="walkin-phone"
              required
              type="tel"
              pattern="[+0-9 ()-]{7,20}"
              value={wp}
              onChange={(e) => setWp(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="walkin-service">Service</label>
            <select
              id="walkin-service"
              value={ws || business.services[0]}
              onChange={(e) => setWs(e.target.value)}
            >
              {business.services.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <Button disabled={busy}>
            {busy ? (
              <Loader2 className="animate-spin" />
            ) : (
              <>
                Add Ticket <Plus />
              </>
            )}
          </Button>
        </form>
      )}
      {staff && canManageSettings(role) && (
        <form className="walkin-form" onSubmit={createStaff}>
          <div className="field">
            <label htmlFor="invite-staff-email">Staff login email</label>
            <input
              id="invite-staff-email"
              required
              type="email"
              value={staffEmail}
              onChange={(e) => setStaffEmail(e.target.value)}
            />
          </div>
          <PasswordInput
            id="invite-staff-password"
            label="Staff password"
            value={staffPassword}
            onChange={setStaffPassword}
          />
          <p className="text-muted-foreground text-[10px]">
            Queue-only access. Staff must accept their email invitation. Rates and settings stay
            locked.
          </p>
          <Button disabled={staffBusy}>
            {staffBusy ? (
              <Loader2 className="animate-spin" />
            ) : (
              <>
                Create Staff Login <UserPlus />
              </>
            )}
          </Button>
        </form>
      )}
      <div className="desk-tabs" role="tablist" aria-label="Queue status">
        {STATUSES.map((s) => (
          <Button
            key={s}
            variant="ghost"
            role="tab"
            aria-selected={status === s}
            data-active={status === s}
            onClick={() => setStatus(s)}
          >
            {s} <span className="tab-count">{tickets.filter((t) => t.status === s).length}</span>
          </Button>
        ))}
        <Button
          variant="ghost"
          size="icon"
          title="Refresh queue"
          aria-label="Refresh queue"
          onClick={() =>
            Promise.all([
              client.invalidateQueries({ queryKey: ["desk-tickets", userId] }),
              client.invalidateQueries({ queryKey: ["desk-account", userId] }),
            ])
          }
        >
          <RefreshCw size={15} />
        </Button>
      </div>
      {!tickets.some((t) => t.status === status) ? (
        <div className="empty-state">
          <Inbox size={30} />
          <h2 className="font-semibold text-foreground mb-2">No {status.toLowerCase()} tickets.</h2>
          <p>Share your storefront link or add a walk-in ticket.</p>
        </div>
      ) : (
        <div className="desk-grid">
          {tickets
            .filter((t) => t.status === status)
            .map((t) => (
              <QueueCard key={t.id} ticket={t} businessName={business.name} update={update} />
            ))}
        </div>
      )}
      <p className="text-muted-foreground text-[10px] mt-5">
        Showing up to 200 tickets. Queue updates every 5 seconds.
      </p>
    </>
  );
}
function QueueCard({
  ticket: t,
  businessName,
  update,
}: {
  ticket: TicketRow;
  businessName: string;
  update: (
    id: string,
    values: { status?: string; public_note?: string; internal_note?: string },
  ) => Promise<void>;
}) {
  const [publicNote, setPublicNote] = useState(t.public_note);
  const [internalNote, setInternalNote] = useState(t.internal_note);
  return (
    <article className="queue-card">
      <div className="flex justify-between">
        <span className="ticket-code">#LRD-{t.number}</span>
        <span className="text-muted-foreground text-[9px]">
          {t.is_walk_in ? "Walk-in" : "Online"} ·{" "}
          {new Date(t.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </span>
      </div>
      <h3>{t.customer_name}</h3>
      <p>{t.service}</p>
      {t.details && <p className="mt-2">{t.details}</p>}
      <div className="field">
        <label htmlFor={`public-${t.id}`}>Public note · visible to customer</label>
        <textarea
          id={`public-${t.id}`}
          maxLength={2000}
          value={publicNote}
          onChange={(e) => setPublicNote(e.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor={`internal-${t.id}`}>Internal note · staff only</label>
        <textarea
          id={`internal-${t.id}`}
          maxLength={2000}
          value={internalNote}
          onChange={(e) => setInternalNote(e.target.value)}
        />
      </div>
      <div className="queue-card-actions">
        <select
          aria-label={`Status for ticket ${t.number}`}
          value={t.status}
          onChange={(e) => update(t.id, { status: e.target.value })}
        >
          {STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => update(t.id, { public_note: publicNote, internal_note: internalNote })}
        >
          Save Notes
        </Button>
      </div>
      <Button asChild variant="secondary" className="w-full mt-3">
        <a
          href={whatsappLink(
            t.phone,
            `Hi ${t.customer_name}, your ticket #LRD-${t.number} at ${businessName} is ${t.status.toLowerCase()}. ${publicNote}`,
          )}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle />
          Message on WhatsApp
          <ArrowUpRight />
        </a>
      </Button>
    </article>
  );
}
