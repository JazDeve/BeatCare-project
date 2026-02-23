import React, { useState } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setDone(false);

    if (!email.trim()) return setError("Email is required.");

    setLoading(true);
    try {
      // TODO: Connect to Firebase resetPassword or API later
      setDone(true);
      setEmail("");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout>
      <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-white/10 backdrop-blur-md shadow-2xl px-8 py-8 mt-6">
        <h1 className="text-center text-2xl font-bold">Forgot your password?</h1>

        <p className="text-center text-sm text-white/70 mt-2">
          Enter your email and we’ll send you a reset link.
        </p>

        {error && (
          <div className="mt-5 rounded-xl bg-red-500/15 border border-red-500/30 text-red-100 px-3 py-2 text-sm">
            {error}
          </div>
        )}

        {done && (
          <div className="mt-5 rounded-xl bg-green-500/15 border border-green-500/30 text-green-100 px-3 py-2 text-sm">
            If an account exists for this email, a reset link has been sent.
          </div>
        )}

        <form onSubmit={onSubmit} className="mt-7 space-y-5">
          <div className="space-y-2">
            <label className="text-sm text-white/80">Email</label>
            <div className="rounded-xl border border-white/15 bg-black/25 px-4 py-3">
              <input
                disabled={loading}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
                className="w-full bg-transparent outline-none placeholder:text-white/40 disabled:opacity-60"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl py-3 font-semibold shadow-lg
                       bg-gradient-to-b from-sky-400 to-sky-700
                       hover:from-sky-300 hover:to-sky-700
                       disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>

          <div className="text-center text-sm text-white/80">
            Remember your password?{" "}
            <Link
              to="/login"
              className="font-semibold text-sky-300 hover:text-sky-200 hover:underline"
            >
              Back to Login
            </Link>
          </div>
        </form>
      </div>
    </AuthLayout>
  );
}