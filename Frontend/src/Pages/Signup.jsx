import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

import {
  ArrowLeftIcon,
  ArrowRightIcon,
  EyeIcon,
  EyeSlashIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";
import api from "../axios/api";
import logo from "../assets/Images/logo.png";

const PORTALS = [
  {
    id: "farmer",
    label: "Farmer Portal",
    desc: "Access soil diagnostics, welfare schemes, and village committees.",
    heading: "Farmer Registration",
    subtitle:
      "Create your farmer account to access soil diagnostics, relief schemes, and village committees.",
    locationLabel: "Location",
    locationPlaceholder: "Enter your village or city",
  },
  {
    id: "admin",
    label: "Admin Portal",
    desc: "Manage relief claims, committees, and regional operations.",
    heading: "Admin Registration",
    subtitle:
      "Create an administrator account to oversee relief claims, committees, and regional operations.",
    locationLabel: "Office / Jurisdiction",
    locationPlaceholder: "Enter your district or office location",
  },
];

const INITIAL_FORM = {
  name: "",
  email: "",
  password: "",
  location: "",
  landInAcres: "",
};

const Signup = ({ setIsAuthenticated }) => {
  const navigate = useNavigate();
  const [selectedPortal, setSelectedPortal] = useState(null);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const activePortal = PORTALS.find((p) => p.id === selectedPortal) || null;

  const handlePortalSelect = (portalId) => {
    setSelectedPortal(portalId);
    setError("");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!activePortal) return;

    if (formData.password.length < 5) {
      setError("Password must be at least 5 characters long.");
      return;
    }

    setLoading(true);
    setError("");

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      password: formData.password,
      location: formData.location.trim(),
      role: activePortal.id,
      ...(activePortal.id === "farmer"
        ? { landInAcres: formData.landInAcres }
        : {}),
    };

    try {
      const response = await api.post("/signup", payload);

      if (response.data?.success) {
        localStorage.setItem("token", response.data.token);
        if (response.data.user) {
          localStorage.setItem("user", JSON.stringify(response.data.user));
        }
        setIsAuthenticated?.(true);
        setFormData(INITIAL_FORM);
        navigate("/", { replace: true });
      } else {
        setError(response.data?.message || "Signup failed. Please try again.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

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
            Empowering rural communities with certified soil diagnostics,
            verified government relief, transparent village committees, and
            dependable agricultural support.
          </p>

          <div className="mt-8 pt-6 border-t border-[#1E3F6E] flex items-center gap-2 text-xs font-medium text-slate-300">
            <ShieldCheckIcon className="w-4 h-4 text-[#93BCEE] flex-shrink-0" />
            <span>Official Village Digital Infrastructure · Transparent &amp; Farmer-First</span>
          </div>
        </div>
      </section>

      {/* Right Interactive Panel */}
      <section className="bg-white flex items-center justify-center px-6 py-12 sm:px-12">
        <div className="w-full max-w-[420px]">
          {!activePortal ? (
            <div className="animate-fadeInUp">
              <p className="gov-eyebrow text-[#194B8A] mb-2">
                Citizen Access
              </p>
              <h2 className="font-editorial text-2xl sm:text-[30px] font-semibold text-[#0B2447] tracking-tight">
                Welcome to FW3
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Select your portal to create an account and access the system.
              </p>

              <div className="mt-7 space-y-3.5">
                {PORTALS.map((portal) => (
                  <button
                    key={portal.id}
                    type="button"
                    onClick={() => handlePortalSelect(portal.id)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 gov-card-interactive text-left cursor-pointer group"
                  >
                    <div>
                      <span className="font-display block text-[15px] font-bold text-[#0B2447] group-hover:text-[#194B8A] transition-colors">
                        {portal.label}
                      </span>
                      <span className="block text-xs text-slate-500 mt-0.5 leading-relaxed">
                        {portal.desc}
                      </span>
                    </div>
                    <ArrowRightIcon className="w-4 h-4 text-slate-400 group-hover:text-[#194B8A] group-hover:translate-x-0.5 flex-shrink-0 transition-all" />
                  </button>
                ))}
              </div>

              <div className="mt-7 pt-5 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
                <span>Already have an account?</span>
                <Link
                  to="/login"
                  className="font-display font-semibold text-[#194B8A] hover:underline"
                >
                  Sign in here
                </Link>
              </div>

              <p className="mt-6 text-xs text-slate-500">
                &copy; 2026 FW3 — Farmer World Wellbeing Web. All rights reserved.
              </p>
            </div>
          ) : (
            <div className="animate-fadeInUp">
              <button
                type="button"
                onClick={() => {
                  setSelectedPortal(null);
                  setError("");
                }}
                className="font-display inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#0B2447] mb-5 transition-colors cursor-pointer"
              >
                <ArrowLeftIcon className="w-3.5 h-3.5" />
                Back to portals
              </button>

              <span className="font-mono inline-block text-[10.5px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#EDF3FA] text-[#194B8A] border border-[#C7D8ED] mb-2.5">
                {activePortal.label}
              </span>

              <h2 className="font-editorial text-2xl sm:text-[28px] font-semibold text-[#0B2447] tracking-tight">
                {activePortal.heading}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                {activePortal.subtitle}
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="signup-name" className="gov-label">
                    Full Name
                  </label>
                  <input
                    id="signup-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="gov-input"
                  />
                </div>

                <div>
                  <label htmlFor="signup-email" className="gov-label">
                    Email Address
                  </label>
                  <input
                    id="signup-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="gov-input"
                  />
                </div>

                <div>
                  <label htmlFor="signup-password" className="gov-label">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="signup-password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Create a password (min. 5 characters)"
                      minLength={5}
                      required
                      className="gov-input pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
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

                <div>
                  <label htmlFor="signup-location" className="gov-label">
                    {activePortal.locationLabel}
                  </label>
                  <input
                    id="signup-location"
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder={activePortal.locationPlaceholder}
                    required
                    className="gov-input"
                  />
                </div>

                {activePortal.id === "farmer" && (
                  <div>
                    <label htmlFor="signup-land" className="gov-label">
                      Land (in acres)
                    </label>
                    <input
                      id="signup-land"
                      type="number"
                      name="landInAcres"
                      value={formData.landInAcres}
                      onChange={handleChange}
                      placeholder="Enter land area"
                      min="0"
                      step="any"
                      required
                      className="gov-input"
                    />
                  </div>
                )}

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
                  className="w-full mt-2 py-2.5 px-4 gov-btn-primary text-sm disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  {loading ? "Creating Account..." : "Create Account"}
                </button>
              </form>


              <div className="mt-6 pt-5 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
                <span>Already have an account?</span>
                <Link
                  to="/login"
                  className="font-display font-semibold text-[#194B8A] hover:underline"
                >
                  Sign in here
                </Link>
              </div>

              <p className="mt-6 text-xs text-slate-500">
                &copy; 2026 FW3 — Farmer World Wellbeing Web. All rights reserved.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Signup;
