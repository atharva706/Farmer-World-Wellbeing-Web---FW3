import React from "react";
import { Link } from "react-router-dom";
import {
  BeakerIcon,
  ShieldExclamationIcon,
  BuildingLibraryIcon,
  ChartBarSquareIcon,
  ComputerDesktopIcon,
  ArrowRightIcon,
  CheckBadgeIcon,
  LockClosedIcon,
  ClockIcon,
  ChevronRightIcon,
  PhoneIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import Layout from "./Layout";
import farmarImg1 from "../assets/Images/farmarImg1.avif";
import farnerImg2 from "../assets/Images/farnerImg2.jpg";

const SERVICE_CARDS = [
  {
    title: "Soil Testing",
    category: "Before Sowing · Diagnostics",
    link: "/soil-testing",
    Icon: BeakerIcon,
    iconBg:
      "bg-[#EEF6F0] border-[#C3DEC9] text-[#1B5E3A] group-hover:bg-[#1B5E3A] group-hover:border-[#1B5E3A]",
    pillCls: "bg-[#EEF6F0] text-[#143627] border-[#C3DEC9]",
    linkCls: "text-[#1B5E3A]",
    outcome: "Includes officer visit, pH balance check & crop rotation plan",
    description:
      "Schedule certified agricultural officers directly to your plot for soil health testing and tailored fertilizer guidance before sowing.",
  },
  {
    title: "Government Assistance",
    category: "During Crisis · Rapid Dispatch",
    link: "/gov-assistance",
    Icon: ShieldExclamationIcon,
    iconBg:
      "bg-rose-50 border-rose-200 text-rose-800 group-hover:bg-rose-800 group-hover:border-rose-800",
    pillCls: "bg-rose-50 text-rose-900 border-rose-200",
    linkCls: "text-rose-800",
    outcome: "Notifies State Disaster Cell, Tehsildar, Talathi & Police Patil",
    description:
      "Trigger verified village disaster alerts during floods, hailstorms, or droughts so local administration can act without paperwork delays.",
  },
  {
    title: "Assistance Dashboard",
    category: "Welfare · Schemes & Claims",
    link: "/assistance-dashboard",
    Icon: BuildingLibraryIcon,
    iconBg:
      "bg-sky-50 border-sky-200 text-sky-800 group-hover:bg-sky-800 group-hover:border-sky-800",
    pillCls: "bg-sky-50 text-sky-900 border-sky-200",
    linkCls: "text-sky-800",
    outcome: "Browse PM-KISAN & state relief, upload documents & track status",
    description:
      "Discover eligible central and state agricultural schemes, file financial relief claims, and follow verification progress step by step.",
  },
  {
    title: "My Market",
    category: "At Harvest · Mandi Rates",
    link: "/my-market",
    Icon: ChartBarSquareIcon,
    iconBg:
      "bg-[#FEF6E6] border-[#F6D79A] text-[#B45309] group-hover:bg-[#B45309] group-hover:border-[#B45309]",
    pillCls: "bg-[#FEF6E6] text-[#92400E] border-[#F6D79A]",
    linkCls: "text-[#B45309]",
    outcome: "Crop, state & district mandi prices (₹/qtl) + buyer contacts",
    description:
      "Browse Turmeric, Cotton, Sugarcane, and crop prices state-wise and district-wise in ₹ per quintal, and contact verified distributors and wholesalers directly.",
  },
];

const QUICK_ACCESS_ITEMS = [
  {
    label: "Book Soil Health Inspection",
    meta: "Field Officer Visit · Open",
    to: "/soil-testing",
  },
  {
    label: "Trigger Emergency Disaster Alert",
    meta: "Tehsildar & Talathi Dispatch · 24/7",
    to: "/gov-assistance",
  },
  {
    label: "Browse Welfare Schemes & Claims",
    meta: "PM-KISAN & State Relief · Active",
    to: "/assistance-dashboard",
  },
  {
    label: "My Market · Crop Prices & Buyers",
    meta: "State & District Rates (₹/Qtl) · Live",
    to: "/my-market",
  },
];

const CAUSE_PILLARS = [
  {
    step: "01 · Before Sowing",
    title: "Protect Soil Before Investing a Season",
    body: "Blindly choosing fertilizers or crops risks an entire harvest. Bringing certified lab officers to the farmer's field turns guesswork into sustainable yield.",
  },
  {
    step: "02 · During Crisis",
    title: "Relief Should Never Wait on Paperwork",
    body: "When floods, cyclones, or unseasonal rain strike, FW3 shares verified farmer and land records directly with the Tehsildar, Talathi, and Police Patil.",
  },
  {
    step: "03 · At Harvest",
    title: "Fair Value Governed by the Village",
    body: "My Market gives farmers transparent state and district mandi prices in ₹ per quintal alongside direct phone contacts for verified wholesalers and distributors.",
  },
];

const ACCOUNTABILITY_STEPS = [
  {
    num: "01",
    role: "Farmer / Gram Sabha",
    detail: "Books a soil check, files a scheme claim, triggers a disaster alert, or casts a committee vote.",
  },
  {
    num: "02",
    role: "Local Field Verification",
    detail: "Certified Soil Scientists, Talathi, Police Patil, or elected Panchayat members verify on the ground.",
  },
  {
    num: "03",
    role: "Direct Action & Relief",
    detail: "Crop advisories arrive in-field, relief funds reach bank accounts, and fair market rates hold.",
  },
];

const STATS = [
  { value: "5,000+", label: "Farmers Supported", accent: "text-[#143627]" },
  { value: "120+", label: "Villages Connected", accent: "text-[#1B5E3A]" },
  { value: "4", label: "Core Farmer Services", accent: "text-[#B45309]" },
  { value: "24/7", label: "Emergency Dispatch", accent: "text-[#143627]" },
];

const TRUST_SIGNALS = [
  { Icon: CheckBadgeIcon, text: "Certified Agricultural Officers" },
  { Icon: LockClosedIcon, text: "Direct Revenue & Panchayat Link" },
  { Icon: ClockIcon, text: "End-to-End Claim Visibility" },
];

function ServiceCard(props) {
  const { title, category, link, description, outcome, iconBg, pillCls, linkCls } = props;
  const CardIcon = props.Icon;
  return (
    <Link to={link} className="group flex flex-col p-6 sm:p-7 gov-card-interactive">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div
          className={`w-11 h-11 rounded-xl border flex items-center justify-center flex-shrink-0 group-hover:text-white transition-colors duration-150 ${iconBg}`}
        >
          <CardIcon className="w-5 h-5" />
        </div>
        <span
          className={`font-mono text-[10.5px] font-semibold uppercase tracking-wider border px-2.5 py-0.5 rounded-full ${pillCls}`}
        >
          {category}
        </span>
      </div>

      <h3 className="font-display text-lg font-bold text-[#143627] group-hover:text-[#1B5E3A] transition-colors mb-2">
        {title}
      </h3>
      <p className="text-sm text-[#4D5E53] leading-relaxed mb-4 flex-1">
        {description}
      </p>

      <p className="text-xs font-medium text-[#3B4B41] bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 mb-4">
        {outcome}
      </p>

      <div
        className={`pt-3.5 border-t border-[#EFECE4] flex items-center justify-between font-mono text-[11px] font-semibold uppercase tracking-wider ${linkCls}`}
      >
        <span>Open Service</span>
        <ArrowRightIcon className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-150" />
      </div>
    </Link>
  );
}

function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Left Mission Overview */}
            <div className="lg:col-span-7 animate-fadeInUp">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF6F0] border border-[#C3DEC9] mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1B5E3A]" />
                <p className="gov-eyebrow text-[#1B5E3A]">
                  Shendurjane &amp; Rural India · Farmer-First Commons
                </p>
              </div>

              <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-tight text-[#143627] leading-[1.13] mb-5">
                Standing with farmers before the harvest—and{" "}
                <span className="italic text-[#1B5E3A]">
                  when crisis strikes.
                </span>
              </h1>

              <p className="text-base sm:text-[17px] text-[#4D5E53] leading-relaxed mb-7 max-w-2xl">
                FW3 connects rural farming families directly with certified soil scientists, rapid Tehsildar and Talathi disaster relief, government welfare claims, and transparent My Market buyer directories.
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
                  Explore Schemes &amp; Claims
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-5 border-t border-[#E3DED3]">
                {TRUST_SIGNALS.map((signal) => {
                  const SignalIcon = signal.Icon;
                  return (
                    <div
                      key={signal.text}
                      className="flex items-center gap-2 text-xs font-medium text-[#4D5E53]"
                    >
                      <SignalIcon className="w-4 h-4 text-[#1B5E3A] flex-shrink-0" />
                      <span>{signal.text}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Field Visual & Village Operations Desk */}
            <div className="lg:col-span-5">
              <div className="gov-card border-t-4 border-t-[#1B5E3A] bg-white overflow-hidden shadow-[0_16px_36px_-12px_rgba(20,54,39,0.18)]">
                <div className="relative h-52 sm:h-56 overflow-hidden bg-[#143627]">
                  <img
                    src={farmarImg1}
                    alt="Farmer inspecting healthy green wheat crop in the field"
                    className="w-full h-full object-cover object-[72%_18%] scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#143627]/85 via-[#143627]/15 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-3">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-widest text-[#FDE68A]">
                        Village Operations Desk
                      </p>
                      <p className="font-display text-sm font-semibold text-white">
                        Shendurjane &amp; Kumtha Commons
                      </p>
                    </div>
                    <span className="font-mono inline-flex items-center gap-1.5 text-[10px] font-semibold text-white bg-[#143627]/80 backdrop-blur-xs px-2.5 py-0.5 rounded-full border border-white/20 flex-shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#6EE7B7]" />
                      4 Active
                    </span>
                  </div>
                </div>

                <div className="divide-y divide-[#EAE6DC]">
                  {QUICK_ACCESS_ITEMS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="flex items-center justify-between px-5 py-3 hover:bg-white transition-colors group"
                    >
                      <div>
                        <p className="font-display text-sm font-semibold text-[#143627] group-hover:text-[#1B5E3A] transition-colors">
                          {item.label}
                        </p>
                        <p className="font-mono text-[11px] text-[#5A6B60] mt-0.5">
                          {item.meta}
                        </p>
                      </div>
                      <ChevronRightIcon className="w-4 h-4 text-[#8B978F] group-hover:text-[#1B5E3A] group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                    </Link>
                  ))}
                </div>

                <div className="px-5 py-3 bg-[#FEF6E6] border-t border-[#F6D79A] flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#78350F] flex items-center gap-1.5">
                    <PhoneIcon className="w-3.5 h-3.5 text-[#B45309]" />
                    24/7 Disaster Relief Desk
                  </span>
                  <span className="font-mono font-bold text-[#B45309] tabular-nums">
                    Helpline 1078
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="bg-white py-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gov-card grid grid-cols-2 md:grid-cols-4 divide-y sm:divide-y-0 md:divide-x divide-slate-200">
            {STATS.map(({ value, label, accent }) => (
              <div key={label} className="py-6 px-4 text-center">
                <p className={`gov-stat-value text-2xl md:text-3xl font-extrabold ${accent}`}>
                  {value}
                </p>
                <p className="gov-eyebrow mt-1.5 text-[#5A6B60]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why FW3 Exists — Cause & Ground Reality */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="max-w-2xl mb-9">
            <p className="gov-eyebrow text-[#B45309] mb-1.5">
              Our Cause
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#143627] mb-2">
              Built around the real turning points of a farmer&apos;s year
            </h2>
            <p className="text-sm sm:text-base text-[#4D5E53] leading-relaxed">
              Every module in FW3 responds to a concrete moment where rural families lose time, yield, or fair income.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {CAUSE_PILLARS.map((item) => (
              <div
                key={item.step}
                className="gov-card p-6"
              >
                <p className="gov-eyebrow text-[#1B5E3A] mb-2.5">{item.step}</p>
                <h3 className="font-display font-bold text-base text-[#143627] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#4D5E53] leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Core Services Grid */}
      <section className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-8 border-b border-[#E3DED3]">
          <div>
            <p className="gov-eyebrow text-[#1B5E3A] mb-1.5">
              Four Core Features
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#143627]">
              Essential Farmer Services
            </h2>
          </div>
          <p className="text-sm text-[#4D5E53] max-w-md">
            Focused workflows designed for village farmers, Gram Panchayats, and agricultural field officers.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {SERVICE_CARDS.map((card) => (
            <ServiceCard key={card.title} {...card} />
          ))}
        </div>
      </section>

      {/* Village Accountability Chain */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="gov-eyebrow text-[#1B5E3A] mb-1">
                Direct Accountability
              </p>
              <h2 className="font-editorial text-2xl font-semibold text-[#143627]">
                From Village Request to Verified Action
              </h2>
            </div>
            <p className="text-xs font-mono text-[#5A6B60]">
              No middlemen · Traceable village records
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {ACCOUNTABILITY_STEPS.map((s) => (
              <div key={s.num} className="gov-card p-5 flex items-start gap-4">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-[#EEF6F0] text-[#1B5E3A] border border-[#C3DEC9] flex-shrink-0">
                  {s.num}
                </span>
                <div>
                  <h3 className="font-display font-bold text-sm text-[#143627] mb-1">
                    {s.role}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4D5E53] leading-relaxed">
                    {s.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Highlight Utility — Village Tech Support */}
      <section className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14">
        <div className="gov-card overflow-hidden border-l-4 border-l-[#B45309] bg-white">
          <div className="grid lg:grid-cols-12">
            <div className="lg:col-span-5 relative h-64 sm:h-72 lg:h-full min-h-[260px] overflow-hidden bg-white">
              <img
                src={farnerImg2}
                alt="Farmer using a smartphone in his wheat field with a farm tool over his shoulder"
                className="w-full h-full object-cover object-[50%_20%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#143627]/65 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-black/10" />
              <span className="font-mono absolute bottom-3 left-3 text-[10.5px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-white/90 text-[#143627] border border-[#E3DED3] backdrop-blur-xs">
                Digital Access in the Field
              </span>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[#FEF6E6] border border-[#F6D79A] w-fit mb-3">
                <ComputerDesktopIcon className="w-3.5 h-3.5 text-[#B45309]" />
                <span className="gov-eyebrow text-[#92400E]">
                  Platform Utility Highlight
                </span>
              </div>

              <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#143627] mb-2">
                Neighbors Helping Neighbors Get Online
              </h3>
              <p className="text-sm text-[#4D5E53] leading-relaxed mb-4">
                Trained village youth volunteers sit beside farmers and elders to guide them through FW3 workflows and send real usability feedback to our engineering team—stepping back once the village is digitally self-reliant.
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-6 text-xs font-medium text-[#3B4B41]">
                <span className="inline-flex items-center gap-1.5">
                  <UserGroupIcon className="w-4 h-4 text-[#B45309]" />
                  12 Village Youth Volunteers
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckBadgeIcon className="w-4 h-4 text-[#1B5E3A]" />
                  184+ Farmers Onboarded
                </span>
              </div>

              <div>
                <Link
                  to="/tech-support"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-display font-semibold text-sm bg-[#B45309] text-white hover:bg-[#92400E] transition-colors shadow-sm w-full sm:w-auto"
                >
                  Open Tech Support Desk
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Accountability Banner */}
      <section className="gov-navy-mesh border-t border-[#1B5E3A] py-14 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center text-white">
          <p className="gov-eyebrow text-[#FCD34D] mb-2.5">
            Gram Swaraj &amp; Accountability
          </p>
          <h2 className="font-editorial text-2xl md:text-3xl font-semibold mb-3 tracking-tight">
            Built for self-reliance in{" "}
            <span className="italic text-[#FDE68A]">every village</span>
          </h2>
          <p className="text-stone-200/90 text-sm sm:text-base max-w-2xl mx-auto mb-7 leading-relaxed">
            FW3 strengthens the bond between rural farmers and local administration—making sure eligible welfare is claimed, emergency relief arrives on time, and village markets stay fair.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/about"
              className="font-display px-5 py-2.5 rounded-lg bg-white text-[#143627] font-semibold text-sm hover:bg-slate-50 transition-colors shadow-sm"
            >
              Read Our Mission Charter
            </Link>
            <Link
              to="/contact"
              className="font-display px-5 py-2.5 rounded-lg bg-[#D97706] text-white font-semibold text-sm hover:bg-[#B45309] transition-colors shadow-sm"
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
