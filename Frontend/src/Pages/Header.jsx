import React, { useState, useRef, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ChevronDownIcon,
  Bars3Icon,
  XMarkIcon,
  ShieldCheckIcon,
  BuildingLibraryIcon,
} from "@heroicons/react/24/outline";
import logo from "../assets/Images/logo.png";

const SERVICE_LINKS = [
  { label: "Soil Testing", desc: "Book certified field analysis", to: "/soil-testing" },
  { label: "Gov Assistance", desc: "Emergency disaster protocols", to: "/gov-assistance" },
  { label: "Assistance Dashboard", desc: "Schemes & financial claims", to: "/assistance-dashboard" },
  { label: "Market Committee", desc: "Elections & fair pricing", to: "/market-commitee" },
  { label: "Deal Committee", desc: "Transparent livestock trade", to: "/deal-commitee" },
  { label: "Tech Support", desc: "Village youth helpdesk", to: "/tech-support" },
];

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  const isServiceActive = SERVICE_LINKS.some((s) => location.pathname === s.to);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
      {/* Subtle institutional trust accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-[#0F2942] via-blue-700 to-emerald-600" />

      <div className="max-w-6xl mx-auto flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        {/* Brand Lockup */}
        <Link to="/" className="flex items-center gap-3 flex-shrink-0 group">
          <div className="relative flex-shrink-0 rounded-full p-0.5 bg-slate-100 ring-1 ring-slate-200 group-hover:ring-blue-300 transition-all duration-200">
            <img
              src={logo}
              alt="FW3 Logo"
              className="h-9 w-9 rounded-full object-cover block"
            />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="text-base font-extrabold tracking-tight text-[#0F2942]">
                FW3
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200/80">
                <ShieldCheckIcon className="w-3.5 h-3.5" />
                Verified Portal
              </span>
            </div>
            <p className="hidden sm:block text-xs font-medium text-slate-500">
              Farmer World Wellbeing Web
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          <nav className="flex items-center gap-1">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors duration-150 ${
                  isActive
                    ? "text-blue-700 bg-blue-50/90"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
                }`
              }
            >
              Home
            </NavLink>

            {/* Services Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setServicesOpen((o) => !o)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors duration-150 ${
                  isServiceActive || servicesOpen
                    ? "text-blue-700 bg-blue-50/90"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
                }`}
              >
                Services
                <ChevronDownIcon
                  className={`w-4 h-4 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {servicesOpen && (
                <div className="absolute left-0 mt-2 w-72 rounded-xl bg-white border border-slate-200 shadow-xl shadow-slate-900/10 py-2 z-50">
                  <div className="px-3.5 py-1.5 border-b border-slate-100 mb-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Farmer Services
                    </p>
                  </div>
                  {SERVICE_LINKS.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={({ isActive }) =>
                        `block px-3.5 py-2 mx-1.5 rounded-lg transition-colors duration-150 ${
                          isActive
                            ? "bg-blue-50 text-blue-800"
                            : "text-slate-700 hover:bg-slate-50"
                        }`
                      }
                    >
                      <p className="text-sm font-semibold leading-snug">{item.label}</p>
                      <p className="text-xs text-slate-500">{item.desc}</p>
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            {NAV_ITEMS.filter((i) => i.to !== "/").map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors duration-150 ${
                    isActive
                      ? "text-blue-700 bg-blue-50/90"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="w-px h-5 bg-slate-200 mx-2.5" />

          <Link
            to="/assistance-dashboard"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-blue-700 text-white hover:bg-blue-800 shadow-sm transition-colors duration-150"
          >
            <BuildingLibraryIcon className="w-4 h-4" />
            Schemes & Claims
          </Link>
        </div>

        {/* Mobile Controls */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen((o) => !o)}
          className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
        >
          {mobileOpen ? (
            <XMarkIcon className="h-6 w-6" />
          ) : (
            <Bars3Icon className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1 shadow-lg">
          {NAV_ITEMS.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-lg text-sm font-semibold ${
                  isActive
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-700 hover:bg-slate-50"
                }`
              }
            >
              {label}
            </NavLink>
          ))}

          <div className="pt-2 pb-1 px-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Services
            </p>
          </div>
          {SERVICE_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-lg text-sm font-medium ${
                  isActive
                    ? "bg-blue-50 text-blue-700 font-semibold"
                    : "text-slate-600 hover:bg-slate-50"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}

export default Header;
