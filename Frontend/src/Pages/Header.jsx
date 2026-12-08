import React, { useState, useRef, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ChevronDownIcon,
  Bars3Icon,
  XMarkIcon,
  BuildingLibraryIcon,
  PhoneIcon,
  ArrowRightOnRectangleIcon,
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
  { label: "Official Directory", to: "/contact" },
];

const Header = ({ isAuthenticated, onLogout }) => {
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

  const navLinkCls = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-semibold transition-colors duration-150 ${isActive
      ? "text-[#194B8A] bg-[#EDF3FA]"
      : "text-slate-700 hover:text-[#0B2447] hover:bg-slate-100"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#D6DFE9] shadow-[0_1px_2px_rgba(11,36,71,0.05)]">
      {/* Official Civic Utility Bar */}
      <div className="bg-[#0B2447] text-slate-200 border-b border-[#194B8A]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between text-[11px] sm:text-xs">
          <p className="font-medium tracking-wide truncate">
            Farmer World Wellbeing Web (FW3) · Rural Civic &amp; Agricultural Portal
          </p>
          <div className="hidden sm:flex items-center gap-4 flex-shrink-0 text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <PhoneIcon className="w-3.5 h-3.5 text-slate-300" />
              Disaster Helpline: <strong className="text-white tabular-nums">1078</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Main Institutional Masthead & Navigation */}
      <div className="max-w-6xl mx-auto flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        {/* Brand Lockup */}
        <Link to="/" className="flex items-center gap-3 flex-shrink-0 group">
          <div className="flex-shrink-0 rounded-full p-0.5 bg-[#EDF3FA] border border-[#C7D8ED]">
            <img
              src={logo}
              alt="FW3 Emblem"
              className="h-9 w-9 rounded-full object-cover block"
            />
          </div>
          <div className="leading-tight">
            <span className="block text-base font-bold tracking-tight text-[#0B2447]">
              FW3 Portal
            </span>
            <p className="hidden sm:block text-xs font-medium text-slate-500">
              Farmer World Wellbeing Web
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1.5">
          <nav className="flex items-center gap-1">
            <NavLink to="/" end className={navLinkCls}>
              Home
            </NavLink>

            {/* Services Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setServicesOpen((o) => !o)}
                aria-expanded={servicesOpen}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-semibold transition-colors duration-150 cursor-pointer ${isServiceActive || servicesOpen
                    ? "text-[#194B8A] bg-[#EDF3FA]"
                    : "text-slate-700 hover:text-[#0B2447] hover:bg-slate-100"
                  }`}
              >
                Services
                <ChevronDownIcon
                  className={`w-4 h-4 transition-transform duration-150 ${servicesOpen ? "rotate-180" : ""
                    }`}
                />
              </button>

              {servicesOpen && (
                <div className="absolute left-0 mt-1.5 w-72 rounded-md bg-white border border-[#D6DFE9] shadow-lg py-1.5 z-50">
                  <div className="px-3.5 py-1.5 border-b border-slate-200 mb-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Citizen &amp; Farmer Services
                    </p>
                  </div>
                  {SERVICE_LINKS.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={({ isActive }) =>
                        `block px-3.5 py-2 mx-1.5 rounded-md transition-colors duration-150 ${isActive
                          ? "bg-[#EDF3FA] text-[#194B8A]"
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
              <NavLink key={to} to={to} className={navLinkCls}>
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="w-px h-5 bg-[#D6DFE9] mx-2" />

          <Link
            to="/assistance-dashboard"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-sm font-semibold bg-[#194B8A] text-white hover:bg-[#12386B] transition-colors duration-150"
          >
            <BuildingLibraryIcon className="w-4 h-4" />
            Schemes &amp; Claims
          </Link>

          {isAuthenticated ? (
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 px-3 py-2 ml-1 rounded-md text-sm font-semibold border border-[#CBD5E1] bg-white text-slate-700 hover:bg-slate-100 hover:text-[#0B2447] transition-colors duration-150 cursor-pointer"
            >
              <ArrowRightOnRectangleIcon className="w-4 h-4 text-slate-500" />
              Sign Out
            </button>
          ) : (
            <Link
              to="/signup"
              className="inline-flex items-center gap-1.5 px-3 py-2 ml-1 rounded-md text-sm font-semibold border border-[#CBD5E1] bg-white text-slate-700 hover:bg-slate-100 hover:text-[#0B2447] transition-colors duration-150"
            >
              Sign Up
            </Link>
          )}
        </div>

        {/* Mobile Controls */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen((o) => !o)}
          className="md:hidden w-9 h-9 flex items-center justify-center rounded-md border border-[#D6DFE9] text-[#0B2447] hover:bg-slate-100 transition-colors"
        >
          {mobileOpen ? (
            <XMarkIcon className="h-5 w-5" />
          ) : (
            <Bars3Icon className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#D6DFE9] bg-white px-4 py-3 space-y-1 shadow-md">
          {NAV_ITEMS.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-sm font-semibold ${isActive
                  ? "bg-[#EDF3FA] text-[#194B8A]"
                  : "text-slate-700 hover:bg-slate-50"
                }`
              }
            >
              {label}
            </NavLink>
          ))}

          <div className="pt-2 pb-1 px-3 border-t border-slate-100 mt-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Services
            </p>
          </div>
          {SERVICE_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-sm font-medium ${isActive
                  ? "bg-[#EDF3FA] text-[#194B8A] font-semibold"
                  : "text-slate-600 hover:bg-slate-50"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <div className="pt-3 mt-2 border-t border-[#D6DFE9] flex items-center gap-2">
            <Link
              to="/assistance-dashboard"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-sm font-semibold bg-[#194B8A] text-white"
            >
              <BuildingLibraryIcon className="w-4 h-4" />
              Schemes &amp; Claims
            </Link>
            {isAuthenticated ? (
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-sm font-semibold border border-[#CBD5E1] text-slate-700 bg-white hover:bg-slate-50"
              >
                Sign Out
              </button>
            ) : (
              <Link
                to="/signup"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-sm font-semibold border border-[#CBD5E1] text-slate-700 bg-white hover:bg-slate-50"
              >
                Sign Up
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
