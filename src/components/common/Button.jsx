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
          ? "bg-[#0F2345] text-white hover:opacity-90"
          : "border border-gray-300 bg-white"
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
