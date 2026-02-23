import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: true,
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // 🛡️ EFFECT: Check if email was remembered on component mount
  useEffect(() => {
    const savedEmail = localStorage.getItem("beatcare_remembered_email");
    if (savedEmail) {
      setForm((p) => ({ ...p, email: savedEmail, remember: true }));
    }
  }, []);

  function onChange(e) {
    const { name, type, checked, value } = e.target;
    setForm((p) => ({ ...p, [name]: type === "checkbox" ? checked : value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError("");

    const emailTrimmed = form.email.trim();
    const passwordInput = form.password;

    if (!emailTrimmed) return setError("Email is required.");
    if (!passwordInput) return setError("Password is required.");

    setLoading(true);

    try {
      const emailLower = emailTrimmed.toLowerCase();

      // 💾 REMEMBER ME LOGIC: Save or clear email based on checkbox
      if (form.remember) {
        localStorage.setItem("beatcare_remembered_email", emailLower);
      } else {
        localStorage.removeItem("beatcare_remembered_email");
      }

      // ✅ 1. Admin Login Check
      const adminEmail = "ahmad.styling.24@gmail.com";
      const adminPass = "1234567";

      if (emailLower === adminEmail && passwordInput === adminPass) {
        localStorage.setItem("beatcare_admin_session", "true");
        navigate("/admin", { replace: true });
        return; 
      }

      // ✅ 2. Registered Users Check
      const users = JSON.parse(localStorage.getItem("beatcare_users") || "[]");
      const foundUser = users.find(
        (u) => 
          (u.email || "").toLowerCase() === emailLower && 
          u.password === passwordInput
      );

      if (foundUser) {
        const userSession = {
          id: foundUser.id || emailLower,
          email: emailLower,
          name: foundUser.fullName || foundUser.name || "BeatCare User",
        };

        localStorage.setItem("beatcare_user", JSON.stringify(userSession));

        const from = location.state?.from || "/services";
        navigate(from, { replace: true });
      } else {
        setError("Invalid email or password. Please try again.");
      }

    } catch (err) {
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout>
      <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-white/10 backdrop-blur-md shadow-2xl px-8 py-8 mt-6">
        <h1 className="text-center text-2xl font-bold text-white">
          Login to <span className="text-sky-400">BeatCare</span>
        </h1>
        <p className="text-center text-sm text-white/70 mt-2">
          Access Your Grooming Appointments
        </p>

        {error && (
          <div className="mt-5 rounded-xl bg-red-500/15 border border-red-500/30 text-red-100 px-3 py-2 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={onSubmit} className="mt-7 space-y-5">
          {/* Email Field */}
          <div className="space-y-2">
            <label className="text-sm text-white/80">Email</label>
            <div className="rounded-xl border border-white/15 bg-black/25 px-4 py-3">
              <input
                name="email"
                value={form.email}
                onChange={onChange}
                type="email"
                placeholder="Email"
                className="w-full bg-transparent outline-none placeholder:text-white/40 text-white"
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-2">
            <label className="text-sm text-white/80">Password</label>
            <div className="rounded-xl border border-white/15 bg-black/25 px-4 py-3">
              <input
                name="password"
                value={form.password}
                onChange={onChange}
                type="password"
                placeholder="Password"
                className="w-full bg-transparent outline-none placeholder:text-white/40 text-white"
              />
            </div>
          </div>

          {/* Checkbox & Forgot Password */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-white/80 cursor-pointer group">
              <input
                type="checkbox"
                name="remember"
                checked={form.remember}
                onChange={onChange}
                className="h-4 w-4 rounded border-white/20 bg-transparent accent-sky-500"
              />
              <span className="group-hover:text-white transition-colors">Remember Me</span>
            </label>
            <Link to="/forgot" className="text-sm font-semibold text-sky-300 hover:text-sky-200 hover:underline">
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl py-3 font-semibold shadow-lg bg-gradient-to-b from-sky-400 to-sky-700 hover:from-sky-300 transition-all disabled:opacity-60 text-white"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <div className="text-center text-sm text-white/80">
            Don&apos;t have an account?{" "}
            <Link to="/register" className="font-semibold text-sky-300 hover:text-sky-200 hover:underline">
              Register Now
            </Link>
          </div>
        </form>
      </div>
    </AuthLayout>
  );
}