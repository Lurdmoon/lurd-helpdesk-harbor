import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  GraduationCap,
  Headset,
  Link2,
  ListOrdered,
  MessageCircle,
  Play,
  Printer,
  ShieldCheck,
  Ticket,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ACCENTS, type Accent } from "@/lib/desk-rules";
import { ProductStage } from "./product-stage";
export function Hero() {
  return (
    <section className="hero">
      <div className="container hero-content">
        <span className="eyebrow hero-badge">
          <span className="live-dot" />
          BUILT FOR HIGH-VOLUME SERVICE DESKS
        </span>
        <h1>
          Turn chaotic DMs and walk-ins
          <br className="hidden md:block" /> into an <span>ordered queue.</span>
        </h1>
        <p className="hero-copy">
          Give your customers a branded intake link. Track every job from Pending to Done in real
          time, and update clients on WhatsApp in one tap.
        </p>
        <div className="hero-actions">
          <Button asChild>
            <Link to="/onboarding">
              Create Your Desk — Free <ArrowUpRight />
            </Link>
          </Button>
          <Button asChild variant="secondary" className="secondary-button">
            <Link to="/live-preview">
              <Play size={12} />
              See Live Demo
            </Link>
          </Button>
        </div>
        <div className="hero-reassurance">
          <span>
            <Check size={12} />
            50 free ticket credits
          </span>
          <span>
            <Check size={12} />
            No monthly fees
          </span>
          <span>
            <Check size={12} />
            No card required
          </span>
        </div>
        <ProductStage />
      </div>
      <IndustryBand />
    </section>
  );
}
export function IndustryBand() {
  return (
    <div className="industry-band">
      <div className="container industry-inner">
        <p className="industry-title">
          MADE FOR THE DESKS
          <br className="hidden md:block" /> THAT NEVER SLOW DOWN
        </p>
        <span className="industry">
          <GraduationCap />
          Campus Agencies
        </span>
        <span className="industry">
          <Headset />
          ICT Centers
        </span>
        <span className="industry">
          <Printer />
          Printing Hubs
        </span>
        <span className="industry">
          <Building2 />
          Property Managers
        </span>
      </div>
    </div>
  );
}
const workflow = [
  {
    icon: Link2,
    title: "Share one branded link.",
    copy: "Customers pick a service, upload their details, and get a live queue ticket. No crowded counter. No buried DMs.",
  },
  {
    icon: ListOrdered,
    title: "Work the queue in order.",
    copy: "Move tickets from Pending to Done. Keep private staff memos separate, while customers see their status update live.",
  },
  {
    icon: MessageCircle,
    title: "Close the loop on WhatsApp.",
    copy: "One tap opens a ready-to-send message. Tell customers when it’s their turn, or when their documents are ready.",
  },
];
export function Workflow() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              <span className="live-dot" />A BETTER WAY TO RUN YOUR COUNTER
            </span>
            <h2>
              From “any update?”
              <br />
              to “you’re up next.”
            </h2>
          </div>
          <p>
            One simple loop. From the first customer request to the final handoff. Nothing slips
            through.
          </p>
        </div>
        <div className="workflow-grid">
          {workflow.map((w, i) => (
            <article className="workflow-item" key={w.title}>
              <div className="workflow-top">
                <div className="workflow-icon">
                  <w.icon />
                </div>
                <span className="step-number">0{i + 1} /</span>
              </div>
              <h3>{w.title}</h3>
              <p>{w.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function ColorPicker({ value, onChange }: { value: Accent; onChange: (v: Accent) => void }) {
  return (
    <div className="color-options" role="group" aria-label="Brand accent color">
      {ACCENTS.map((a) => (
        <Button
          type="button"
          key={a}
          variant="ghost"
          className={`color-swatch swatch-${a}`}
          data-active={value === a}
          aria-label={`${a} accent`}
          aria-pressed={value === a}
          title={`${a[0]?.toUpperCase()}${a.slice(1)} accent`}
          onClick={() => onChange(a)}
        />
      ))}
    </div>
  );
}
export function Customizer() {
  const [name, setName] = useState("Apex Digital Hub");
  const [accent, setAccent] = useState<Accent>("flame");
  return (
    <section className="section customizer-section">
      <div className="container customizer-grid">
        <div className="customizer-copy">
          <span className="eyebrow">
            <span className="live-dot" />
            YOUR BUSINESS. YOUR DESK.
          </span>
          <h2>See your brand live.</h2>
          <p>
            Not another generic booking page. A customer storefront and command desk that feel like
            your business.
          </p>
          <div className="customizer-controls">
            <div className="field">
              <label htmlFor="preview-name">Your business name</label>
              <input
                id="preview-name"
                value={name}
                maxLength={80}
                onChange={(e) => setName(e.target.value)}
                placeholder="Apex Digital Hub"
              />
            </div>
            <div className="field">
              <label>Brand accent</label>
              <ColorPicker value={accent} onChange={setAccent} />
            </div>
            <Button asChild variant="link" className="justify-start px-0 w-fit">
              <Link to="/onboarding">
                Make it yours <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
        <div className="customizer-preview">
          <ProductStage name={name} accent={accent} />
        </div>
      </div>
    </section>
  );
}
export function Pricing() {
  return (
    <section className="section light-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">NO SUBSCRIPTIONS. NO SURPRISES.</span>
            <h2>
              A busy desk shouldn’t
              <br />
              mean a bigger monthly bill.
            </h2>
          </div>
          <p>
            Start free. Pay only for the tickets you use.
            <br />
            Your credits stay yours, for as long as you need.
          </p>
        </div>
        <div className="pricing-grid">
          <article className="price-card">
            <div className="price-kicker">
              <Zap />
              GET UP AND RUNNING
            </div>
            <h3>Starter Launch</h3>
            <p>Everything you need to put your queue in order.</p>
            <div className="price-amount">
              Free<span> / to get started</span>
            </div>
            <ul>
              {[
                "50 free ticket credits on signup",
                "Your own branded customer link",
                "Live customer queue tracker",
                "CSV reporting & exports",
              ].map((s) => (
                <li key={s}>
                  <Check />
                  {s}
                </li>
              ))}
            </ul>
            <Button asChild variant="secondary" className="price-secondary">
              <Link to="/onboarding">
                Start Your Free Desk <ArrowUpRight />
              </Link>
            </Button>
          </article>
          <article className="price-card featured">
            <span className="price-tag">GROW AT YOUR PACE</span>
            <div className="price-kicker">
              <Ticket />
              ONLY PAY FOR WHAT YOU USE
            </div>
            <h3>Pay-As-You-Go Credits</h3>
            <p>For the days your counter gets a little busier.</p>
            <div className="price-amount">
              ₦100<span> / ticket</span>
            </div>
            <ul>
              {[
                "Top up anytime. Credits never expire.",
                "No monthly fees or forced retainers",
                "Unlimited walk-in quick tickets",
                "Role-based staff access included",
              ].map((s) => (
                <li key={s}>
                  <Check />
                  {s}
                </li>
              ))}
            </ul>
            <Button asChild>
              <Link to="/onboarding">
                Launch Your Desk <ArrowUpRight />
              </Link>
            </Button>
          </article>
        </div>
        <p className="pricing-note">
          <ShieldCheck size={13} />
          No credit card required. Your first 50 tickets are on us.
        </p>
      </div>
    </section>
  );
}
