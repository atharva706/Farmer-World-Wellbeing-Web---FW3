import React, { useState, useEffect } from "react";
import {
  UsersIcon,
  CheckBadgeIcon,
  CalendarDaysIcon,
  ClipboardDocumentCheckIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import Layout from "./Layout";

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
        <div className="flex justify-center items-center min-h-[60vh] gap-3 text-[#194B8A]">
          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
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
        <div className="p-8 max-w-xl mx-auto mt-12 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-center">
          <p className="font-bold text-lg mb-1">Failed to Load</p>
          <p className="text-sm">{error}</p>
        </div>
      </Layout>
    );
  }

  const totalVotes = data.election.candidates.reduce((s, c) => s + c.votes, 0);

  return (
    <Layout>
      {/* Page Header */}
      <section className="gov-page-header">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <p className="gov-eyebrow text-[#194B8A] mb-2">
            Market Governance
          </p>
          <h1 className="font-editorial text-3xl md:text-4xl font-semibold text-[#0B2447] mb-2">
            Village Market Committee
          </h1>
          <p className="text-base text-slate-600 max-w-xl">
            <span className="font-semibold text-[#194B8A]">{data.villageName} Village</span>{" "}
            · Democratic committee oversight ensuring fair produce pricing (Hamibhav).
          </p>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-[#F8FAFC] border-b border-[#D6DFE9]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 md:grid-cols-4 gap-4">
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
                className="gov-card p-4 flex items-center gap-3.5"
              >
                <div className="w-10 h-10 rounded-lg bg-[#EDF3FA] border border-[#C7D8ED] text-[#194B8A] flex items-center justify-center flex-shrink-0">
                  <StatIcon className="w-5 h-5" />
                </div>
                <div>
                  <p className="gov-stat-value font-bold text-lg text-[#0B2447] leading-tight">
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
        <div className="gov-card overflow-hidden">
          <div className="gov-panel-header px-6 py-4 flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2.5">
              <CheckBadgeIcon className="h-5 w-5 text-[#194B8A]" />
              <h2 className="font-bold text-lg text-[#0B2447]">
                Election Voting Portal
              </h2>
            </div>
            <div className="font-mono inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F0FDF4] text-[#166534] border border-[#BBF7D0]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#166534] inline-block" />
              {data.election.status}
            </div>
          </div>

          <div className="p-6 sm:p-7">
            {!isLoggedIn ? (
              <div className="rounded-md p-5 bg-[#FFFBEB] border border-[#FDE68A] text-[#92400E]">
                <p className="font-bold mb-1 text-sm">Voting Access Restricted</p>
                <p className="text-sm">
                  Please sign in as a registered farmer to participate in committee elections.
                </p>
              </div>
            ) : hasVoted ? (
              <div>
                <div className="flex items-center gap-2 mb-5 text-[#166534] bg-[#F0FDF4] border border-[#BBF7D0] rounded-md px-4 py-3">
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
                            <span className="font-semibold text-sm text-[#0B2447]">
                              {c.name}
                            </span>
                            <span className="ml-2 text-xs text-slate-500">
                              {c.platform}
                            </span>
                          </div>
                          <span className="font-mono text-sm font-bold text-[#194B8A] tabular-nums">
                            {pct}%
                          </span>
                        </div>
                        <div className="h-2.5 rounded-full overflow-hidden bg-slate-100 border border-slate-200">
                          <div
                            className="h-full rounded-full bg-[#194B8A] transition-all duration-700"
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
                    className={`mb-4 rounded-md px-4 py-3 text-sm font-medium border ${
                      voteMsg.ok
                        ? "bg-[#F0FDF4] border-[#BBF7D0] text-[#166534]"
                        : "bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]"
                    }`}
                  >
                    {voteMsg.text}
                  </div>
                )}
                <p className="text-sm text-slate-600 mb-4">
                  Select your preferred candidate for the{" "}
                  <span className="font-semibold text-[#0B2447]">
                    {data.villageName} Market Committee
                  </span>
                  :
                </p>
                <div className="space-y-3 mb-6">
                  {data.election.candidates.map((c) => (
                    <label
                      key={c.id}
                      className={`flex items-center gap-4 p-4 rounded-md border cursor-pointer transition-all duration-150 ${
                        selected?.id === c.id
                          ? "border-[#194B8A] bg-[#EDF3FA] ring-1 ring-[#194B8A]"
                          : "border-[#D6DFE9] hover:border-slate-400 hover:bg-slate-50"
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                          selected?.id === c.id
                            ? "border-[#194B8A] bg-[#194B8A]"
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
                        <p className="font-bold text-sm text-[#0B2447]">{c.name}</p>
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
                  className="w-full py-3 gov-btn-primary text-sm disabled:opacity-50 cursor-pointer"
                >
                  {voteLoading ? "Recording Vote..." : "Submit Official Vote"}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Committee Members */}
        <div className="gov-card overflow-hidden">
          <div className="gov-panel-header px-6 py-4 flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2.5">
              <UsersIcon className="h-5 w-5 text-[#194B8A]" />
              <h2 className="font-bold text-lg text-[#0B2447]">
                Current Committee Members
              </h2>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <CalendarDaysIcon className="h-4 w-4" />
              <span>Term ends {data.election.date}</span>
            </div>
          </div>

          <div className="divide-y divide-slate-200/80">
            {data.currentCommittee.map((m, i) => (
              <div
                key={m.id}
                className="flex items-center gap-4 px-6 py-4 hover:bg-[#F8FAFC] transition-colors"
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                    i === 0
                      ? "bg-[#EDF3FA] text-[#194B8A] border border-[#C7D8ED]"
                      : "bg-slate-100 text-slate-700 border border-slate-200"
                  }`}
                >
                  {m.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-[#0B2447]">{m.name}</p>
                  <p className="text-xs text-slate-500">{m.role}</p>
                </div>
                <span className="font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-600">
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
