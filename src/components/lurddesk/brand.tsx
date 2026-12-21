import { Link } from "@tanstack/react-router";
export function LogoMark() {
  return (
    <svg
      className="logo-mark"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="28" y="18" width="44" height="15" rx="7.5" fill="#EA580C" />
      <circle cx="19.5" cy="50" r="7.5" fill="#EA580C" />
      <rect x="33" y="42.5" width="55" height="15" rx="7.5" fill="#EA580C" />
      <rect x="28" y="67" width="44" height="15" rx="7.5" fill="#EA580C" />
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
