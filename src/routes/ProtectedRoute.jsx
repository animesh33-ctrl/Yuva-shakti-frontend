import { useEffect } from "react";
import { Navigate } from "react-router-dom";

import useAuth from "../hooks/useAuth";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  // Fallback check: verify token exists in localStorage
  const hasToken =
    typeof window !== "undefined" && localStorage.getItem("token");

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-2xl font-bold">
        Loading...
      </div>
    );
  }

  // User must be authenticated (either in context or token exists)
  if (!user && !hasToken) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
