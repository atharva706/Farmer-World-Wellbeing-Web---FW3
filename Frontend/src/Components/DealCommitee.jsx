import React, { useState, useEffect } from "react";
import {
  UsersIcon,
  HandRaisedIcon,
  ScaleIcon,
  CalendarDaysIcon,
  MegaphoneIcon,
  CheckCircleIcon,
  ClipboardDocumentListIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";
import Layout from "../Pages/Layout";

const fetchDealCommitteeData = async () => {
  await new Promise((r) => setTimeout(r, 400));
  return {
    villageName: "Shendurjane",
    stats: {
      activeListings: 24,
      tradesThisMonth: 11,
      registeredTraders: 87,
      haatuNextDate: "15 Jul 2026",
    },
    livestock: [
      { type: "Bulls & Oxen", count: 8, trend: "+3 this week" },
      { type: "Cows & Calves", count: 6, trend: "Stable supply" },
      { type: "Goats", count: 7, trend: "+1 listed today" },
      { type: "Poultry", count: 3, trend: "Verified lots" },
    ],
    currentCommittee: [
      {
        id: 101,
        name: "Pratap S. More",
        role: "Livestock Specialist",
        status: "Elected",
        initials: "PM",
      },
      {
        id: 102,
        name: "Sarika K. Bhosle",
        role: "Negotiation Lead",
        status: "Elected",
        initials: "SB",
      },
      {
        id: 103,
        name: "Dilip V. Raut",
        role: "Price Mediator",
        status: "Elected",
        initials: "DR",
      },
    ],
    election: {
      status: "Nomination Open",
      deadline: "2026-05-20",
      nominations: 5,
    },
  };
};

const DealCommitee = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [nominated, setNominated] = useState(false);

  useEffect(() => {
    fetchDealCommitteeData()
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load Deal Committee data.");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center min-h-[60vh] gap-3 text-blue-700">
          <svg className="animate-spin h-6 w-6" viewBox="0 0 24 24">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          <p className="font-semibold text-sm">Loading Deal Committee...</p>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="p-8 max-w-xl mx-auto mt-12 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-center">
          <p className="font-bold text-lg mb-1">Failed to Load</p>
          <p className="text-sm">{error}</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3 bg-teal-50 text-teal-700 border border-teal-200">
            <ScaleIcon className="w-4 h-4" />
            Livestock Oversight
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#0F2942] mb-2">
            Village Deal Committee
          </h1>
          <p className="text-base text-slate-600 max-w-xl">
            <span className="font-semibold text-blue-700">{data.villageName} Village</span>{" "}
            · Transparent livestock valuation, health verification, and scheduled Haat trading.
          </p>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-slate-50/90 border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Active Listings", val: data.stats.activeListings, Icon: ClipboardDocumentListIcon },
            { label: "Trades This Month", val: data.stats.tradesThisMonth, Icon: HandRaisedIcon },
            { label: "Registered Traders", val: data.stats.registeredTraders, Icon: UsersIcon },
            { label: "Next Scheduled Haat", val: data.stats.haatuNextDate, Icon: CalendarDaysIcon },
          ].map((stat) => {
            const StatIcon = stat.Icon;
            return (
              <div
                key={stat.label}
                className="rounded-xl bg-white border border-slate-200/80 p-4 flex items-center gap-3.5 shadow-2xs"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center flex-shrink-0">
                  <StatIcon className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-extrabold text-lg text-[#0F2942] leading-tight tabular-nums">
                    {stat.val}
                  </p>
                  <p className="text-xs font-medium text-slate-500">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Livestock Listings */}
        <div>
          <h2 className="font-bold text-xl text-[#0F2942] mb-4 flex items-center gap-2">
            <ScaleIcon className="h-5 w-5 text-blue-700" />
            Current Livestock Listings
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {data.livestock.map((l) => (
              <div
                key={l.type}
                className="rounded-2xl bg-white p-5 border border-slate-200/90 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-center justify-between mb-3">
                  <p className="font-semibold text-sm text-slate-700">{l.type}</p>
                  <ShieldCheckIcon className="w-4 h-4 text-emerald-600" />
                </div>
                <p className="text-3xl font-extrabold text-[#0F2942] tabular-nums mb-1">
                  {l.count}
                </p>
                <p className="text-xs font-medium text-emerald-700">{l.trend}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Trade Services */}
          <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm overflow-hidden">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200/80 flex items-center gap-2.5">
              <HandRaisedIcon className="h-5 w-5 text-blue-700" />
              <h2 className="font-bold text-base text-[#0F2942]">
                Trade Assistance Services
              </h2>
            </div>
            <div className="p-6 space-y-4">
              {[
                {
                  title: "Veterinary Health Certification",
                  desc: "Certified veterinary inspection completed prior to every finalized exchange.",
                },
                {
                  title: "Fair Price Mediation",
                  desc: "Committee valuation benchmarks protect farmers from below-market pricing.",
                },
                {
                  title: "Structured Haat Scheduling",
                  desc: "Monthly village trade fairs connecting verified buyers and sellers.",
                },
                {
                  title: "Mediated Negotiation",
                  desc: "Neutral farmer-to-farmer and farmer-to-trader transaction facilitation.",
                },
              ].map(({ title, desc }, i) => (
                <div key={title} className="flex items-start gap-3.5">
                  <span className="w-7 h-7 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-sm text-[#0F2942]">{title}</p>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Election Card */}
          <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm overflow-hidden">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <CalendarDaysIcon className="h-5 w-5 text-blue-700" />
                <h2 className="font-bold text-base text-[#0F2942]">
                  Committee Election
                </h2>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                {data.election.status}
              </span>
            </div>

            <div className="p-6">
              <div className="rounded-xl p-4 bg-slate-50 border border-slate-200/80 mb-5">
                <div className="flex items-center justify-between mb-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Nominations Received
                  </p>
                  <span className="text-2xl font-extrabold text-[#0F2942] tabular-nums">
                    {data.election.nominations}
                  </span>
                </div>
                <p className="text-sm text-slate-600">
                  Submission Deadline:{" "}
                  <span className="font-bold text-blue-700">
                    {data.election.deadline}
                  </span>
                </p>
              </div>

              <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                The Deal Committee is democratically elected by village farmers to uphold fair livestock valuation and market integrity.
              </p>

              {nominated ? (
                <div className="rounded-xl p-4 bg-emerald-50 border border-emerald-300 flex items-center gap-3">
                  <CheckCircleIcon className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                  <p className="text-sm font-semibold text-emerald-800">
                    Farmer nomination submitted successfully.
                  </p>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setNominated(true)}
                  className="w-full py-3 rounded-xl font-semibold text-sm bg-blue-700 text-white hover:bg-blue-800 shadow-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <MegaphoneIcon className="h-4 w-4" />
                  Nominate a Farmer
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Current Deal Committee */}
        <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm overflow-hidden">
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-200/80 flex items-center gap-2.5">
            <UsersIcon className="h-5 w-5 text-blue-700" />
            <h2 className="font-bold text-lg text-[#0F2942]">
              Current Deal Committee
            </h2>
          </div>
          <div className="divide-y divide-slate-100">
            {data.currentCommittee.map((m) => (
              <div
                key={m.id}
                className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50/70 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-800 border border-blue-200 flex items-center justify-center text-sm font-bold flex-shrink-0">
                  {m.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-[#0F2942]">{m.name}</p>
                  <p className="text-xs text-slate-500">{m.role}</p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {m.status}
                </span>
              </div>
            ))}
          </div>
          <div className="px-6 py-3 bg-slate-50 border-t border-slate-200/80">
            <p className="text-xs text-slate-500">
              The Deal Committee operates under the governance charter of the Village Market Committee.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default DealCommitee;
