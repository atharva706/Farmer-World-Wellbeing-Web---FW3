import React from "react";
import { Link } from "react-router-dom";
import {
  BeakerIcon,
  ShieldExclamationIcon,
  BuildingLibraryIcon,
  ChartBarSquareIcon,
  ScaleIcon,
  ComputerDesktopIcon,
  ArrowRightIcon,
  CheckBadgeIcon,
  LockClosedIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";
import Layout from "../Pages/Layout";

const SERVICE_CARDS = [
  {
    title: "Soil Testing",
    category: "Field Diagnostics",
    link: "/soil-testing",
    Icon: BeakerIcon,
    iconStyle: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    description:
      "Schedule certified officer visits for soil health analysis, pH evaluation, and tailored crop rotation guidance.",
  },
  {
    title: "Government Assistance",
    category: "Emergency Protocol",
    link: "/gov-assistance",
    Icon: ShieldExclamationIcon,
    iconStyle: "bg-rose-50 text-rose-700 border-rose-200/80",
    description:
      "Trigger verified disaster alerts to notify the State Government, Tehsildar, Talathi, and Police Patil instantly.",
  },
  {
    title: "Assistance Dashboard",
    category: "Schemes & Claims",
    link: "/assistance-dashboard",
    Icon: BuildingLibraryIcon,
    iconStyle: "bg-blue-50 text-blue-700 border-blue-200/80",
    description:
      "Browse active central and state schemes, submit financial relief claims, and track verification progress.",
  },
  {
    title: "Market Committee",
    category: "Fair Pricing (Hamibhav)",
    link: "/market-commitee",
    Icon: ChartBarSquareIcon,
    iconStyle: "bg-amber-50 text-amber-700 border-amber-200/80",
    description:
      "Participate in transparent village committee elections and uphold fair produce pricing across local markets.",
  },
  {
    title: "Deal Committee",
    category: "Livestock Oversight",
    link: "/deal-commitee",
    Icon: ScaleIcon,
    iconStyle: "bg-teal-50 text-teal-700 border-teal-200/80",
    description:
      "Facilitate fair, vet-certified livestock trade for cattle, goats, and poultry with structured Haat scheduling.",
  },
  {
    title: "Tech Support",
    category: "Village Helpdesk",
    link: "/tech-support",
    Icon: ComputerDesktopIcon,
    iconStyle: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
    description:
      "Connect with village youth digital volunteers for hands-on onboarding and report platform feedback.",
  },
];

const STATS = [
  { value: "5,000+", label: "Farmers Supported" },
  { value: "120+", label: "Villages Connected" },
  { value: "3", label: "Elected Committees" },
  { value: "24/7", label: "Emergency Dispatch" },
];

const TRUST_SIGNALS = [
  { Icon: CheckBadgeIcon, text: "Certified Agricultural Officers" },
  { Icon: LockClosedIcon, text: "Direct Authority Integration" },
  { Icon: ClockIcon, text: "Real-Time Claim Tracking" },
];

function ServiceCard(props) {
  const { title, category, link, iconStyle, description } = props;
  const CardIcon = props.Icon;
  return (
    <Link
      to={link}
      className="group flex flex-col rounded-2xl bg-white border border-slate-200/90 p-6 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all duration-200 hover:-translate-y-0.5"
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <div
          className={`w-11 h-11 rounded-xl border flex items-center justify-center flex-shrink-0 ${iconStyle}`}
        >
          <CardIcon className="w-6 h-6" />
        </div>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
          {category}
        </span>
      </div>

      <h3 className="text-lg font-bold text-[#0F2942] group-hover:text-blue-700 transition-colors mb-2">
        {title}
      </h3>
      <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-1">
        {description}
      </p>

      <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-blue-700 group-hover:text-blue-800">
        <span>Access Service</span>
        <ArrowRightIcon className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-200" />
      </div>
    </Link>
  );
}

function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-white border-b border-slate-200/80 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.06),transparent_55%)]" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-6 bg-blue-50 text-blue-800 border border-blue-200">
            <CheckBadgeIcon className="w-4 h-4 text-blue-700" />
            Rural Civic &amp; Agricultural Portal
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#0F2942] leading-[1.12] mb-6">
            Trusted Digital Infrastructure for{" "}
            <span className="text-blue-700">India&apos;s Farmers</span>
          </h1>

          <p className="mx-auto max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed mb-9">
            FW3 brings verified soil testing, rapid disaster relief, transparent village market elections, and fair livestock trade together in one dependable platform.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-12">
            <Link
              to="/soil-testing"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base bg-blue-700 text-white hover:bg-blue-800 shadow-sm hover:shadow-md transition-all duration-200"
            >
              Book Soil Testing
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <Link
              to="/assistance-dashboard"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base bg-white text-slate-800 border border-slate-300 hover:border-blue-400 hover:bg-slate-50 transition-all duration-200"
            >
              Explore Gov Schemes
            </Link>
          </div>

          {/* Trust Assurance Row */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 pt-6 border-t border-slate-100">
            {TRUST_SIGNALS.map((signal) => {
              const SignalIcon = signal.Icon;
              return (
                <div
                  key={signal.text}
                  className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-600"
                >
                  <SignalIcon className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>{signal.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="bg-slate-50/90 border-b border-slate-200/80 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {STATS.map(({ value, label }) => (
            <div
              key={label}
              className="bg-white rounded-xl border border-slate-200/80 py-4 px-3 shadow-2xs"
            >
              <p className="text-2xl md:text-3xl font-extrabold text-[#0F2942] tabular-nums">
                {value}
              </p>
              <p className="text-xs font-semibold mt-1 uppercase tracking-wider text-slate-500">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Services Grid */}
      <section className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700 mb-2">
              Platform Modules
            </p>
            <h2 className="text-3xl font-extrabold text-[#0F2942]">
              Essential Farmer Services
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md">
            Direct, transparent workflows built for rural communities, Panchayats, and agricultural field officers.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_CARDS.map((card) => (
            <ServiceCard key={card.title} {...card} />
          ))}
        </div>
      </section>

      {/* Institutional Trust Banner */}
      <section className="bg-[#0F2942] py-14 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center text-white">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-white/10 text-blue-200 border border-white/15 mb-4">
            Accountability &amp; Governance
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold mb-3">
            Built for Transparency in Every Village
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
            FW3 bridges the gap between rural farmers and local governance — ensuring no eligible scheme goes unclaimed, emergency alerts reach authorities immediately, and fair market pricing is protected.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/about"
              className="px-6 py-3 rounded-xl bg-white text-[#0F2942] font-bold text-sm shadow-sm hover:bg-blue-50 transition-colors"
            >
              Read Our Mission
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-xl bg-blue-700/80 text-white border border-blue-500/40 font-semibold text-sm hover:bg-blue-700 transition-colors"
            >
              Official Gov Directory
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Home;
