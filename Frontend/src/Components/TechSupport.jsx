import React, { useState } from "react";
import {
  LightBulbIcon,
  AcademicCapIcon,
  ChatBubbleBottomCenterTextIcon,
  UserGroupIcon,
  PaperAirplaneIcon,
  CheckCircleIcon,
  ComputerDesktopIcon,
  ExclamationTriangleIcon,
  ClipboardDocumentListIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";
import Layout from "../Pages/Layout";

const API_BASE_URL = import.meta.env.VITE_BACKEND_URI;

const FEEDBACK_TYPES = [
  { value: "Adoption Feedback", desc: "How farmers are using the platform" },
  { value: "Technical Bug Report", desc: "Something is broken or not responding" },
  { value: "Content Clarification Request", desc: "Guidance or instructions needing clarity" },
  { value: "Feature Request from Villagers", desc: "New capabilities requested locally" },
];

const TEAM_STATS = [
  { label: "Active Volunteers", val: "12", Icon: UserGroupIcon },
  { label: "Farmers Onboarded", val: "184", Icon: AcademicCapIcon },
  { label: "Reports Filed", val: "37", Icon: ClipboardDocumentListIcon },
  { label: "Villages Covered", val: "4", Icon: MapPinIcon },
];

const TechSupport = () => {
  const [feedbackType, setFeedbackType] = useState(FEEDBACK_TYPES[0].value);
  const [feedbackDetails, setFeedbackDetails] = useState("");
  const [villageTeamMember, setVillageTeamMember] = useState("");
  const [submitStatus, setSubmitStatus] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  const clearStatus = () => {
    if (submitStatus === "success" || submitStatus === "error") {
      setSubmitStatus(null);
      setErrorMessage("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearStatus();
    if (!villageTeamMember.trim() || !feedbackDetails.trim()) {
      setSubmitStatus("error");
      setErrorMessage("Please fill in your Name/ID and the Details field.");
      return;
    }
    setSubmitStatus("loading");
    try {
      const res = await fetch(`${API_BASE_URL}/submit-tech-feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          feedbackType,
          feedbackDetails,
          villageTeamMember,
          villageName: "Shendurjane",
        }),
      });
      if (!res.ok) {
        let msg = `Server Error (${res.status}).`;
        try {
          const d = await res.json();
          msg = d.message || msg;
        } catch {
          // ignore parse errors
        }
        throw new Error(msg);
      }
      setSubmitStatus("success");
      setFeedbackDetails("");
      setVillageTeamMember("");
    } catch (err) {
      setSubmitStatus("error");
      setErrorMessage(err.message);
    }
  };

  const inputCls =
    "w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600";
  const labelCls =
    "block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5";

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3 bg-indigo-50 text-indigo-700 border border-indigo-200">
            <ComputerDesktopIcon className="w-4 h-4" />
            Tech Support &amp; Adoption
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#0F2942] mb-2">
            Village Tech Adoption Team
          </h1>
          <p className="text-base text-slate-600 max-w-xl">
            Village youth volunteers guide farmers through FW3 services and relay structured field feedback to the central engineering team.
          </p>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-slate-50/90 border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {TEAM_STATS.map((stat) => {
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

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-6">
            <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm overflow-hidden">
              <div className="px-6 py-4 bg-slate-50 border-b border-slate-200/80 flex items-center gap-2.5">
                <UserGroupIcon className="h-5 w-5 text-blue-700" />
                <h2 className="font-bold text-lg text-[#0F2942]">
                  Mission &amp; Mandate
                </h2>
              </div>
              <div className="p-6 space-y-4">
                <p className="text-sm text-slate-600">
                  This transitional support team of trained village youth carries two primary responsibilities:
                </p>
                <div className="space-y-3">
                  {[
                    {
                      Icon: AcademicCapIcon,
                      title: "Education & Onboarding",
                      desc: "Guide farmers and village elders through every FW3 workflow in person.",
                    },
                    {
                      Icon: ChatBubbleBottomCenterTextIcon,
                      title: "Structured Feedback Channel",
                      desc: "Document usability hurdles, bug reports, and local feature needs for central review.",
                    },
                  ].map((item) => {
                    const ItemIcon = item.Icon;
                    return (
                      <div
                        key={item.title}
                        className="rounded-xl p-4 bg-blue-50/60 border border-blue-100 flex items-start gap-3"
                      >
                        <ItemIcon className="h-5 w-5 mt-0.5 flex-shrink-0 text-blue-700" />
                        <div>
                          <p className="font-bold text-sm text-[#0F2942]">{item.title}</p>
                          <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-xl p-4 bg-amber-50 border border-amber-200 flex items-start gap-3">
                  <ExclamationTriangleIcon className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-amber-800 mb-0.5">
                      Sunset Policy
                    </p>
                    <p className="text-xs text-amber-900/90 leading-relaxed">
                      This team is <strong>temporary</strong>. Once the village community achieves independent proficiency with FW3, the team dissolves to keep governance lean.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-4">
                Operational Process
              </p>
              <ol className="space-y-3.5">
                {[
                  "Youth volunteers selected transparently from the village",
                  "Hands-on onboarding sessions conducted with farmers",
                  "Field observations logged and categorized",
                  "Reports transmitted directly to the central FW3 tech team",
                  "Platform refinements deployed back to the community",
                ].map((text, i) => (
                  <li key={text} className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-sm text-slate-600">{text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right Column: Feedback Form */}
          <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm overflow-hidden h-fit">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200/80">
              <div className="flex items-center gap-2.5">
                <LightBulbIcon className="h-5 w-5 text-blue-700" />
                <h2 className="font-bold text-lg text-[#0F2942]">
                  Submit a Field Report
                </h2>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Authorized for Village Tech Adoption Team volunteers
              </p>
            </div>

            <div className="p-6">
              {submitStatus === "success" && (
                <div className="mb-5 rounded-xl p-4 bg-emerald-50 border border-emerald-300 flex items-start gap-3">
                  <CheckCircleIcon className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-sm text-emerald-900">
                      Report Dispatched
                    </p>
                    <p className="text-xs text-emerald-800 mt-0.5">
                      The central FW3 engineering team has been notified and will review your report shortly.
                    </p>
                  </div>
                </div>
              )}

              {submitStatus === "error" && (
                <div className="mb-5 rounded-xl p-4 bg-red-50 border border-red-200 text-red-800 text-sm">
                  <strong>Submission Error:</strong>{" "}
                  {errorMessage || "Something went wrong. Please try again."}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className={labelCls}>Your Name / Volunteer ID *</label>
                  <input
                    type="text"
                    value={villageTeamMember}
                    onChange={(e) => {
                      setVillageTeamMember(e.target.value);
                      clearStatus();
                    }}
                    placeholder="e.g., Sunil Varma (Vol-045)"
                    required
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className={labelCls}>Report Category *</label>
                  <div className="space-y-2">
                    {FEEDBACK_TYPES.map(({ value, desc }) => (
                      <label
                        key={value}
                        className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all duration-150 ${
                          feedbackType === value
                            ? "border-blue-600 bg-blue-50/70 ring-2 ring-blue-600/20"
                            : "border-slate-200 hover:border-slate-300 bg-white"
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                            feedbackType === value
                              ? "border-blue-700 bg-blue-700"
                              : "border-slate-300"
                          }`}
                        >
                          {feedbackType === value && (
                            <span className="w-1.5 h-1.5 rounded-full bg-white block" />
                          )}
                        </div>
                        <input
                          type="radio"
                          name="feedbackType"
                          value={value}
                          checked={feedbackType === value}
                          onChange={() => {
                            setFeedbackType(value);
                            clearStatus();
                          }}
                          className="sr-only"
                        />
                        <div>
                          <p className="text-sm font-semibold text-[#0F2942] leading-tight">
                            {value}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Details &amp; Observations *</label>
                  <textarea
                    rows="4"
                    value={feedbackDetails}
                    onChange={(e) => {
                      setFeedbackDetails(e.target.value);
                      clearStatus();
                    }}
                    placeholder="Describe the observed issue, adoption challenge, or villager suggestion..."
                    required
                    className={inputCls}
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitStatus === "loading"}
                  className="w-full py-3 rounded-xl font-semibold text-sm bg-blue-700 text-white hover:bg-blue-800 shadow-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
                >
                  {submitStatus === "loading" ? (
                    "Sending Report..."
                  ) : (
                    <>
                      <span>Send Report to FW3 Team</span>
                      <PaperAirplaneIcon className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default TechSupport;
