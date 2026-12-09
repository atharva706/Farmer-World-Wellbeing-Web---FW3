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
  { label: "Tech Support Utility", to: "/tech-support" },
];

const SERVICE_LINKS = [
  { label: "Soil Testing", to: "/soil-testing" },
  { label: "Government Assistance", to: "/gov-assistance" },
  { label: "Assistance Dashboard", to: "/assistance-dashboard" },
  { label: "Market Committee", to: "/market-commitee" },
];

const HELPLINES = [
  { label: "National Disaster", number: "1078" },
  { label: "Flood Helpline", number: "1800-180-5766" },
  { label: "Police Control", number: "100" },
  { label: "Medical Ambulance", number: "108" },
];

function Footer() {
  return (
    <footer className="gov-navy-mesh text-stone-200/90 border-t-4 border-[#B45309]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {/* Brand Column */}
          <div>
            <Link to="/" className="flex items-center gap-2.5 mb-4 group">
              <img
                src={logo}
                alt="FW3"
                className="h-9 w-9 rounded-full object-cover ring-2 ring-[#C3DEC9]/35"
              />
              <div>
                <span className="font-editorial font-bold text-[17px] text-white tracking-tight block leading-none">
                  FW3 Portal
                </span>
                <span className="text-[11px] text-stone-300/80">
                  Farmer World Wellbeing Web
                </span>
              </div>
            </Link>
            <p className="text-sm text-stone-300/85 leading-relaxed mb-4">
              A rural civic-agricultural commons connecting farmers with certified soil diagnostics, rapid government relief, and fair village market committees.
            </p>
            <span className="font-mono inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-md font-medium bg-[#1D4B36] text-stone-100 border border-[#2C6B4E]">
              <ShieldCheckIcon className="w-4 h-4 text-[#A7F3D0]" />
              Serving Rural India
            </span>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="gov-eyebrow text-[#FCD34D] border-b border-[#23523B] pb-2 mb-4">
              Platform &amp; Utility
            </h4>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-sm text-stone-300 hover:text-white hover:underline underline-offset-4 transition-colors duration-150"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="gov-eyebrow text-[#FCD34D] border-b border-[#23523B] pb-2 mb-4">
              Core Services
            </h4>
            <ul className="space-y-2.5">
              {SERVICE_LINKS.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-sm text-stone-300 hover:text-white hover:underline underline-offset-4 transition-colors duration-150"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Emergency Helplines */}
          <div>
            <h4 className="gov-eyebrow text-[#FCD34D] border-b border-[#23523B] pb-2 mb-4">
              24/7 Emergency Helplines
            </h4>
            <ul className="space-y-2.5 text-sm">
              {HELPLINES.map(({ label, number }) => (
                <li key={label} className="flex items-center justify-between gap-2">
                  <span className="text-stone-300 flex items-center gap-1.5">
                    <PhoneIcon className="w-3.5 h-3.5 text-[#FCD34D] flex-shrink-0" />
                    {label}
                  </span>
                  <span className="font-mono font-semibold text-white tabular-nums">
                    {number}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-[#23523B] text-xs text-stone-300/75">
          <p>
            &copy; {new Date().getFullYear()} Farmer World Wellbeing Web (FW3). All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-stone-300/75">
            Shendurjane Village Digital Initiative · Transparent &amp; Farmer-First
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
