import { useState } from "react";
import { Link } from "react-router-dom";

import useAuth from "../../hooks/useAuth";
import { logoutUser } from "../../services/authService";

export default function UserDropdown() {
  const [open, setOpen] = useState(false);

  const { logout, user } = useAuth();

  const displayName = user?.name || user?.fullname || user?.email || "User";
  const initial = displayName.charAt(0).toUpperCase();

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.error("Logout API failed:", error);
    } finally {
      logout();
      localStorage.removeItem("visitedSignup");
      sessionStorage.removeItem("previousPage");
      setOpen(false);
      window.location.replace("/");
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="w-11 h-11 rounded-full bg-[var(--nav-active)] text-[var(--nav-active-text)] font-bold flex items-center justify-center"
      >
        {initial}
      </button>

      {open && (
        <div className="absolute right-0 mt-3 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-2xl shadow-lg w-56 overflow-hidden z-50 text-[var(--nav-text)]">
          <div className="p-4 border-b">
            <p className="font-bold text-[var(--nav-text)]">{displayName}</p>

            <p className="text-sm text-[var(--nav-muted)]">{user?.email}</p>
          </div>

          <div className="py-2">
            <Link
              to="/dashboard"
              onClick={() => setOpen(false)}
              className="w-full flex items-center gap-2 text-left px-5 py-3 hover:bg-[var(--nav-hover)] text-[var(--nav-text)]"
            >
              Dashboard
            </Link>

            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 text-left px-5 py-3 hover:bg-[var(--nav-hover)] text-[var(--nav-text)]"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
