import React from "react";
import { Link } from "react-router-dom";
import {
  BeakerIcon,
  BuildingLibraryIcon,
  ChartBarSquareIcon,
  ScaleIcon,
  ComputerDesktopIcon,
  ShieldExclamationIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";
import Layout from "./Layout";

const PILLARS = [
  {
    Icon: BeakerIcon,
    title: "Soil Health",
    desc: "Book field testing appointments and receive science-backed crop recommendations and rotation plans.",
  },
  {
    Icon: BuildingLibraryIcon,
    title: "Government Schemes",
    desc: "Access village-specific central and state welfare programs so no eligible farmer misses financial support.",
  },
  {
    Icon: ChartBarSquareIcon,
    title: "Fair Pricing (Hamibhav)",
    desc: "Elected Village Market Committees uphold transparent pricing and protect farmer profit margins.",
  },
  {
    Icon: ScaleIcon,
    title: "Livestock Trade",
    desc: "Deal Committees oversee health-certified, mediated cattle, goat, and poultry exchanges.",
  },
  {
    Icon: ComputerDesktopIcon,
    title: "Digital Literacy",
    desc: "Local village youth volunteers guide onboarding and relay real-world usability feedback.",
  },
  {
    Icon: ShieldExclamationIcon,
    title: "Emergency Relief",
    desc: "Rapid disaster reporting shares verified farmer records with local authorities for swift relief.",
  },
];

const About = () => {
  return (
    <Layout>
      {/* Page Header */}
      <section className="bg-white border-b border-[#D6DFE9] py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#194B8A] mb-2">
            About the Initiative
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2447] mb-3">
            Farmer World Wellbeing Web (FW3)
          </h1>
          <p className="text-base text-slate-600 leading-relaxed max-w-3xl">
            FW3 is a village-level digital governance and agricultural portal designed to empower rural Indian farmers through reliable services, transparent committees, and direct administrative connectivity.
          </p>
        </div>
      </section>

      {/* Six Pillars */}
      <section className="py-12 border-b border-[#D6DFE9]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-7 pb-4 border-b border-[#D6DFE9]">
            <p className="text-xs font-bold uppercase tracking-widest text-[#194B8A] mb-1">
              Portal Architecture
            </p>
            <h2 className="text-2xl font-bold text-[#0B2447]">
              Six Pillars of FW3
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PILLARS.map((pillar) => {
              const PillarIcon = pillar.Icon;
              return (
                <div
                  key={pillar.title}
                  className="gov-card p-6"
                >
                  <div className="w-10 h-10 rounded-md bg-[#EDF3FA] border border-[#C7D8ED] text-[#194B8A] flex items-center justify-center mb-4">
                    <PillarIcon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-[#0B2447] mb-1.5">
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
      <section className="max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="gov-card overflow-hidden">
          <div className="gov-panel-header px-7 py-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#194B8A] mb-0.5">
              Operational Framework
            </p>
            <h2 className="text-xl font-bold text-[#0B2447]">
              Our Mission in Detail
            </h2>
          </div>

          <div className="p-7 space-y-5 text-slate-700 leading-relaxed text-sm sm:text-base">
            <p>
              The platform enables farmers to book appointments for soil testing, where certified officers analyze soil health, recommend suitable crops, and suggest crop rotation practices for long-term sustainability. During times of crisis such as floods, earthquakes, or cyclones, FW3 plays a critical role by promptly sharing farmers&apos; verified details with the State Government, Tehsildar, Talathi, and Police Patil, ensuring that relief measures are processed swiftly.
            </p>
            <p>
              A defining pillar of FW3 is the Village Market Committee — a decentralized body made up of local village members elected directly through the platform. Supported by Panchayat funding, the committee works to guarantee{" "}
              <span className="font-semibold text-[#0B2447]">
                &ldquo;Hamibhav&rdquo; (fair profit pricing)
              </span>{" "}
              for agricultural produce. Complementing this, a Deal Committee operates within the market system to oversee transparent livestock exchanges including cattle, goats, and poultry.
            </p>
            <p>
              To ensure smooth community adoption, FW3 establishes a temporary Local Tech Support Team composed of selected village youth. This team helps villagers navigate the platform and relays practical feedback to the central engineering team. Once community proficiency is achieved, the support team phases out, leaving behind a self-reliant, digitally empowered village.
            </p>

            <div className="pt-5 border-t border-slate-200 flex flex-wrap gap-3">
              <Link
                to="/soil-testing"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#194B8A] text-white text-sm font-semibold hover:bg-[#12386B] transition-colors"
              >
                Book Soil Test
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-white border border-[#CBD5E1] text-[#0B2447] text-sm font-semibold hover:bg-slate-50 transition-colors"
              >
                Official Gov Directory
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
