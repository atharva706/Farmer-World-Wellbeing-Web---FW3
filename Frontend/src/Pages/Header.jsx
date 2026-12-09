import React, { useState, useRef, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ChevronDownIcon,
  Bars3Icon,
  XMarkIcon,
  BuildingLibraryIcon,
  PhoneIcon,
  ArrowRightOnRectangleIcon,
  ComputerDesktopIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";
import logo from "../assets/Images/logo.png";

const SERVICE_LINKS = [
  { label: "Soil Testing", desc: "Book certified field analysis", to: "/soil-testing" },
  { label: "Gov Assistance", desc: "Emergency disaster protocols", to: "/gov-assistance" },
  { label: "Assistance Dashboard", desc: "Schemes & financial claims", to: "/assistance-dashboard" },
  { label: "Market Committee", desc: "Elections & fair pricing", to: "/market-commitee" },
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
  role,
  onClose,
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
          ? "bg-[#1B5E3A] text-white border-[#1B5E3A] ring-4 ring-[#E2EFE6]"
          : "bg-[#143627] text-white border-[#143627] hover:bg-[#1B5E3A] hover:border-[#1B5E3A]"
      }`}
    >
      {initials}
    </button>

    {isOpen && (
      <div className="absolute right-0 mt-2 w-64 sm:w-68 rounded-xl bg-white border border-[#E3DED3] shadow-xl z-50 overflow-hidden animate-fadeInUp">
        <div className="px-4 py-3.5 bg-[#F7F5EE] border-b border-[#E3DED3] flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#1B5E3A] text-white font-display font-bold text-sm flex items-center justify-center flex-shrink-0">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <p className="font-display text-sm font-bold text-[#143627] truncate">
                {displayName}
              </p>
              <span className="font-mono text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-[#EEF6F0] text-[#1B5E3A] border border-[#C3DEC9] flex-shrink-0">
                {role === "admin" ? "Admin" : "Farmer"}
              </span>
            </div>
            <p className="font-mono text-[11px] text-[#4D5E53] truncate mt-0.5">
              {displayEmail}
            </p>
          </div>
        </div>
        <div className="p-1.5 space-y-0.5">
          {role === "admin" && (
            <Link
              to="/admin/dashboard"
              onClick={onClose}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg font-display text-sm font-semibold text-[#143627] hover:bg-[#EEF6F0] hover:text-[#1B5E3A] transition-colors"
            >
              <ShieldCheckIcon className="w-4 h-4 flex-shrink-0" />
              Admin Dashboard
            </Link>
          )}
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg font-display text-sm font-semibold text-[#B91C1C] hover:bg-[#FEF2F2] transition-colors cursor-pointer"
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
    `font-display px-3 py-2 rounded-lg text-sm font-semibold transition-colors duration-150 ${isActive
      ? "text-[#1B5E3A] bg-[#EEF6F0]"
      : "text-[#3B4B41] hover:text-[#143627] hover:bg-[#F7F5EE]"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E3DED3] shadow-[0_1px_3px_rgba(20,54,39,0.05)]">
      {/* Official Civic Utility Bar */}
      <div className="bg-[#143627] text-stone-100 border-b border-[#1B5E3A]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between text-[11px] sm:text-xs">
          <p className="font-mono tracking-wide truncate flex items-center gap-2 text-[11px]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6EE7B7] flex-shrink-0" />
            <span>FW3 · Rural Civic &amp; Agricultural Commons</span>
          </p>
          <div className="hidden sm:flex items-center gap-4 flex-shrink-0 text-stone-200">
            <Link
              to="/tech-support"
              className="inline-flex items-center gap-1.5 font-sans text-stone-200 hover:text-[#FDE68A] transition-colors"
            >
              <ComputerDesktopIcon className="w-3.5 h-3.5 text-[#A7F3D0]" />
              <span>Tech Support Desk</span>
            </Link>
            <span className="text-stone-400/40">|</span>
            <span className="inline-flex items-center gap-1.5 font-sans">
              <PhoneIcon className="w-3.5 h-3.5 text-[#FCD34D]" />
              Disaster Helpline:{" "}
              <strong className="font-mono text-[#FDE68A] tabular-nums tracking-tight">1078</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Main Institutional Masthead & Navigation */}
      <div className="max-w-6xl mx-auto flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        {/* Brand Lockup */}
        <Link to="/" className="flex items-center gap-3 flex-shrink-0 group">
          <div className="flex-shrink-0 rounded-full p-0.5 bg-[#EEF6F0] border border-[#C3DEC9] group-hover:border-[#1B5E3A] transition-colors">
            <img
              src={logo}
              alt="FW3 Emblem"
              className="h-9 w-9 rounded-full object-cover block"
            />
          </div>
          <div className="leading-tight">
            <span className="font-editorial block text-[17px] font-bold tracking-tight text-[#143627] group-hover:text-[#1B5E3A] transition-colors">
              FW3 Portal
            </span>
            <p className="hidden sm:block text-[11px] font-medium text-[#5A6B60]">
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
                className={`font-display inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-colors duration-150 cursor-pointer ${isServiceActive || servicesOpen
                    ? "text-[#1B5E3A] bg-[#EEF6F0]"
                    : "text-[#3B4B41] hover:text-[#143627] hover:bg-[#F7F5EE]"
                  }`}
              >
                Services
                <ChevronDownIcon
                  className={`w-4 h-4 transition-transform duration-150 ${servicesOpen ? "rotate-180" : ""
                    }`}
                />
              </button>

              {servicesOpen && (
                <div className="absolute left-0 mt-1.5 w-72 rounded-xl bg-white border border-[#E3DED3] shadow-xl py-1.5 z-50 animate-fadeInUp">
                  <div className="px-3.5 py-2 border-b border-[#EFECE4] mb-1">
                    <p className="gov-eyebrow text-[#1B5E3A]">
                      4 Core Farmer Services
                    </p>
                  </div>
                  {SERVICE_LINKS.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={({ isActive }) =>
                        `block px-3.5 py-2 mx-1.5 rounded-lg transition-colors duration-150 ${isActive
                          ? "bg-[#EEF6F0] text-[#1B5E3A]"
                          : "text-[#3B4B41] hover:bg-[#F7F5EE]"
                        }`
                      }
                    >
                      <p className="font-display text-sm font-semibold leading-snug">{item.label}</p>
                      <p className="text-xs text-[#5A6B60]">{item.desc}</p>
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

          <div className="w-px h-5 bg-[#E3DED3] mx-2" />

          <Link
            to={user?.role === "admin" ? "/admin/dashboard" : "/assistance-dashboard"}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 gov-btn-primary text-sm"
          >
            {user?.role === "admin" ? (
              <>
                <ShieldCheckIcon className="w-4 h-4" />
                Admin Console
              </>
            ) : (
              <>
                <BuildingLibraryIcon className="w-4 h-4" />
                Schemes &amp; Claims
              </>
            )}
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
              role={user?.role}
              onClose={() => setProfileOpen(false)}
              onLogout={() => {
                setProfileOpen(false);
                onLogout();
              }}
              className="ml-1.5"
            />
          ) : (
            <div className="flex items-center gap-1.5 ml-1">
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg font-display text-sm font-semibold text-[#143627] hover:bg-[#F7F5EE] transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="inline-flex items-center gap-1.5 px-3 py-2 gov-btn-secondary text-sm text-slate-700"
              >
                Sign Up
              </Link>
            </div>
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
              role={user?.role}
              onClose={() => setProfileOpen(false)}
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
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-[#DCE4DC] text-[#0F3D2E] hover:bg-[#F4F7F4] transition-colors"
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
        <div className="md:hidden border-t border-[#DCE4DC] bg-white px-4 py-3 space-y-1 shadow-md">
          {NAV_ITEMS.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-lg text-sm font-semibold ${isActive
                  ? "bg-[#ECFDF5] text-[#15803D]"
                  : "text-[#374B40] hover:bg-[#F4F7F4]"
                }`
              }
            >
              {label}
            </NavLink>
          ))}

          <div className="pt-2 pb-1 px-3 border-t border-[#E7ECE7] mt-2">
            <p className="gov-eyebrow text-[#5A6D62]">
              Services
            </p>
          </div>
          {SERVICE_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-lg text-sm font-medium ${isActive
                  ? "bg-[#ECFDF5] text-[#15803D] font-semibold"
                  : "text-[#4A5D52] hover:bg-[#F4F7F4]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <div className="pt-2 pb-1 px-3 border-t border-[#E7ECE7] mt-2">
            <p className="gov-eyebrow text-[#5A6D62]">
              Platform Utility
            </p>
          </div>
          <NavLink
            to="/tech-support"
            className={({ isActive }) =>
              `block px-3 py-2 rounded-lg text-sm font-medium ${isActive
                ? "bg-[#ECFDF5] text-[#15803D] font-semibold"
                : "text-[#4A5D52] hover:bg-[#F4F7F4]"
              }`
            }
          >
            Tech Support &amp; Adoption Desk
          </NavLink>

          <div className="pt-3 mt-2 border-t border-[#DCE4DC] flex items-center gap-2">
            <Link
              to={user?.role === "admin" ? "/admin/dashboard" : "/assistance-dashboard"}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 gov-btn-primary text-sm"
            >
              {user?.role === "admin" ? (
                <>
                  <ShieldCheckIcon className="w-4 h-4" />
                  Admin Console
                </>
              ) : (
                <>
                  <BuildingLibraryIcon className="w-4 h-4" />
                  Schemes &amp; Claims
                </>
              )}
            </Link>
            {isAuthenticated ? (
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold border border-[#FECACA] text-[#B91C1C] bg-[#FEF2F2] hover:bg-[#FEE2E2]"
              >
                Sign Out
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center px-3 py-2 rounded-lg text-sm font-display font-semibold text-[#143627] border border-[#DCE4DC] hover:bg-[#F4F7F4]"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 gov-btn-secondary text-sm"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
