import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CheckCircleIcon,
  XCircleIcon,
  ArrowRightIcon,
  ShieldExclamationIcon,
  BuildingLibraryIcon,
  PhoneIcon,
  BellAlertIcon,
} from "@heroicons/react/24/outline";
import Layout from "../Pages/Layout";

const DISASTER_TYPES = ["Flood", "Earthquake", "Tsunami", "Cyclone", "Drought", "Fire"];

const SEVERITIES = [
  { value: "Low", activeCls: "bg-emerald-50 text-emerald-800 border-emerald-500 ring-2 ring-emerald-500/20" },
  { value: "Medium", activeCls: "bg-amber-50 text-amber-800 border-amber-500 ring-2 ring-amber-500/20" },
  { value: "High", activeCls: "bg-orange-50 text-orange-800 border-orange-500 ring-2 ring-orange-500/20" },
  { value: "Critical", activeCls: "bg-red-50 text-red-800 border-red-600 ring-2 ring-red-600/20" },
];

const GovAssistance = () => {
  const navigate = useNavigate();

  const [village, setVillage] = useState("");
  const [disasterType, setDisasterType] = useState("");
  const [severity, setSeverity] = useState("Medium");
  const [triggerResponse, setTriggerResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleTrigger = async (e) => {
    e.preventDefault();
    if (!disasterType) {
      setTriggerResponse({ success: false, message: "Please select a disaster type." });
      return;
    }
    setLoading(true);
    setTriggerResponse(null);
    try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URI}/emergency-trigger`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ village, disasterType, severity }),
      });
      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`Server Error (${res.status}): ${errText}`);
      }
      const data = await res.json();
      setTriggerResponse({ success: true, ...data });
    } catch (err) {
      setTriggerResponse({ success: false, message: err.message || "Something went wrong." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3 bg-red-50 text-red-700 border border-red-200">
              <BellAlertIcon className="w-4 h-4" />
              Emergency &amp; Relief Module
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#0F2942] mb-2">
              Government Assistance
            </h1>
            <p className="text-base text-slate-600 max-w-xl">
              Activate verified disaster response protocols and connect directly with state relief authorities and welfare schemes.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate("/assistance-dashboard")}
            className="flex-shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-blue-700 text-white hover:bg-blue-800 shadow-sm transition-colors"
          >
            <BuildingLibraryIcon className="h-4 w-4" />
            Open Assistance Dashboard
          </button>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Emergency Form (3/5) */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm overflow-hidden">
              <div className="bg-[#991B1B] px-6 py-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
                  <ShieldExclamationIcon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-white font-bold text-lg">
                    Emergency Protocol Activation
                  </h2>
                  <p className="text-red-100 text-xs">
                    Dispatches verified farmer records to State Cell, Tehsildar &amp; Police Patil
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <form onSubmit={handleTrigger} className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                      Affected Village *
                    </label>
                    <input
                      type="text"
                      value={village}
                      onChange={(e) => setVillage(e.target.value)}
                      placeholder="e.g., Shendurjane or Kumtha"
                      required
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                      Disaster Type *
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {DISASTER_TYPES.map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setDisasterType(d)}
                          className={`py-2.5 px-3 rounded-xl border text-sm font-semibold transition-all duration-150 ${
                            disasterType === d
                              ? "bg-red-700 border-red-700 text-white shadow-sm"
                              : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-white"
                          }`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                      Severity Level *
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {SEVERITIES.map(({ value, activeCls }) => (
                        <button
                          key={value}
                          type="button"
                          onClick={() => setSeverity(value)}
                          className={`py-2.5 rounded-xl border text-sm font-semibold transition-all duration-150 ${
                            severity === value
                              ? activeCls
                              : "bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-white"
                          }`}
                        >
                          {value}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider bg-red-700 text-white hover:bg-red-800 shadow-sm transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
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
                        Dispatching Alert...
                      </>
                    ) : (
                      <>
                        <ShieldExclamationIcon className="h-5 w-5" />
                        Activate Emergency Protocol
                      </>
                    )}
                  </button>
                </form>

                {triggerResponse && (
                  <div
                    className={`mt-5 rounded-xl p-4 border flex gap-3 ${
                      triggerResponse.success
                        ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                        : "bg-red-50 border-red-300 text-red-900"
                    }`}
                  >
                    {triggerResponse.success ? (
                      <CheckCircleIcon className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <XCircleIcon className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="font-bold text-sm">
                        {triggerResponse.success
                          ? "Protocol Activated Successfully"
                          : "Activation Failed"}
                      </p>
                      <p className="text-xs mt-0.5 opacity-90">
                        {triggerResponse.success
                          ? `Alerts dispatched for ${triggerResponse.village || village} — ${
                              triggerResponse.disasterType || disasterType
                            } (${triggerResponse.severity || severity}). ${
                              triggerResponse.message || ""
                            }`
                          : triggerResponse.message}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Sidebar (2/5) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-4">
                Dispatch Workflow
              </p>
              <ol className="space-y-3.5">
                {[
                  "State Disaster Cell receives verified village alert",
                  "Tehsildar receives registered farmer land & bank records",
                  "Police Patil and Talathi are notified via SMS & email",
                  "District relief assessment and fund disbursal begins",
                ].map((text, i) => (
                  <li key={text} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-blue-50 text-blue-700 border border-blue-200 flex-shrink-0 flex items-center justify-center text-xs font-bold">
                      {i + 1}
                    </span>
                    <span className="text-sm text-slate-600">{text}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200/90 border-t-4 border-t-blue-700 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                  <BuildingLibraryIcon className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-lg text-[#0F2942]">
                  Assistance Dashboard
                </h3>
              </div>
              <p className="text-sm text-slate-600 mb-4">
                Browse active government schemes, file financial relief claims, and monitor application status.
              </p>
              <ul className="space-y-2 text-sm text-slate-700 mb-5">
                {[
                  "Kisan Samman Nidhi",
                  "Crop Insurance Subsidy",
                  "Flood Relief Fund",
                ].map((s) => (
                  <li key={s} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => navigate("/assistance-dashboard")}
                className="w-full py-2.5 rounded-xl font-semibold text-sm bg-blue-700 text-white hover:bg-blue-800 flex items-center justify-center gap-2 transition-colors"
              >
                Open Dashboard
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-3 flex items-center gap-1.5">
                <PhoneIcon className="w-4 h-4 text-red-600" />
                Verified Helplines
              </p>
              <div className="space-y-2 text-sm text-slate-700">
                <div className="flex justify-between">
                  <span>National Disaster</span>
                  <span className="font-bold text-[#0F2942] tabular-nums">1078</span>
                </div>
                <div className="flex justify-between">
                  <span>Flood Helpline</span>
                  <span className="font-bold text-[#0F2942] tabular-nums">1800-180-5766</span>
                </div>
                <div className="flex justify-between">
                  <span>Police Control</span>
                  <span className="font-bold text-[#0F2942] tabular-nums">100</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default GovAssistance;
