import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function onChange(e) {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError("");

    // 1. التحقق من الحقول
    if (!form.name.trim()) return setError("Full name is required.");
    if (!form.email.trim()) return setError("Email is required.");
    if (!form.password) return setError("Password is required.");
    if (form.password.length < 6)
      return setError("Password must be at least 6 characters.");
    if (form.password !== form.confirmPassword)
      return setError("Passwords do not match.");

    setLoading(true);
    try {
      const emailLower = form.email.trim().toLowerCase();
      
      // 2. جلب المستخدمين الحاليين للتأكد من عدم تكرار الإيميل
      const existingUsers = JSON.parse(localStorage.getItem("beatcare_users") || "[]");
      
      if (existingUsers.find(u => u.email === emailLower)) {
        setLoading(false);
        return setError("This email is already registered.");
      }

      // 3. إنشاء كائن المستخدم الجديد مع كلمة المرور
      const newUser = {
        id: Date.now().toString(), // معرف فريد بسيط
        email: emailLower,
        password: form.password, // 🔒 تخزين الباسورد ليطابق صفحة الـ Login
        fullName: form.name.trim(),
      };

      // 4. حفظ المستخدم الجديد في القائمة الشاملة
      const updatedUsers = [...existingUsers, newUser];
      localStorage.setItem("beatcare_users", JSON.stringify(updatedUsers));

      // ✅ 5. التوجيه لصفحة الدخول بدلاً من صفحة الخدمات
      alert("Registration successful! Please login."); // تنبيه بسيط للمستخدم
      navigate("/login", { replace: true });

    } catch (err) {
      setError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout>
      <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-white/10 backdrop-blur-md shadow-2xl px-8 py-8 mt-6">
        <h1 className="text-center text-2xl font-bold">
          Create your <span className="text-sky-400">BeatCare</span> account
        </h1>
        <p className="text-center text-sm text-white/70 mt-2">
          Register to book and manage your appointments.
        </p>

        {error && (
          <div className="mt-5 rounded-xl bg-red-500/15 border border-red-500/30 text-red-100 px-3 py-2 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={onSubmit} className="mt-7 space-y-5">
          {/* Full Name */}
          <div className="space-y-2">
            <label className="text-sm text-white/80">Full Name</label>
            <div className="rounded-xl border border-white/15 bg-black/25 px-4 py-3">
              <input
                name="name"
                value={form.name}
                onChange={onChange}
                type="text"
                placeholder="Full Name"
                className="w-full bg-transparent outline-none placeholder:text-white/40 text-white"
              />
            </div>
          </div>

          {/* Email */}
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

          {/* Password */}
          <div className="space-y-2">
            <label className="text-sm text-white/80">Password</label>
            <div className="rounded-xl border border-white/15 bg-black/25 px-4 py-3">
              <input
                name="password"
                value={form.password}
                onChange={onChange}
                type="password"
                placeholder="Password (min. 6 chars)"
                className="w-full bg-transparent outline-none placeholder:text-white/40 text-white"
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div className="space-y-2">
            <label className="text-sm text-white/80">Confirm Password</label>
            <div className="rounded-xl border border-white/15 bg-black/25 px-4 py-3">
              <input
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={onChange}
                type="password"
                placeholder="Confirm Password"
                className="w-full bg-transparent outline-none placeholder:text-white/40 text-white"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl py-3 font-semibold shadow-lg
                       bg-gradient-to-b from-sky-400 to-sky-700
                       hover:from-sky-300 hover:to-sky-700
                       disabled:opacity-60 transition-all"
          >
            {loading ? "Creating account..." : "Register"}
          </button>

          <div className="text-center text-sm text-white/80">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-sky-300 hover:text-sky-200 hover:underline"
            >
              Login
            </Link>
          </div>
        </form>
      </div>
    </AuthLayout>
  );
}