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

const getUserInitials = (user) => {
  const name = user?.name?.trim();
  if (name) {
    const parts = name.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }
    return parts[0][0].toUpperCase();
  }
  const email = user?.email?.trim();
  return email ? email[0].toUpperCase() : "U";
};

const AccountMenu = ({
  menuRef,
  isOpen,
  onToggle,
  initials,
  displayName,
  displayEmail,
  onLogout,
  className = "",
}) => (
  <div className={`relative ${className}`} ref={menuRef}>
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-label="Account menu"
      title={displayName}
      className={`w-9 h-9 rounded-full font-display text-xs font-bold flex items-center justify-center transition-all duration-150 cursor-pointer border ${
        isOpen
          ? "bg-[#194B8A] text-white border-[#194B8A] ring-4 ring-[#EDF3FA]"
          : "bg-[#0B2447] text-white border-[#0B2447] hover:bg-[#194B8A] hover:border-[#194B8A]"
      }`}
    >
      {initials}
    </button>

    {isOpen && (
      <div className="absolute right-0 mt-2 w-64 sm:w-68 rounded-lg bg-white border border-[#D6DFE9] shadow-xl z-50 overflow-hidden animate-fadeInUp">
        <div className="px-4 py-3.5 bg-[#F8FAFC] border-b border-[#D6DFE9] flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#194B8A] text-white font-display font-bold text-sm flex items-center justify-center flex-shrink-0">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-display text-sm font-bold text-[#0B2447] truncate">
              {displayName}
            </p>
            <p className="font-mono text-[11px] text-slate-500 truncate mt-0.5">
              {displayEmail}
            </p>
          </div>
        </div>
        <div className="p-1.5">
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-md font-display text-sm font-semibold text-[#991B1B] hover:bg-[#FEF2F2] transition-colors cursor-pointer"
          >
            <ArrowRightOnRectangleIcon className="w-4 h-4 flex-shrink-0" />
            Sign Out
          </button>
        </div>
      </div>
    )}
  </div>
);

const Header = ({ isAuthenticated, user, onLogout }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const dropdownRef = useRef(null);
  const profileRef = useRef(null);
  const mobileProfileRef = useRef(null);
  const location = useLocation();

  const isServiceActive = SERVICE_LINKS.some((s) => location.pathname === s.to);
  const initials = getUserInitials(user);
  const displayName = user?.name || "FW3 User";
  const displayEmail = user?.email || "Signed in";

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
      const insideDesktopProfile =
        profileRef.current && profileRef.current.contains(e.target);
      const insideMobileProfile =
        mobileProfileRef.current && mobileProfileRef.current.contains(e.target);
      if (!insideDesktopProfile && !insideMobileProfile) {
        setProfileOpen(false);
      }
    }
    function handleEscape(e) {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const navLinkCls = ({ isActive }) =>
    `font-display px-3 py-2 rounded-md text-sm font-semibold transition-colors duration-150 ${isActive
      ? "text-[#194B8A] bg-[#EDF3FA]"
      : "text-slate-700 hover:text-[#0B2447] hover:bg-slate-100/80"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#D6DFE9] shadow-[0_1px_3px_rgba(11,36,71,0.05)]">
      {/* Official Civic Utility Bar */}
      <div className="bg-[#0B2447] text-slate-200 border-b border-[#194B8A]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between text-[11px] sm:text-xs">
          <p className="font-mono tracking-wide truncate flex items-center gap-2 text-[11px]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
            <span>FW3 · Rural Civic &amp; Agricultural Portal</span>
          </p>
          <div className="hidden sm:flex items-center gap-4 flex-shrink-0 text-slate-300">
            <span className="inline-flex items-center gap-1.5 font-sans">
              <PhoneIcon className="w-3.5 h-3.5 text-[#93BCEE]" />
              Disaster Helpline:{" "}
              <strong className="font-mono text-white tabular-nums tracking-tight">1078</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Main Institutional Masthead & Navigation */}
      <div className="max-w-6xl mx-auto flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        {/* Brand Lockup */}
        <Link to="/" className="flex items-center gap-3 flex-shrink-0 group">
          <div className="flex-shrink-0 rounded-full p-0.5 bg-[#EDF3FA] border border-[#C7D8ED] group-hover:border-[#194B8A] transition-colors">
            <img
              src={logo}
              alt="FW3 Emblem"
              className="h-9 w-9 rounded-full object-cover block"
            />
          </div>
          <div className="leading-tight">
            <span className="font-editorial block text-[17px] font-bold tracking-tight text-[#0B2447] group-hover:text-[#194B8A] transition-colors">
              FW3 Portal
            </span>
            <p className="hidden sm:block text-[11px] font-medium text-slate-500">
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
                className={`font-display inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-semibold transition-colors duration-150 cursor-pointer ${isServiceActive || servicesOpen
                    ? "text-[#194B8A] bg-[#EDF3FA]"
                    : "text-slate-700 hover:text-[#0B2447] hover:bg-slate-100/80"
                  }`}
              >
                Services
                <ChevronDownIcon
                  className={`w-4 h-4 transition-transform duration-150 ${servicesOpen ? "rotate-180" : ""
                    }`}
                />
              </button>

              {servicesOpen && (
                <div className="absolute left-0 mt-1.5 w-72 rounded-lg bg-white border border-[#D6DFE9] shadow-xl py-1.5 z-50">
                  <div className="px-3.5 py-2 border-b border-slate-200 mb-1">
                    <p className="gov-eyebrow text-slate-500">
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
                      <p className="font-display text-sm font-semibold leading-snug">{item.label}</p>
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
            className="inline-flex items-center gap-1.5 px-3.5 py-2 gov-btn-primary text-sm"
          >
            <BuildingLibraryIcon className="w-4 h-4" />
            Schemes &amp; Claims
          </Link>

          {isAuthenticated ? (
            <AccountMenu
              menuRef={profileRef}
              isOpen={profileOpen}
              onToggle={() => {
                setProfileOpen((o) => !o);
                setServicesOpen(false);
              }}
              initials={initials}
              displayName={displayName}
              displayEmail={displayEmail}
              onLogout={() => {
                setProfileOpen(false);
                onLogout();
              }}
              className="ml-1.5"
            />
          ) : (
            <Link
              to="/signup"
              className="inline-flex items-center gap-1.5 px-3 py-2 ml-1 gov-btn-secondary text-sm text-slate-700"
            >
              Sign Up
            </Link>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="md:hidden flex items-center gap-2">
          {isAuthenticated && (
            <AccountMenu
              menuRef={mobileProfileRef}
              isOpen={profileOpen}
              onToggle={() => {
                setProfileOpen((o) => !o);
                setMobileOpen(false);
              }}
              initials={initials}
              displayName={displayName}
              displayEmail={displayEmail}
              onLogout={() => {
                setProfileOpen(false);
                onLogout();
              }}
            />
          )}

          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => {
              setMobileOpen((o) => !o);
              setProfileOpen(false);
            }}
            className="w-9 h-9 flex items-center justify-center rounded-md border border-[#D6DFE9] text-[#0B2447] hover:bg-slate-100 transition-colors"
          >
            {mobileOpen ? (
              <XMarkIcon className="h-5 w-5" />
            ) : (
              <Bars3Icon className="h-5 w-5" />
            )}
          </button>
        </div>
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
