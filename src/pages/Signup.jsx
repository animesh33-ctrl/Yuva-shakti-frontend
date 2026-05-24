import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Navbar from "../components/layout/Navbar";
import { signupUser } from "../services/authService";
import { successToast, errorToast } from "../utils/toast";
import { signupSchema } from "../utils/validators";

export default function Signup() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signupSchema),
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Mark that signup page was visited
    localStorage.setItem("visitedSignup", "true");
  }, []);

  const onSubmit = async (data) => {
    try {
      setLoading(true);

      await signupUser(data);

      successToast("Account created successfully");
      navigate("/login", { replace: true });
    } catch (error) {
      console.error(error);

      errorToast("Unable to create account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex bg-[var(--page-bg)] text-[var(--text-primary)]">
        <div className="flex-1 flex items-center justify-center bg-[var(--surface)]">
          <div className="w-full max-w-md">
            <Link
              to="/login"
              className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--nav-active)] transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back to login
            </Link>

            <h2 className="text-5xl font-black text-[var(--heading)]">
              Join YuvaShakti
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 mt-10">
              <input
                {...register("fullname")}
                type="text"
                placeholder="Full Name"
                className="w-full border border-[var(--input-border)] rounded-xl px-4 py-4 outline-none bg-[var(--input-bg)] text-[var(--input-text)] placeholder:text-[var(--input-placeholder)] focus:border-[var(--nav-active)]"
              />
              <p className="text-sm text-red-600 -mt-3">
                {errors.fullname?.message}
              </p>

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
                className="w-full bg-[var(--accent)] text-[var(--accent-text)] py-4 rounded-xl font-semibold disabled:opacity-70"
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>
            </form>
          </div>
        </div>

        <div className="hidden lg:flex w-1/2 bg-[var(--auth-panel-bg)] text-[var(--auth-panel-text)] p-20 items-center">
          <div>
            <h1 className="text-6xl font-black leading-tight">
              Your Future Starts Here
            </h1>
          </div>
        </div>
      </div>
    </>
  );
}
