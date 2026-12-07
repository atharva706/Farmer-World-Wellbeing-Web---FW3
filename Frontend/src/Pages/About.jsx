import React from "react";
import { Link } from "react-router-dom";
import {
  BeakerIcon,
  BuildingLibraryIcon,
  ChartBarSquareIcon,
  ScaleIcon,
  ComputerDesktopIcon,
  ShieldExclamationIcon,
  CheckBadgeIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";
import Layout from "./Layout";

const PILLARS = [
  {
    Icon: BeakerIcon,
    style: "bg-emerald-50 text-emerald-700 border-emerald-200",
    title: "Soil Health",
    desc: "Book field testing appointments and receive science-backed crop recommendations and rotation plans.",
  },
  {
    Icon: BuildingLibraryIcon,
    style: "bg-blue-50 text-blue-700 border-blue-200",
    title: "Government Schemes",
    desc: "Access village-specific central and state welfare programs so no eligible farmer misses financial support.",
  },
  {
    Icon: ChartBarSquareIcon,
    style: "bg-amber-50 text-amber-700 border-amber-200",
    title: "Fair Pricing (Hamibhav)",
    desc: "Elected Village Market Committees uphold transparent pricing and protect farmer profit margins.",
  },
  {
    Icon: ScaleIcon,
    style: "bg-teal-50 text-teal-700 border-teal-200",
    title: "Livestock Trade",
    desc: "Deal Committees oversee health-certified, mediated cattle, goat, and poultry exchanges.",
  },
  {
    Icon: ComputerDesktopIcon,
    style: "bg-indigo-50 text-indigo-700 border-indigo-200",
    title: "Digital Literacy",
    desc: "Local village youth volunteers guide onboarding and relay real-world usability feedback.",
  },
  {
    Icon: ShieldExclamationIcon,
    style: "bg-rose-50 text-rose-700 border-rose-200",
    title: "Emergency Relief",
    desc: "Rapid disaster reporting shares verified farmer records with local authorities for swift relief.",
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-white border-b border-slate-200/80 py-14 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-5 bg-blue-50 text-blue-800 border border-blue-200">
            <CheckBadgeIcon className="w-4 h-4 text-blue-700" />
            About FW3
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0F2942] mb-5">
            Farmer World Wellbeing Web
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            FW3 is a village-level digital governance and agricultural portal designed to empower rural Indian farmers through reliable services, transparent committees, and direct administrative connectivity.
          </p>
        </div>
      </section>

      {/* Six Pillars */}
      <section className="py-14 border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700 mb-1.5">
              Architecture
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2942]">
              Six Pillars of FW3
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PILLARS.map((pillar) => {
              const PillarIcon = pillar.Icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl bg-white p-6 border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow duration-200"
                >
                  <div
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-4 ${pillar.style}`}
                  >
                    <PillarIcon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-[#0F2942] mb-1.5">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Mission */}
      <section className="max-w-4xl mx-auto w-full px-4 sm:px-6 py-14">
        <div className="rounded-2xl bg-white p-7 sm:p-10 border border-slate-200/90 shadow-sm space-y-5 text-slate-700 leading-relaxed text-base">
          <div className="border-b border-slate-100 pb-4">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700 mb-1">
              How It Works
            </p>
            <h2 className="text-2xl font-extrabold text-[#0F2942]">
              Our Mission in Detail
            </h2>
          </div>

          <p>
            The platform enables farmers to book appointments for soil testing, where certified officers analyze soil health, recommend suitable crops, and suggest crop rotation practices for long-term sustainability. During times of crisis such as floods, earthquakes, or cyclones, FW3 plays a critical role by promptly sharing farmers&apos; verified details with the State Government, Tehsildar, Talathi, and Police Patil, ensuring that relief measures are processed swiftly.
          </p>
          <p>
            A defining pillar of FW3 is the Village Market Committee — a decentralized body made up of local village members elected directly through the platform. Supported by Panchayat funding, the committee works to guarantee{" "}
            <span className="font-semibold text-[#0F2942]">
              &ldquo;Hamibhav&rdquo; (fair profit pricing)
            </span>{" "}
            for agricultural produce. Complementing this, a Deal Committee operates within the market system to oversee transparent livestock exchanges including cattle, goats, and poultry.
          </p>
          <p>
            To ensure smooth community adoption, FW3 establishes a temporary Local Tech Support Team composed of selected village youth. This team helps villagers navigate the platform and relays practical feedback to the central engineering team. Once community proficiency is achieved, the support team phases out, leaving behind a self-reliant, digitally empowered village.
          </p>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-3">
            <Link
              to="/soil-testing"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors"
            >
              Book Soil Test
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 text-slate-800 text-sm font-semibold hover:bg-slate-200 transition-colors"
            >
              Official Portals
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
