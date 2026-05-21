import { Link, useLocation } from "react-router-dom";
import BackButton from "../common/BackButton";
import UserDropdown from "./UserDropdown";

export default function Navbar() {
  const location = useLocation();
  const token = localStorage.getItem("token");
  const isLoggedIn = !!token;

  const navLinkClass = (path) =>
    `px-4 py-2 rounded-xl font-medium transition-colors ${
      location.pathname === path
        ? "bg-[#0F2345] text-white shadow-sm"
        : "text-gray-700 hover:bg-gray-100"
    }`;

  return (
    <nav className="w-full bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          {!isLoggedIn && <BackButton />}

          <Link to="/" className="flex items-center gap-3">
            {/* <div className="w-10 h-10 rounded-xl bg-[#0F2345]" /> */}

            <div>
              <h1 className="font-black text-xl text-[#0F2345]">YuvaShakti</h1>

              <p className="text-xs text-gray-500">GOVT. OF WEST BENGAL</p>
            </div>
          </Link>
        </div>

        {isLoggedIn ? (
          <div className="flex items-center gap-3">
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
            <Link to="/login" className="text-sm font-medium text-gray-700">
              Login
            </Link>

            <Link
              to="/signup"
              className="bg-[#0F2345] text-white px-5 py-2 rounded-xl"
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
