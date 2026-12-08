import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheckIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";
import logo from "../assets/Images/logo.png";

const QUICK_LINKS = [
  { label: "Home", to: "/" },
  { label: "About FW3", to: "/about" },
  { label: "Official Directory", to: "/contact" },
  { label: "Assistance Dashboard", to: "/assistance-dashboard" },
];

const SERVICE_LINKS = [
  { label: "Soil Testing", to: "/soil-testing" },
  { label: "Government Assistance", to: "/gov-assistance" },
  { label: "Market Committee", to: "/market-commitee" },
  { label: "Deal Committee", to: "/deal-commitee" },
  { label: "Tech Support", to: "/tech-support" },
];

const HELPLINES = [
  { label: "National Disaster", number: "1078" },
  { label: "Flood Helpline", number: "1800-180-5766" },
  { label: "Police Control", number: "100" },
  { label: "Medical Ambulance", number: "108" },
];

function Footer() {
  return (
    <footer className="bg-[#0B2447] text-slate-300 border-t-4 border-[#194B8A]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {/* Brand Column */}
          <div>
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <img
                src={logo}
                alt="FW3"
                className="h-9 w-9 rounded-full object-cover ring-1 ring-white/25"
              />
              <div>
                <span className="font-bold text-base text-white tracking-tight block leading-none">
                  FW3 Portal
                </span>
                <span className="text-[11px] text-slate-400">
                  Farmer World Wellbeing Web
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-300/85 leading-relaxed mb-4">
              A rural civic-agricultural portal connecting farmers with soil diagnostics, government relief schemes, and fair village market committees.
            </p>
            <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-md font-medium bg-[#12325E] text-slate-200 border border-[#244B7D]">
              <ShieldCheckIcon className="w-4 h-4 text-[#8FB8ED]" />
              Serving Rural India
            </span>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 border-b border-[#1E3F6E] pb-2 mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-sm text-slate-300 hover:text-white hover:underline underline-offset-4 transition-colors duration-150"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 border-b border-[#1E3F6E] pb-2 mb-4">
              Core Services
            </h4>
            <ul className="space-y-2.5">
              {SERVICE_LINKS.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-sm text-slate-300 hover:text-white hover:underline underline-offset-4 transition-colors duration-150"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Emergency Helplines */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 border-b border-[#1E3F6E] pb-2 mb-4">
              24/7 Emergency Helplines
            </h4>
            <ul className="space-y-2.5 text-sm">
              {HELPLINES.map(({ label, number }) => (
                <li key={label} className="flex items-center justify-between gap-2">
                  <span className="text-slate-300 flex items-center gap-1.5">
                    <PhoneIcon className="w-3.5 h-3.5 text-[#8FB8ED] flex-shrink-0" />
                    {label}
                  </span>
                  <span className="font-semibold text-white tabular-nums">
                    {number}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-[#1E3F6E] text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} Farmer World Wellbeing Web (FW3). All rights reserved.
          </p>
          <p className="text-slate-400">
            Shendurjane Village Digital Initiative · Transparent &amp; Farmer-First
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
