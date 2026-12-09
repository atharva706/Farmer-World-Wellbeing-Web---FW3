import React from "react";
import { Link } from "react-router-dom";
import {
  BeakerIcon,
  BuildingLibraryIcon,
  ChartBarSquareIcon,
  ComputerDesktopIcon,
  ShieldExclamationIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";
import Layout from "./Layout";

const PILLARS = [
  {
    Icon: BeakerIcon,
    title: "Soil Testing",
    iconCls: "bg-[#EEF6F0] border-[#C3DEC9] text-[#1B5E3A]",
    desc: "Book field testing appointments and receive science-backed crop recommendations and rotation plans.",
  },
  {
    Icon: ShieldExclamationIcon,
    title: "Government Assistance",
    iconCls: "bg-rose-50 border-rose-200 text-rose-800",
    desc: "Rapid disaster reporting shares verified farmer records with local authorities for swift emergency relief.",
  },
  {
    Icon: BuildingLibraryIcon,
    title: "Assistance Dashboard",
    iconCls: "bg-sky-50 border-sky-200 text-sky-800",
    desc: "Access village-specific central and state welfare programs, file claims, and track verification progress.",
  },
  {
    Icon: ChartBarSquareIcon,
    title: "Market Committee (Hamibhav)",
    iconCls: "bg-[#FEF6E6] border-[#F6D79A] text-[#B45309]",
    desc: "Elected Village Market Committees uphold transparent pricing and protect farmer profit margins.",
  },
];

const CHARTER_SECTIONS = [
  {
    label: "01 · Soil Stewardship",
    title: "Science Reaching Every Farm Plot",
    text: "FW3 enables farmers to book in-field soil testing appointments directly through the portal. Certified agricultural officers visit the plot, measure soil pH and nutrient health, recommend suitable crops, and plan sustainable crop rotation before the sowing window begins.",
  },
  {
    label: "02 · Crisis Accountability",
    title: "Zero-Delay Disaster Coordination",
    text: "During floods, earthquakes, cyclones, or droughts, FW3 promptly dispatches verified farmer and land records to the State Disaster Cell, Tehsildar, Talathi, and Police Patil—ensuring emergency relief measures reach affected families without bureaucratic delays.",
  },
  {
    label: "03 · Market Democracy",
    title: "Hamibhav Through Elected Committees",
    text: "A defining pillar of FW3 is the Village Market Committee—a decentralized body of local village members elected directly on the platform and backed by Gram Panchayat funding. Its mandate is to guarantee 'Hamibhav' (fair profit pricing) for agricultural produce.",
  },
  {
    label: "04 · Community Adoption",
    title: "Temporary Youth Support Until Self-Reliance",
    text: "To ensure no elder or small farmer is left behind, FW3 establishes a transitional Local Tech Support Team of selected village youth. They guide neighbors through the portal and relay field feedback to engineering, phasing out once the village achieves independent proficiency.",
  },
];

const About = () => {
  return (
    <Layout>
      {/* Page Header */}
      <section className="gov-page-header py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="gov-eyebrow text-[#1B5E3A] mb-2">
            Mission Charter · FW3
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#143627] mb-3">
            Farmer World Wellbeing Web <span className="italic text-[#1B5E3A]">(FW3)</span>
          </h1>
          <p className="text-base text-[#4D5E53] leading-relaxed max-w-3xl">
            FW3 is a village-level digital governance and agricultural commons built to empower rural Indian farmers through reliable field services, transparent committees, and direct administrative accountability.
          </p>
        </div>
      </section>

      {/* Four Core Features */}
      <section className="py-12 border-b border-[#E3DED3]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-7 pb-4 border-b border-[#E3DED3]">
            <p className="gov-eyebrow text-[#1B5E3A] mb-1">
              Portal Architecture
            </p>
            <h2 className="font-editorial text-2xl font-semibold text-[#143627]">
              Four Core Features of FW3
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {PILLARS.map((pillar) => {
              const PillarIcon = pillar.Icon;
              return (
                <div
                  key={pillar.title}
                  className="gov-card p-6 hover:border-[#1B5E3A] transition-colors duration-150"
                >
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-4 ${pillar.iconCls}`}>
                    <PillarIcon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#143627] mb-1.5">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#4D5E53] leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Platform Utility Highlight Callout */}
          <div className="mt-6 gov-card p-6 border-l-4 border-l-[#B45309] bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#FEF6E6] border border-[#F6D79A] text-[#B45309] flex items-center justify-center flex-shrink-0">
                <ComputerDesktopIcon className="w-5 h-5" />
              </div>
              <div>
                <span className="gov-eyebrow text-[#92400E] block mb-0.5">
                  Platform Utility Highlight
                </span>
                <h3 className="font-display font-bold text-base text-[#143627]">
                  Village Tech Support &amp; Digital Onboarding
                </h3>
                <p className="text-sm text-[#4D5E53] mt-0.5 leading-relaxed">
                  A transitional local youth support utility that guides farmers through FW3 workflows and relays field feedback to our engineering team.
                </p>
              </div>
            </div>
            <Link
              to="/tech-support"
              className="flex-shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg font-display font-semibold text-xs bg-[#B45309] text-white hover:bg-[#92400E] transition-colors"
            >
              Visit Utility
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Operational Charter */}
      <section className="max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="gov-card overflow-hidden border-t-4 border-t-[#1B5E3A]">
          <div className="gov-panel-header px-7 py-4">
            <p className="gov-eyebrow text-[#1B5E3A] mb-0.5">
              Village Governance Charter
            </p>
            <h2 className="font-display text-xl font-bold text-[#143627]">
              How FW3 Works on the Ground
            </h2>
          </div>

          <div className="p-7">
            <div className="grid md:grid-cols-2 gap-6">
              {CHARTER_SECTIONS.map((sec) => (
                <div
                  key={sec.label}
                  className="rounded-xl bg-[#FAF8F3] border border-[#E3DED3] p-5"
                >
                  <p className="gov-eyebrow text-[#B45309] mb-1.5">{sec.label}</p>
                  <h3 className="font-display font-bold text-base text-[#143627] mb-2">
                    {sec.title}
                  </h3>
                  <p className="text-sm text-[#4D5E53] leading-relaxed">{sec.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 pt-5 border-t border-[#E3DED3] flex flex-wrap gap-3">
              <Link
                to="/soil-testing"
                className="inline-flex items-center gap-2 px-5 py-2.5 gov-btn-primary text-sm"
              >
                Book Soil Test
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 gov-btn-secondary text-sm"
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
