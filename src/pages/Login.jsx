import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import useAuth from "../hooks/useAuth";
import { successToast, errorToast } from "../utils/toast";
import { useForm } from "react-hook-form";
import Navbar from "../components/layout/Navbar";

import { zodResolver } from "@hookform/resolvers/zod";

import { loginSchema } from "../utils/validators";

export default function Login() {
  const navigate = useNavigate();

  const { login, user } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // If user is already logged in, redirect to dashboard
    if (user) {
      navigate("/dashboard", { replace: true });
    }
  }, [user, navigate]);

  useEffect(() => {
    // Store the previous page before entering login
    // This helps redirect back to the original page after login
    if (!sessionStorage.getItem("previousPage")) {
      let previousPage = "/";

      if (document.referrer) {
        try {
          const referrerURL = new URL(document.referrer);
          const path = referrerURL.pathname;

          // If referrer is home page or empty, set to home
          // Avoid storing login or signup pages to prevent loops
          if (
            path === "/" ||
            path === "" ||
            path === "/login" ||
            path === "/signup"
          ) {
            previousPage = "/";
          } else {
            previousPage = path;
          }
        } catch (error) {
          previousPage = "/";
        }
      }

      sessionStorage.setItem("previousPage", previousPage);
    }
  }, []);

  const onSubmit = async (data) => {
    try {
      setLoading(true);

      const response = await loginUser(data);

      const accessToken = response.data?.accessToken;
      const userData = response.user || {
        email: data.email,
        fullname: response.data.fullname,
      };

      login(accessToken, userData);

      successToast("Login successful");

      // Check if signup was visited before login
      const visitedSignup = localStorage.getItem("visitedSignup");

      if (visitedSignup) {
        // If signup was visited, redirect to home
        localStorage.removeItem("visitedSignup");
        sessionStorage.removeItem("previousPage");
        navigate("/");
      } else {
        // Otherwise redirect to previous page or dashboard
        const previousPage = sessionStorage.getItem("previousPage");
        sessionStorage.removeItem("previousPage");

        // If previousPage exists and is not login/signup, redirect there
        // Otherwise redirect to dashboard
        if (
          previousPage &&
          previousPage !== "/login" &&
          previousPage !== "/signup"
        ) {
          navigate(previousPage);
        } else {
          navigate("/dashboard");
        }
      }
    } catch (error) {
      console.error(error);

      errorToast("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex bg-[var(--page-bg)] text-[var(--text-primary)]">
        <div className="hidden lg:flex w-1/2 bg-[var(--auth-panel-bg)] text-[var(--auth-panel-text)] p-20 items-center">
          <div>
            <h1 className="text-6xl font-black">Welcome Back</h1>

            <p className="text-xl text-[var(--auth-panel-muted)] mt-6">
              Continue your journey.
            </p>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center bg-[var(--surface)]">
          <div className="w-full max-w-md">
            <h2 className="text-5xl font-black text-[var(--heading)]">
              Access your portal
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 mt-10">
              <input
                {...register("email")}
                type="email"
                placeholder="Email"
                className="w-full border border-[var(--input-border)] rounded-xl px-4 py-4 outline-none bg-[var(--input-bg)] text-[var(--input-text)] placeholder:text-[var(--input-placeholder)] focus:border-[var(--nav-active)]"
              />
              <p className="text-sm text-red-600 -mt-3">
                {errors.email?.message}
              </p>

              <input
                {...register("password")}
                type="password"
                placeholder="Password"
                className="w-full border border-[var(--input-border)] rounded-xl px-4 py-4 outline-none bg-[var(--input-bg)] text-[var(--input-text)] placeholder:text-[var(--input-placeholder)] focus:border-[var(--nav-active)]"
              />
              <p className="text-sm text-red-600 -mt-3">
                {errors.password?.message}
              </p>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[var(--accent)] text-[var(--accent-text)] py-4 rounded-xl font-semibold"
              >
                {loading ? "Signing In..." : "Sign In"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
