import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  EyeIcon,
  EyeSlashIcon,
  ShieldCheckIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";
import api from "../axios/api";
import logo from "../assets/Images/logo.png";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const payload = {
        email: formData.email.trim(),
        password: formData.password,
      };
      const res = await api.post("/login", payload);

      if (res.data?.success) {
        localStorage.setItem("token", res.data.token);
        if (res.data.user) {
          localStorage.setItem("user", JSON.stringify(res.data.user));
        }
        navigate("/", { replace: true });
      } else {
        setError(res.data?.message || "Invalid email or password.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to sign in. Please check your credentials and try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-[#F4F6F9]">
      {/* Left Brand Panel — Institutional Navy */}
      <section className="gov-navy-mesh border-b-4 lg:border-b-0 lg:border-r-4 border-[#194B8A] flex items-center px-8 py-14 sm:px-14 lg:px-20">
        <div className="max-w-md">
          <div className="flex items-center gap-3 mb-7">
            <img
              src={logo}
              alt="FW3 Emblem"
              className="h-11 w-11 rounded-full object-cover ring-2 ring-white/25"
            />
            <div>
              <span className="font-mono block text-xs font-bold tracking-widest uppercase text-[#93BCEE]">
                FW3 Portal
              </span>
              <span className="block text-xs text-slate-300">
                Rural Civic &amp; Agricultural Initiative
              </span>
            </div>
          </div>

          <h1 className="font-editorial text-3xl sm:text-[42px] font-semibold text-white leading-[1.15] tracking-tight">
            Farmer World
            <br />
            <span className="italic text-[#93BCEE]">Wellbeing Web</span>
          </h1>
          <p className="mt-5 text-[15px] sm:text-base text-slate-300 leading-relaxed">
            Sign in to manage soil diagnostics, government welfare claims,
            village committee participation, and agricultural operations.
          </p>

          <div className="mt-8 pt-6 border-t border-[#1E3F6E] flex items-center gap-2 text-xs font-medium text-slate-300">
            <ShieldCheckIcon className="w-4 h-4 text-[#93BCEE] flex-shrink-0" />
            <span>
              Official Village Digital Infrastructure · Transparent &amp; Farmer-First
            </span>
          </div>
        </div>
      </section>

      {/* Right Login Panel */}
      <section className="bg-white flex items-center justify-center px-6 py-12 sm:px-12">
        <div className="w-full max-w-[420px] animate-fadeInUp">
          <span className="font-mono inline-block text-[10.5px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#EDF3FA] text-[#194B8A] border border-[#C7D8ED] mb-3">
            Portal Sign In
          </span>

          <h2 className="font-editorial text-2xl sm:text-[30px] font-semibold text-[#0B2447] tracking-tight">
            Welcome Back
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
            Enter your registered email and password to access your FW3 account.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <label htmlFor="login-email" className="gov-label">
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                name="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="gov-input"
              />
            </div>

            <div>
              <label htmlFor="login-password" className="gov-label">
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  autoComplete="current-password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  className="gov-input pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeSlashIcon className="w-4 h-4" />
                  ) : (
                    <EyeIcon className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-md border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-medium text-[#991B1B]"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-2.5 px-4 gov-btn-primary text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              <span>{loading ? "Signing In..." : "Sign In"}</span>
              {!loading && <ArrowRightIcon className="w-4 h-4" />}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
            <span>Don&apos;t have an account?</span>
            <Link
              to="/signup"
              className="font-semibold text-[#194B8A] hover:underline"
            >
              Create an account
            </Link>
          </div>

          <p className="mt-6 text-xs text-slate-500">
            &copy; 2026 FW3 — Farmer World Wellbeing Web. All rights reserved.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Login;
