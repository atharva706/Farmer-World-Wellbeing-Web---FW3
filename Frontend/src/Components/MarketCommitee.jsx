import React, { useState, useEffect } from "react";
import {
  UsersIcon,
  CheckBadgeIcon,
  ChartBarSquareIcon,
  CalendarDaysIcon,
  ClipboardDocumentCheckIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import Layout from "../Pages/Layout";

const API_BASE_URL = import.meta.env.VITE_BACKEND_URI;
const MOCK_FARMER_ID = "FARM101";

const fetchCommitteeData = async (villageId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/committee-data/${villageId}`);
    if (!response.ok) throw new Error("Server error");
    return response.json();
  } catch {
    return {
      villageName: "Kumtha",
      stats: {
        totalFarmers: 342,
        votescast: 215,
        schemesActive: 4,
        lastElection: "Oct 2024",
      },
      currentCommittee: [
        {
          id: 1,
          name: "Suresh P. Mali",
          role: "Chairman",
          status: "Elected (2024-2026)",
          initials: "SM",
        },
        {
          id: 2,
          name: "Lata V. Patil",
          role: "Secretary",
          status: "Elected (2024-2026)",
          initials: "LP",
        },
        {
          id: 3,
          name: "Ramesh D. Kulkarni",
          role: "Member",
          status: "Elected (2024-2026)",
          initials: "RK",
        },
      ],
      election: {
        status: "Active",
        date: "2025-10-30",
        candidates: [
          {
            id: "CAND_A",
            name: "Anand M. Shinde",
            platform: "Water Management Focus",
            votes: 152,
          },
          {
            id: "CAND_B",
            name: "Priya K. Deshmukh",
            platform: "Crop Insurance Reform",
            votes: 198,
          },
          {
            id: "CAND_C",
            name: "Vijay R. Jadhav",
            platform: "Direct Market Access",
            votes: 105,
          },
        ],
      },
    };
  }
};

const postVote = async (candidateId, farmerId) => {
  const response = await fetch(`${API_BASE_URL}/cast-vote`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ candidateId, farmerId }),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || "Vote failed.");
  }
  return response.json();
};

const MarketCommitee = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isLoggedIn] = useState(true);
  const [hasVoted, setHasVoted] = useState(false);
  const [selected, setSelected] = useState(null);
  const [voteMsg, setVoteMsg] = useState(null);
  const [voteLoading, setVoteLoading] = useState(false);

  useEffect(() => {
    fetchCommitteeData("123")
      .then((d) => {
        setData(d);
        if (d.voters?.includes(MOCK_FARMER_ID)) setHasVoted(true);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load committee information.");
        setLoading(false);
      });
  }, []);

  const handleVote = async (e) => {
    e.preventDefault();
    if (!selected) {
      return setVoteMsg({ ok: false, text: "Please select a candidate first." });
    }
    setVoteLoading(true);
    setVoteMsg(null);
    try {
      const result = await postVote(selected.id, MOCK_FARMER_ID);
      setHasVoted(true);
      setVoteMsg({ ok: true, text: result.message });
      setData((prev) => ({
        ...prev,
        election: {
          ...prev.election,
          candidates: prev.election.candidates.map((c) =>
            c.id === selected.id ? { ...c, votes: result.newVoteCount } : c
          ),
        },
      }));
    } catch (err) {
      setVoteMsg({ ok: false, text: err.message });
    } finally {
      setVoteLoading(false);
    }
  };

  if (loading && !data) {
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
          <p className="font-semibold text-sm">Loading Market Committee Data...</p>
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

  const totalVotes = data.election.candidates.reduce((s, c) => s + c.votes, 0);

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3 bg-blue-50 text-blue-700 border border-blue-200">
            <ChartBarSquareIcon className="w-4 h-4" />
            Market Governance
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#0F2942] mb-2">
            Village Market Committee
          </h1>
          <p className="text-base text-slate-600 max-w-xl">
            <span className="font-semibold text-blue-700">{data.villageName} Village</span>{" "}
            · Democratic committee oversight ensuring fair produce pricing (Hamibhav).
          </p>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-slate-50/90 border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Registered Farmers", val: data.stats.totalFarmers, Icon: UserGroupIcon },
            { label: "Votes Cast", val: data.stats.votescast, Icon: CheckBadgeIcon },
            { label: "Active Schemes", val: data.stats.schemesActive, Icon: ClipboardDocumentCheckIcon },
            { label: "Last Election", val: data.stats.lastElection, Icon: CalendarDaysIcon },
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
        {/* Voting Section */}
        <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm overflow-hidden">
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2.5">
              <CheckBadgeIcon className="h-5 w-5 text-blue-700" />
              <h2 className="font-bold text-lg text-[#0F2942]">
                Election Voting Portal
              </h2>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
              {data.election.status}
            </div>
          </div>

          <div className="p-6 sm:p-7">
            {!isLoggedIn ? (
              <div className="rounded-xl p-5 bg-amber-50 border border-amber-200 text-amber-900">
                <p className="font-bold mb-1 text-sm">Voting Access Restricted</p>
                <p className="text-sm">
                  Please sign in as a registered farmer to participate in committee elections.
                </p>
              </div>
            ) : hasVoted ? (
              <div>
                <div className="flex items-center gap-2 mb-5 text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
                  <CheckBadgeIcon className="h-5 w-5 flex-shrink-0" />
                  <span className="font-bold text-sm">
                    Your vote has been recorded. Live tally below:
                  </span>
                </div>
                <div className="space-y-4">
                  {data.election.candidates.map((c) => {
                    const pct = totalVotes ? Math.round((c.votes / totalVotes) * 100) : 0;
                    return (
                      <div key={c.id}>
                        <div className="flex items-center justify-between mb-1.5 gap-2">
                          <div>
                            <span className="font-semibold text-sm text-[#0F2942]">
                              {c.name}
                            </span>
                            <span className="ml-2 text-xs text-slate-500">
                              {c.platform}
                            </span>
                          </div>
                          <span className="text-sm font-bold text-blue-700 tabular-nums">
                            {pct}%
                          </span>
                        </div>
                        <div className="h-2.5 rounded-full overflow-hidden bg-slate-100">
                          <div
                            className="h-full rounded-full bg-blue-700 transition-all duration-700"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <p className="text-xs text-slate-500 mt-1 tabular-nums">
                          {c.votes} votes
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <form onSubmit={handleVote}>
                {voteMsg && (
                  <div
                    className={`mb-4 rounded-xl px-4 py-3 text-sm font-medium border ${
                      voteMsg.ok
                        ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                        : "bg-red-50 border-red-200 text-red-800"
                    }`}
                  >
                    {voteMsg.text}
                  </div>
                )}
                <p className="text-sm text-slate-600 mb-4">
                  Select your preferred candidate for the{" "}
                  <span className="font-semibold text-slate-800">
                    {data.villageName} Market Committee
                  </span>
                  :
                </p>
                <div className="space-y-3 mb-6">
                  {data.election.candidates.map((c) => (
                    <label
                      key={c.id}
                      className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-150 ${
                        selected?.id === c.id
                          ? "border-blue-600 bg-blue-50/70 ring-2 ring-blue-600/20"
                          : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                          selected?.id === c.id
                            ? "border-blue-700 bg-blue-700"
                            : "border-slate-300 bg-white"
                        }`}
                      >
                        {selected?.id === c.id && (
                          <span className="w-2 h-2 rounded-full bg-white block" />
                        )}
                      </div>
                      <input
                        type="radio"
                        name="candidate"
                        value={c.id}
                        checked={selected?.id === c.id}
                        onChange={() => setSelected(c)}
                        className="sr-only"
                      />
                      <div>
                        <p className="font-bold text-sm text-[#0F2942]">{c.name}</p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Platform: {c.platform}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>
                <button
                  type="submit"
                  disabled={voteLoading || !selected}
                  className="w-full py-3 rounded-xl font-semibold text-sm bg-blue-700 text-white hover:bg-blue-800 shadow-sm transition-colors disabled:opacity-50"
                >
                  {voteLoading ? "Recording Vote..." : "Submit Official Vote"}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Committee Members */}
        <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm overflow-hidden">
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2.5">
              <UsersIcon className="h-5 w-5 text-blue-700" />
              <h2 className="font-bold text-lg text-[#0F2942]">
                Current Committee Members
              </h2>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <CalendarDaysIcon className="h-4 w-4" />
              <span>Term ends {data.election.date}</span>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {data.currentCommittee.map((m, i) => (
              <div
                key={m.id}
                className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50/70 transition-colors"
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                    i === 0
                      ? "bg-blue-100 text-blue-800 border border-blue-200"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {m.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-[#0F2942]">{m.name}</p>
                  <p className="text-xs text-slate-500">{m.role}</p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                  {m.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default MarketCommitee;
