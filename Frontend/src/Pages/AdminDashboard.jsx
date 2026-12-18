import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheckIcon,
  ClipboardDocumentCheckIcon,
  BeakerIcon,
  BuildingLibraryIcon,
  UserGroupIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";
import Layout from "./Layout";
import { useAuth } from "../context/AuthContext";

const ADMIN_MODULES = [
  {
    title: "Welfare Schemes & Claims",
    desc: "Review relief fund applications, verify farmer eligibility, and monitor claim status.",
    to: "/assistance-dashboard",
    icon: BuildingLibraryIcon,
  },
  {
    title: "Emergency & Disaster Relief",
    desc: "Coordinate rapid response protocols and regional disaster relief dispatches.",
    to: "/gov-assistance",
    icon: ClipboardDocumentCheckIcon,
  },
  {
    title: "Soil Testing Operations",
    desc: "Oversee certified soil inspection bookings and lab turnaround across villages.",
    to: "/soil-testing",
    icon: BeakerIcon,
  },
  {
    title: "My Market Directory",
    desc: "Monitor state & district crop rates (₹/quintal) and verified distributor/wholesaler listings.",
    to: "/my-market",
    icon: UserGroupIcon,
  },
];

const AdminDashboard = () => {
  const { user, logout } = useAuth();

  return (
    <Layout>
      <section className="gov-page-header py-10 sm:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <span className="gov-eyebrow inline-flex items-center gap-1.5 text-[#1B5E3A] mb-2">
              <ShieldCheckIcon className="w-4 h-4" />
              Administrator Command Center
            </span>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#143627] tracking-tight">
              Welcome, {user?.name || "Administrator"}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#4D5E53] max-w-2xl">
              Manage regional farmer welfare operations, soil diagnostic workflows,
              and My Market crop pricing across regions from one workspace.
            </p>
          </div>

          <div className="gov-card px-5 py-4 flex items-center justify-between gap-5 min-w-[260px]">
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#1B5E3A] font-semibold">
                Active Admin Session
              </p>
              <p className="font-display text-sm font-bold text-[#143627] truncate mt-0.5">
                {user?.email || "Signed in"}
              </p>
            </div>
            <button
              type="button"
              onClick={logout}
              className="px-3 py-1.5 rounded-lg text-xs font-display font-semibold border border-[#FECACA] text-[#B91C1C] bg-[#FEF2F2] hover:bg-[#FEE2E2] transition-colors cursor-pointer flex-shrink-0"
            >
              Sign Out
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-6">
          <p className="gov-eyebrow text-[#1B5E3A]">Operational Modules</p>
          <h2 className="font-editorial text-2xl font-semibold text-[#143627] mt-1">
            Regional Oversight &amp; Services
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {ADMIN_MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.to}
                to={mod.to}
                className="gov-card-interactive p-6 flex items-start justify-between gap-4 group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#EEF6F0] border border-[#C3DEC9] text-[#1B5E3A] flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#143627] group-hover:text-[#1B5E3A] transition-colors">
                      {mod.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#4D5E53] leading-relaxed">
                      {mod.desc}
                    </p>
                  </div>
                </div>
                <ArrowRightIcon className="w-4 h-4 text-[#8B978F] group-hover:text-[#1B5E3A] group-hover:translate-x-0.5 flex-shrink-0 mt-1 transition-all" />
              </Link>
            );
          })}
        </div>
      </section>
    </Layout>
  );
};

export default AdminDashboard;
