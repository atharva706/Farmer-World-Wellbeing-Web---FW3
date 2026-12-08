import React from "react";
import {
  BuildingOffice2Icon,
  BanknotesIcon,
  ClipboardDocumentCheckIcon,
  BeakerIcon,
  CurrencyRupeeIcon,
  ArrowTopRightOnSquareIcon,
} from "@heroicons/react/24/outline";
import Layout from "./Layout";

const CONTACTS = [
  {
    Icon: BuildingOffice2Icon,
    badge: "Central Portal",
    name: "Ministry of Agriculture & Farmers Welfare",
    website: "https://agricoop.nic.in/",
    domain: "agricoop.nic.in",
    desc: "Central government portal for national agricultural policies, advisories, and farmer welfare initiatives.",
  },
  {
    Icon: BanknotesIcon,
    badge: "Rural Finance",
    name: "NABARD",
    website: "https://www.nabard.org/",
    domain: "nabard.org",
    desc: "National Bank for Agriculture and Rural Development — institutional credit and rural infrastructure support.",
  },
  {
    Icon: ClipboardDocumentCheckIcon,
    badge: "State Portal",
    name: "State Agriculture Department",
    website: "https://www.mahaagri.gov.in/",
    domain: "mahaagri.gov.in",
    desc: "Maharashtra state agriculture department portal for regional scheme registration and subsidies.",
  },
  {
    Icon: BeakerIcon,
    badge: "Research & Training",
    name: "Krishi Vigyan Kendra (KVK)",
    website: "https://www.kvk.icar.gov.in/",
    domain: "kvk.icar.gov.in",
    desc: "District farm science centres offering hands-on training, seed distribution, and soil diagnostics.",
  },
  {
    Icon: CurrencyRupeeIcon,
    badge: "Direct Benefit",
    name: "PM-Kisan Scheme Portal",
    website: "https://www.pmkisan.gov.in/",
    domain: "pmkisan.gov.in",
    desc: "Verify beneficiary status and track ₹6,000/year direct income support installments.",
  },
];

const Contact = () => {
  return (
    <Layout>
      {/* Page Header */}
      <section className="gov-page-header py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="gov-eyebrow text-[#194B8A] mb-2">
            Verified Government Resources
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B2447] mb-2">
            Official Agricultural Portals
          </h1>
          <p className="text-base text-slate-600 max-w-2xl">
            Direct links to verified central and state government portals for financial aid, crop advisories, and scheme registration.
          </p>
        </div>
      </section>

      {/* Resource Directory Grid */}
      <section className="max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CONTACTS.map((contact) => {
            const ContactIcon = contact.Icon;
            return (
              <a
                key={contact.name}
                href={contact.website}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col p-6 gov-card-interactive"
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#EDF3FA] border border-[#C7D8ED] text-[#194B8A] flex items-center justify-center flex-shrink-0 group-hover:bg-[#194B8A] group-hover:text-white group-hover:border-[#194B8A] transition-colors">
                    <ContactIcon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-600">
                    {contact.badge}
                  </span>
                </div>

                <h3 className="font-display font-bold text-base text-[#0B2447] group-hover:text-[#194B8A] transition-colors mb-2">
                  {contact.name}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-5 flex-1">
                  {contact.desc}
                </p>

                <div className="pt-3.5 border-t border-slate-200/80 flex items-center justify-between font-mono text-xs font-semibold text-[#194B8A]">
                  <span className="truncate">{contact.domain}</span>
                  <ArrowTopRightOnSquareIcon className="w-4 h-4 flex-shrink-0 ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </a>
            );
          })}
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
