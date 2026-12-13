import { Link } from "@tanstack/react-router";
export function LogoMark() {
  return (
    <svg className="logo-mark" viewBox="0 0 30 30" fill="none" aria-hidden="true">
      <path d="M3 3h9v16h15v8H3V3Z" fill="currentColor" />
      <path d="M17 3h10v10H17V3Z" fill="currentColor" />
    </svg>
  );
}
export function Wordmark() {
  return (
    <Link to="/" className="wordmark" aria-label="LurdDesk home">
      <LogoMark />
      <span>
        LurdDesk<span className="text-primary">.</span>
      </span>
    </Link>
  );
}
