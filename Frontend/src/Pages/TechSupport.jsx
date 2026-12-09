import React, { useState } from "react";
import {
  LightBulbIcon,
  AcademicCapIcon,
  ChatBubbleBottomCenterTextIcon,
  UserGroupIcon,
  PaperAirplaneIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ClipboardDocumentListIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";
import Layout from "./Layout";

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

  return (
    <Layout>
      {/* Page Header */}
      <section className="gov-page-header">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <p className="gov-eyebrow text-[#B45309] mb-2">
            Platform Utility · Digital Onboarding
          </p>
          <h1 className="font-editorial text-3xl md:text-4xl font-semibold text-[#143627] mb-2">
            Village Tech Adoption Team
          </h1>
          <p className="text-base text-[#4D5E53] max-w-xl">
            Village youth volunteers guide farmers through FW3 services and relay structured field feedback to the central engineering team.
          </p>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-[#F2EFE7] border-b border-[#E3DED3]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 md:grid-cols-4 gap-4">
          {TEAM_STATS.map((stat, idx) => {
            const StatIcon = stat.Icon;
            const iconThemes = [
              "bg-[#FEF6E6] border-[#F6D79A] text-[#B45309]",
              "bg-[#EEF6F0] border-[#C3DEC9] text-[#1B5E3A]",
              "bg-sky-50 border-sky-200 text-sky-800",
              "bg-stone-100 border-stone-300 text-[#143627]",
            ];
            return (
              <div
                key={stat.label}
                className="gov-card p-4 flex items-center gap-3.5"
              >
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0 ${iconThemes[idx % iconThemes.length]}`}>
                  <StatIcon className="w-5 h-5" />
                </div>
                <div>
                  <p className="gov-stat-value font-bold text-lg text-[#143627] leading-tight">
                    {stat.val}
                  </p>
                  <p className="text-xs font-medium text-[#5A6B60]">{stat.label}</p>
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
            <div className="gov-card overflow-hidden">
              <div className="gov-panel-header px-6 py-4 flex items-center gap-2.5">
                <UserGroupIcon className="h-5 w-5 text-[#B45309]" />
                <h2 className="font-bold text-lg text-[#143627]">
                  Mission &amp; Mandate
                </h2>
              </div>
              <div className="p-6 space-y-4">
                <p className="text-sm text-[#4D5E53]">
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
                        className="rounded-xl p-4 bg-[#EEF6F0]/80 border border-[#C3DEC9] flex items-start gap-3"
                      >
                        <ItemIcon className="h-5 w-5 mt-0.5 flex-shrink-0 text-[#1B5E3A]" />
                        <div>
                          <p className="font-bold text-sm text-[#143627]">{item.title}</p>
                          <p className="text-xs text-[#4D5E53] mt-0.5 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-md p-4 bg-[#FFFBEB] border border-[#FDE68A] flex items-start gap-3">
                  <ExclamationTriangleIcon className="w-5 h-5 text-[#92400E] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-[#92400E] mb-0.5">
                      Sunset Policy
                    </p>
                    <p className="text-xs text-[#92400E] leading-relaxed">
                      This team is <strong>temporary</strong>. Once the village community achieves independent proficiency with FW3, the team dissolves to keep governance lean.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="gov-card p-6">
              <p className="gov-eyebrow text-[#15803D] mb-4 pb-2 border-b border-[#E2E8E2]">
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
                    <span className="font-mono w-7 h-7 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#15803D] flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-sm text-[#4A5D52]">{text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right Column: Feedback Form */}
          <div className="gov-card overflow-hidden h-fit border-t-4 border-t-[#15803D]">
            <div className="gov-panel-header px-6 py-4">
              <div className="flex items-center gap-2.5">
                <LightBulbIcon className="h-5 w-5 text-[#D97706]" />
                <h2 className="font-bold text-lg text-[#0F3D2E]">
                  Submit a Field Report
                </h2>
              </div>
              <p className="text-xs text-[#5A6D62] mt-1">
                Authorized for Village Tech Adoption Team volunteers
              </p>
            </div>

            <div className="p-6">
              {submitStatus === "success" && (
                <div className="mb-5 rounded-md p-4 bg-[#F0FDF4] border border-[#BBF7D0] flex items-start gap-3">
                  <CheckCircleIcon className="h-5 w-5 text-[#166534] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-sm text-[#166534]">
                      Report Dispatched
                    </p>
                    <p className="text-xs text-[#166534] mt-0.5">
                      The central FW3 engineering team has been notified and will review your report shortly.
                    </p>
                  </div>
                </div>
              )}

              {submitStatus === "error" && (
                <div className="mb-5 rounded-md p-4 bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-sm">
                  <strong>Submission Error:</strong>{" "}
                  {errorMessage || "Something went wrong. Please try again."}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="gov-label">Your Name / Volunteer ID *</label>
                  <input
                    type="text"
                    value={villageTeamMember}
                    onChange={(e) => {
                      setVillageTeamMember(e.target.value);
                      clearStatus();
                    }}
                    placeholder="e.g., Sunil Varma (Vol-045)"
                    required
                    className="gov-input"
                  />
                </div>

                <div>
                  <label className="gov-label">Report Category *</label>
                  <div className="space-y-2">
                    {FEEDBACK_TYPES.map(({ value, desc }) => (
                      <label
                        key={value}
                        className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all duration-150 ${
                          feedbackType === value
                            ? "border-[#15803D] bg-[#ECFDF5] ring-1 ring-[#15803D]"
                            : "border-[#DCE4DC] hover:border-[#8CA396] bg-white"
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                            feedbackType === value
                              ? "border-[#15803D] bg-[#15803D]"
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
                          <p className="text-sm font-semibold text-[#0F3D2E] leading-tight">
                            {value}
                          </p>
                          <p className="text-xs text-[#5A6D62] mt-0.5">{desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="gov-label">Details &amp; Observations *</label>
                  <textarea
                    rows="4"
                    value={feedbackDetails}
                    onChange={(e) => {
                      setFeedbackDetails(e.target.value);
                      clearStatus();
                    }}
                    placeholder="Describe the observed issue, adoption challenge, or villager suggestion..."
                    required
                    className="gov-input"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitStatus === "loading"}
                  className="w-full py-3 gov-btn-primary text-sm flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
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
