import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CheckCircleIcon,
  XCircleIcon,
  ArrowRightIcon,
  ShieldExclamationIcon,
  BuildingLibraryIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";
import Layout from "./Layout";

const DISASTER_TYPES = ["Flood", "Earthquake", "Tsunami", "Cyclone", "Drought", "Fire"];

const SEVERITIES = [
  { value: "Low", activeCls: "bg-[#F0FDF4] text-[#166534] border-[#166534] ring-1 ring-[#166534]" },
  { value: "Medium", activeCls: "bg-[#FFFBEB] text-[#92400E] border-[#B45309] ring-1 ring-[#B45309]" },
  { value: "High", activeCls: "bg-orange-50 text-orange-900 border-orange-600 ring-1 ring-orange-600" },
  { value: "Critical", activeCls: "bg-[#FEF2F2] text-[#991B1B] border-[#991B1B] ring-1 ring-[#991B1B]" },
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
      {/* Page Header */}
      <section className="gov-page-header">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="gov-eyebrow text-[#B91C1C] mb-2">
              Emergency &amp; Relief Module
            </p>
            <h1 className="font-editorial text-3xl md:text-4xl font-semibold text-[#0F3D2E] mb-2">
              Government Assistance
            </h1>
            <p className="text-base text-[#4A5D52] max-w-xl">
              Activate verified disaster response protocols and connect directly with state relief authorities and welfare schemes.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate("/assistance-dashboard")}
            className="flex-shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 gov-btn-primary text-sm cursor-pointer"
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
            <div className="gov-card overflow-hidden">
              <div className="bg-gradient-to-r from-[#991B1B] to-[#B91C1C] px-6 py-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center flex-shrink-0">
                  <ShieldExclamationIcon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h2 className="text-white font-bold text-base sm:text-lg">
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
                    <label className="gov-label">Affected Village *</label>
                    <input
                      type="text"
                      value={village}
                      onChange={(e) => setVillage(e.target.value)}
                      placeholder="e.g., Shendurjane or Kumtha"
                      required
                      className="gov-input"
                    />
                  </div>

                  <div>
                    <label className="gov-label">Disaster Type *</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {DISASTER_TYPES.map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setDisasterType(d)}
                          className={`py-2.5 px-3 rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${
                            disasterType === d
                              ? "bg-[#991B1B] border-[#991B1B] text-white shadow-xs"
                              : "bg-[#F4F7F4] border-[#DCE4DC] text-[#374B40] hover:border-[#8CA396] hover:bg-white"
                          }`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="gov-label">Severity Level *</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {SEVERITIES.map(({ value, activeCls }) => (
                        <button
                          key={value}
                          type="button"
                          onClick={() => setSeverity(value)}
                          className={`py-2 rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${
                            severity === value
                              ? activeCls
                              : "bg-[#F4F7F4] border-[#DCE4DC] text-[#4A5D52] hover:border-[#8CA396] hover:bg-white"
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
                    className="w-full py-3 rounded-lg font-display font-bold text-sm uppercase tracking-wider bg-gradient-to-r from-[#991B1B] to-[#B91C1C] text-white hover:brightness-110 transition-all shadow-sm disabled:opacity-60 flex items-center justify-center gap-2 cursor-pointer"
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
                    className={`mt-5 rounded-md p-4 border flex gap-3 ${
                      triggerResponse.success
                        ? "bg-[#F0FDF4] border-[#BBF7D0] text-[#166534]"
                        : "bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]"
                    }`}
                  >
                    {triggerResponse.success ? (
                      <CheckCircleIcon className="h-5 w-5 text-[#166534] flex-shrink-0 mt-0.5" />
                    ) : (
                      <XCircleIcon className="h-5 w-5 text-[#991B1B] flex-shrink-0 mt-0.5" />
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
            <div className="gov-card p-6">
              <p className="gov-eyebrow text-[#15803D] mb-4 pb-2 border-b border-[#E2E8E2]">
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
                    <span className="font-mono w-6 h-6 rounded-full bg-[#ECFDF5] text-[#15803D] border border-[#A7F3D0] flex-shrink-0 flex items-center justify-center text-xs font-bold">
                      {i + 1}
                    </span>
                    <span className="text-sm text-[#4A5D52]">{text}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="gov-card border-t-4 border-t-[#15803D] p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-[#15803D] flex items-center justify-center">
                  <BuildingLibraryIcon className="h-5 w-5" />
                </div>
                <h3 className="font-display font-bold text-base text-[#0F3D2E]">
                  Assistance Dashboard
                </h3>
              </div>
              <p className="text-sm text-[#4A5D52] mb-4">
                Browse active government schemes, file financial relief claims, and monitor application status.
              </p>
              <ul className="space-y-2 text-sm text-[#374B40] mb-5">
                {[
                  "Kisan Samman Nidhi",
                  "Crop Insurance Subsidy",
                  "Flood Relief Fund",
                ].map((s) => (
                  <li key={s} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] flex-shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => navigate("/assistance-dashboard")}
                className="w-full py-2.5 gov-btn-primary text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                Open Dashboard
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-xl bg-[#FEF3C7]/60 border border-[#FDE68A] p-5">
              <p className="gov-eyebrow text-[#92400E] mb-3 flex items-center gap-1.5">
                <PhoneIcon className="w-4 h-4 text-[#B91C1C]" />
                Verified Helplines
              </p>
              <div className="space-y-2 text-sm text-[#78350F]">
                <div className="flex justify-between">
                  <span>National Disaster</span>
                  <span className="font-mono font-bold text-[#92400E] tabular-nums">1078</span>
                </div>
                <div className="flex justify-between">
                  <span>Flood Helpline</span>
                  <span className="font-mono font-bold text-[#92400E] tabular-nums">1800-180-5766</span>
                </div>
                <div className="flex justify-between">
                  <span>Police Control</span>
                  <span className="font-mono font-bold text-[#92400E] tabular-nums">100</span>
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
