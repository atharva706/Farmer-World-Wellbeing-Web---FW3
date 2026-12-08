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
  ChevronRightIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";
import Layout from "./Layout";

const SERVICE_CARDS = [
  {
    title: "Soil Testing",
    category: "Field Diagnostics",
    link: "/soil-testing",
    Icon: BeakerIcon,
    description:
      "Schedule certified officer visits for soil health analysis, pH evaluation, and tailored crop rotation guidance.",
  },
  {
    title: "Government Assistance",
    category: "Emergency Protocol",
    link: "/gov-assistance",
    Icon: ShieldExclamationIcon,
    description:
      "Trigger verified disaster alerts to notify the State Government, Tehsildar, Talathi, and Police Patil instantly.",
  },
  {
    title: "Assistance Dashboard",
    category: "Schemes & Claims",
    link: "/assistance-dashboard",
    Icon: BuildingLibraryIcon,
    description:
      "Browse active central and state schemes, submit financial relief claims, and track verification progress.",
  },
  {
    title: "Market Committee",
    category: "Fair Pricing (Hamibhav)",
    link: "/market-commitee",
    Icon: ChartBarSquareIcon,
    description:
      "Participate in transparent village committee elections and uphold fair produce pricing across local markets.",
  },
  {
    title: "Deal Committee",
    category: "Livestock Oversight",
    link: "/deal-commitee",
    Icon: ScaleIcon,
    description:
      "Facilitate fair, vet-certified livestock trade for cattle, goats, and poultry with structured Haat scheduling.",
  },
  {
    title: "Tech Support",
    category: "Village Helpdesk",
    link: "/tech-support",
    Icon: ComputerDesktopIcon,
    description:
      "Connect with village youth digital volunteers for hands-on onboarding and report platform feedback.",
  },
];

const QUICK_ACCESS_ITEMS = [
  {
    label: "Book Soil Health Inspection",
    meta: "Field Officer Visit",
    to: "/soil-testing",
  },
  {
    label: "Browse Active Welfare Schemes",
    meta: "PM-KISAN & State Relief",
    to: "/assistance-dashboard",
  },
  {
    label: "Trigger Emergency Disaster Alert",
    meta: "Tehsildar & State Dispatch",
    to: "/gov-assistance",
  },
  {
    label: "Market Committee Elections",
    meta: "Hamibhav Governance",
    to: "/market-commitee",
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
  const { title, category, link, description } = props;
  const CardIcon = props.Icon;
  return (
    <Link
      to={link}
      className="group flex flex-col p-6 gov-card-interactive"
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="w-10 h-10 rounded-lg bg-[#EDF3FA] border border-[#C7D8ED] text-[#194B8A] flex items-center justify-center flex-shrink-0 group-hover:bg-[#194B8A] group-hover:text-white group-hover:border-[#194B8A] transition-colors duration-150">
          <CardIcon className="w-5 h-5" />
        </div>
        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-slate-600 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-full">
          {category}
        </span>
      </div>

      <h3 className="font-display text-lg font-bold text-[#0B2447] group-hover:text-[#194B8A] transition-colors mb-2">
        {title}
      </h3>
      <p className="text-sm text-slate-600 leading-relaxed mb-5 flex-1">
        {description}
      </p>

      <div className="pt-3.5 border-t border-slate-200/80 flex items-center justify-between font-mono text-[11px] font-semibold uppercase tracking-wider text-[#194B8A]">
        <span>Open Service</span>
        <ArrowRightIcon className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-150" />
      </div>
    </Link>
  );
}

function Home() {
  return (
    <Layout>
      {/* Institutional Hero Section */}
      <section className="gov-hero-surface border-b border-[#D6DFE9]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Left Institutional Overview */}
            <div className="lg:col-span-7 animate-fadeInUp">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EDF3FA] border border-[#C7D8ED] mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#194B8A]" />
                <p className="gov-eyebrow text-[#194B8A]">
                  Rural Civic &amp; Agricultural Governance Portal
                </p>
              </div>

              <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-tight text-[#0B2447] leading-[1.14] mb-5">
                Dependable Digital Infrastructure for{" "}
                <span className="italic text-[#194B8A] font-semibold">
                  India&apos;s Farmers
                </span>
              </h1>

              <p className="text-base sm:text-[17px] text-slate-600 leading-relaxed mb-7 max-w-2xl">
                FW3 unifies certified soil diagnostics, rapid government disaster relief, transparent village market elections, and regulated livestock trade in one accessible public platform.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-8">
                <Link
                  to="/soil-testing"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 gov-btn-primary text-sm"
                >
                  Book Soil Testing
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
                <Link
                  to="/assistance-dashboard"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 gov-btn-secondary text-sm"
                >
                  Explore Government Schemes
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-5 border-t border-slate-200/90">
                {TRUST_SIGNALS.map((signal) => {
                  const SignalIcon = signal.Icon;
                  return (
                    <div
                      key={signal.text}
                      className="flex items-center gap-2 text-xs font-medium text-slate-600"
                    >
                      <SignalIcon className="w-4 h-4 text-[#194B8A] flex-shrink-0" />
                      <span>{signal.text}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Quick Citizen Services Panel */}
            <div className="lg:col-span-5">
              <div className="gov-card border-t-4 border-t-[#194B8A] bg-[#F8FAFC] overflow-hidden">
                <div className="px-5 py-3.5 bg-white border-b border-[#D6DFE9] flex items-center justify-between">
                  <h2 className="font-display text-sm font-bold text-[#0B2447] uppercase tracking-wider">
                    Citizen Quick Access
                  </h2>
                  <span className="font-mono text-[10.5px] font-semibold text-[#194B8A] bg-[#EDF3FA] px-2.5 py-0.5 rounded-full border border-[#C7D8ED]">
                    Direct Links
                  </span>
                </div>

                <div className="divide-y divide-[#E2E8F0]">
                  {QUICK_ACCESS_ITEMS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="flex items-center justify-between px-5 py-3.5 hover:bg-white transition-colors group"
                    >
                      <div>
                        <p className="font-display text-sm font-semibold text-[#0B2447] group-hover:text-[#194B8A] transition-colors">
                          {item.label}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">{item.meta}</p>
                      </div>
                      <ChevronRightIcon className="w-4 h-4 text-slate-400 group-hover:text-[#194B8A] group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                    </Link>
                  ))}
                </div>

                <div className="px-5 py-3 bg-[#EDF3FA] border-t border-[#C7D8ED] flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#0B2447] flex items-center gap-1.5">
                    <PhoneIcon className="w-3.5 h-3.5 text-[#194B8A]" />
                    24/7 Disaster Relief Desk
                  </span>
                  <span className="font-mono font-bold text-[#194B8A] tabular-nums">
                    Helpline 1078
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="bg-[#F8FAFC] border-b border-[#D6DFE9]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y sm:divide-y-0 md:divide-x divide-[#D6DFE9]">
            {STATS.map(({ value, label }) => (
              <div key={label} className="py-6 px-4 text-center">
                <p className="gov-stat-value text-2xl md:text-3xl font-extrabold text-[#0B2447]">
                  {value}
                </p>
                <p className="gov-eyebrow mt-1.5 text-slate-500">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Services Grid */}
      <section className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-8 border-b border-[#D6DFE9]">
          <div>
            <p className="gov-eyebrow text-[#194B8A] mb-1.5">
              Platform Modules
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0B2447]">
              Essential Farmer Services
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Structured workflows built for rural communities, Gram Panchayats, and agricultural field officers.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_CARDS.map((card) => (
            <ServiceCard key={card.title} {...card} />
          ))}
        </div>
      </section>

      {/* Institutional Accountability Banner */}
      <section className="gov-navy-mesh border-t border-[#194B8A] py-14 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center text-white">
          <p className="gov-eyebrow text-[#93BCEE] mb-2.5">
            Accountability &amp; Local Governance
          </p>
          <h2 className="font-editorial text-2xl md:text-3xl font-semibold mb-3 tracking-tight">
            Built for Transparency in{" "}
            <span className="italic text-[#93BCEE]">Every Village</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mb-7 leading-relaxed">
            FW3 bridges rural farmers and local administration — ensuring eligible schemes are claimed, emergency alerts reach authorities promptly, and fair market pricing is upheld.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/about"
              className="font-display px-5 py-2.5 rounded-md bg-white text-[#0B2447] font-semibold text-sm hover:bg-slate-100 transition-colors shadow-sm"
            >
              Read Our Mission
            </Link>
            <Link
              to="/contact"
              className="font-display px-5 py-2.5 rounded-md bg-[#194B8A] text-white border border-[#2D64A8] font-semibold text-sm hover:bg-[#12386B] transition-colors shadow-sm"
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
