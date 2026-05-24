import { Link } from "react-router-dom";

export default function Button({
  children,
  primary = true,
  className = "",
  to,
}) {
  const baseClassName = `px-6 py-3 rounded-xl font-semibold transition-all duration-300 inline-flex items-center justify-center
      ${
        primary
          ? "bg-[var(--accent)] text-[var(--accent-text)] hover:opacity-90"
          : "border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-primary)] hover:bg-[var(--nav-hover)]"
      }
      ${className}`;

  if (to) {
    return (
      <Link to={to} className={baseClassName}>
        {children}
      </Link>
    );
  }

  return <button className={baseClassName}>{children}</button>;
}
