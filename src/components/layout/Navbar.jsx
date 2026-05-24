import { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { MoonStar, SunMedium } from "lucide-react";

import { ApplicationContext } from "../../context/ApplicationContext";
import BackButton from "../common/BackButton";
import UserDropdown from "./UserDropdown";

export default function Navbar() {
  const location = useLocation();
  const token = localStorage.getItem("token");
  const isLoggedIn = !!token;
  const { resolvedTheme, toggleTheme } = useContext(ApplicationContext);

  const navLinkClass = (path) =>
    `px-4 py-2 rounded-xl font-medium transition-colors ${
      location.pathname === path
        ? "bg-[var(--nav-active)] text-[var(--nav-active-text)] shadow-sm"
        : "text-[var(--nav-text)] hover:bg-[var(--nav-hover)]"
    }`;

  return (
    <nav className="w-full bg-[var(--surface)] border-b border-[var(--border)] text-[var(--nav-text)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          {!isLoggedIn && <BackButton />}

          <Link to="/" className="flex items-center gap-3">
            {/* <div className="w-10 h-10 rounded-xl bg-[#0F2345]" /> */}

            <div>
              <h1 className="font-black text-xl text-[var(--nav-text)]">
                YuvaShakti
              </h1>

              <p className="text-xs text-[var(--nav-muted)]">
                GOVT. OF WEST BENGAL
              </p>
            </div>
          </Link>
        </div>

        {isLoggedIn ? (
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="w-11 h-11 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--nav-text)] flex items-center justify-center transition-colors hover:bg-[var(--nav-hover)]"
              aria-label={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme`}
            >
              {resolvedTheme === "dark" ? (
                <SunMedium className="w-5 h-5" />
              ) : (
                <MoonStar className="w-5 h-5" />
              )}
            </button>

            <Link to="/dashboard" className={navLinkClass("/dashboard")}>
              Dashboard
            </Link>

            <Link to="/apply" className={navLinkClass("/apply")}>
              Apply
            </Link>

            <Link to="/track" className={navLinkClass("/track")}>
              Track Status
            </Link>

            <UserDropdown />
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={toggleTheme}
              className="w-11 h-11 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--nav-text)] flex items-center justify-center transition-colors hover:bg-[var(--nav-hover)]"
              aria-label={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme`}
            >
              {resolvedTheme === "dark" ? (
                <SunMedium className="w-5 h-5" />
              ) : (
                <MoonStar className="w-5 h-5" />
              )}
            </button>

            <Link
              to="/login"
              className="text-sm font-medium text-[var(--nav-text)]"
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="bg-[var(--nav-active)] text-[var(--nav-active-text)] px-5 py-2 rounded-xl"
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
