import React from "react";
import {
  BuildingOffice2Icon,
  BanknotesIcon,
  ClipboardDocumentCheckIcon,
  BeakerIcon,
  CurrencyRupeeIcon,
  ArrowTopRightOnSquareIcon,
  ShieldCheckIcon,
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
      {/* Hero */}
      <section className="bg-white border-b border-slate-200/80 py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-4 bg-blue-50 text-blue-800 border border-blue-200">
            <ShieldCheckIcon className="w-4 h-4 text-blue-700" />
            Verified Government Resources
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F2942] mb-3">
            Official Agricultural Portals
          </h1>
          <p className="text-base text-slate-600">
            Direct links to verified central and state portals for financial aid, crop advisories, and scheme registration.
          </p>
        </div>
      </section>

      {/* Resource Directory Grid */}
      <section className="max-w-5xl mx-auto w-full px-4 sm:px-6 py-12">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CONTACTS.map((contact) => {
            const ContactIcon = contact.Icon;
            return (
              <a
                key={contact.name}
                href={contact.website}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-200/80 text-blue-700 flex items-center justify-center flex-shrink-0">
                    <ContactIcon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                    {contact.badge}
                  </span>
                </div>

                <h3 className="font-bold text-base text-[#0F2942] group-hover:text-blue-700 transition-colors mb-2">
                  {contact.name}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-5 flex-1">
                  {contact.desc}
                </p>

                <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-700">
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
