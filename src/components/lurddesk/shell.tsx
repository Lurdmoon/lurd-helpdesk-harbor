import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Wordmark } from "./brand";
import { useDeskAuth } from "./auth";
export function Header() {
  const { session } = useDeskAuth();
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <header className="site-nav">
      <div className="container nav-inner">
        <Wordmark />
        <nav className="nav-links" aria-label="Main navigation">
          <Link to="/how-it-works" data-active={path === "/how-it-works"}>
            How It Works
          </Link>
          <Link to="/live-preview" data-active={path === "/live-preview"}>
            Live Preview
          </Link>
          <Link to="/pricing" data-active={path === "/pricing"}>
            Pricing
          </Link>
        </nav>
        <div className="nav-actions">
          <Button asChild variant="secondary" className="secondary-button operator-link" size="sm">
            <Link to="/desk.html">
              {session ? "Open Your Desk" : "Operator Login"} <ArrowRight size={13} />
            </Link>
          </Button>
          <Button asChild className="primary-button" size="sm">
            <Link to="/onboarding">
              Launch Your Desk <ArrowUpRightIcon />
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="menu-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <nav className="mobile-menu" aria-label="Mobile navigation" onClick={() => setOpen(false)}>
          <Link to="/how-it-works">How It Works</Link>
          <Link to="/live-preview">Live Preview</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/desk.html">{session ? "Open Your Desk" : "Operator Login"}</Link>
        </nav>
      )}
    </header>
  );
}
function ArrowUpRightIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M6 18 18 6M6 6h12v12" />
    </svg>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <Wordmark />
          <nav className="footer-links" aria-label="Footer navigation">
            <Link to="/desk.html">Operator Login</Link>
            <Link to="/onboarding">Onboarding</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Use</Link>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} LurdDesk. All rights reserved.</span>
          <span className="footer-note">
            <span className="live-dot" />
            Less chaos. More done.
          </span>
        </div>
      </div>
    </footer>
  );
}
