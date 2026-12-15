import { useState } from "react"
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import {
  CheckCircleIcon,
  XCircleIcon,
  ArrowRightIcon,
  ShieldExclamationIcon,
  BuildingLibraryIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";
import Layout from "./Layout"
import { useAuth } from "../context/AuthContext"


const BASE_URL = (import.meta.env.VITE_BACKEND_URI || "http://localhost:3002").replace(/\/+$/, "")

const DISASTER_CATEGORIES = ["Natural", "Man-made"];

const DISASTER_TYPES_BY_CATEGORY = {
  Natural: ["Flood", "Earthquake", "Tsunami", "Cyclone", "Drought", "Fire"],
  "Man-made": ["Fire", "Factory explosions", "Industrial accidents", "Chemical and gas leaks", "Other"]
}


const SEVERITIES = ["Low", "Medium", "High", "Critical"];

const SEVERITY_ACTIVE_STYLES = {
  Low: "bg-[#F0FDF4] text-[#166534] border-[#166534] ring-1 ring-[#166534]",
  Medium: "bg-[#FFFBEB] text-[#92400E] border-[#B45309] ring-1 ring-[#B45309]",
  High: "bg-orange-50 text-orange-900 border-orange-600 ring-1 ring-orange-600",
  Critical: "bg-[#FEF2F2] text-[#991B1B] border-[#991B1B] ring-1 ring-[#991B1B]",
};


const GovAssistance = () => {
  const { user, token } = useAuth();
  const [loading, setLoading] = useState(false)
  const [triggerResponse, setTriggerResponse] = useState(null)

  const navigate = useNavigate();
  const [farmerName, setFarmerName] = useState(user?.name || "");
  const [contact, setContact] = useState("");
  const [village, setVillage] = useState("");
  const [disasterCategory, setDisasterCategory] = useState("Natural");
  const [disasterType, setDisasterType] = useState("");
  const [severity, setSeverity] = useState("Medium");
  const [description, setDescription] = useState("");
  const [requestedAmount, setRequestedAmount] = useState("");
  const [upiOrBankInfo, setUpiOrBankInfo] = useState("");

  const handleTrigger = async (e) => {
    try {
      e.preventDefault();
     if (!token) {
  throw new Error("Please log in with a farmer account to trigger an emergency.");
}
if (!disasterType) {
  throw new Error("Please select a disaster type.");
}

      setLoading(true);
      setTriggerResponse(null)

      const res = await axios.post(`${BASE_URL}/api/services/emergency-trigger`, {
        farmerName, contact, village, disasterCategory, disasterType, severity, description, requestedAmount: Number(requestedAmount), upiOrBankInfo

      }, {
        headers: { Authorization: `Bearer ${token}` }
      })

      setTriggerResponse({ success: true, ...res.data });

      setVillage(""), setDisasterType(""), setDescription(""), setRequestedAmount(""), setUpiOrBankInfo("")

    } catch (err) {
      setTriggerResponse({ success: false, message: err.response?.data?.message || err.message || "Failed to activate emergency protocol." })
    } finally {
      setLoading(false)
    }
  }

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
              Activate verified disaster response protocols for natural or man-made emergencies and request immediate primary financial relief.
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

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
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
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="gov-label">Farmer Name *</label>
                      <input
                        type="text"
                        value={farmerName}
                        onChange={(e) => setFarmerName(e.target.value)}
                        placeholder="Full name"
                        required
                        className="gov-input"
                      />
                    </div>
                    <div>
                      <label className="gov-label">Contact Number *</label>
                      <input
                        type="tel"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="e.g., 9876543210"
                        required
                        className="gov-input"
                      />
                    </div>
                  </div>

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
                    <label className="gov-label">Disaster Category *</label>
                    <div className="grid grid-cols-2 gap-2.5">
                      {DISASTER_CATEGORIES.map((category) => (
                        <button
                          key={category}
                          type="button"
                          onClick={() => {
                            setDisasterCategory(category);
                            setDisasterType("");
                          }}
                          className={`py-2.5 px-3 rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${disasterCategory === category
                              ? "bg-[#991B1B] border-[#991B1B] text-white shadow-xs"
                              : "bg-[#F4F7F4] border-[#DCE4DC] text-[#374B40] hover:border-[#8CA396] hover:bg-white"
                            }`}
                        >
                          {category}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="gov-label">Disaster Type ({disasterCategory}) *</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {DISASTER_TYPES_BY_CATEGORY[disasterCategory].map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setDisasterType(type)}
                          className={`py-2.5 px-3 rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${disasterType === type
                              ? "bg-[#991B1B] border-[#991B1B] text-white shadow-xs"
                              : "bg-[#F4F7F4] border-[#DCE4DC] text-[#374B40] hover:border-[#8CA396] hover:bg-white"
                            }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="gov-label">Severity Level *</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {SEVERITIES.map((level) => (
                        <button
                          key={level}
                          type="button"
                          onClick={() => setSeverity(level)}
                          className={`py-2 rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${severity === level
                              ? SEVERITY_ACTIVE_STYLES[level]
                              : "bg-[#F4F7F4] border-[#DCE4DC] text-[#4A5D52] hover:border-[#8CA396] hover:bg-white"
                            }`}
                        >
                          {level}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="gov-label">Incident &amp; Damage Details *</label>
                    <textarea
                      rows={3}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Describe affected crops, livestock, equipment, or urgent immediate needs..."
                      required
                      className="gov-input"
                    />
                  </div>

                  <div className="rounded-xl bg-[#FEF6E6]/70 border border-[#FDE68A] p-4 space-y-4">
                    <p className="gov-eyebrow text-[#92400E]">
                      Primary Emergency Money Help
                    </p>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="gov-label">Requested Relief Amount (₹) *</label>
                        <input
                          type="number"
                          min="3000"
                          value={requestedAmount}
                          onChange={(e) => setRequestedAmount(e.target.value)}
                          placeholder="e.g., 15000"
                          required
                          className="gov-input"
                        />
                      </div>
                      <div>
                        <label className="gov-label">UPI ID or Bank Account + IFSC *</label>
                        <input
                          type="text"
                          value={upiOrBankInfo}
                          onChange={(e) => setUpiOrBankInfo(e.target.value)}
                          placeholder="e.g., farmer@upi or SBI-1234 / SBIN0001"
                          required
                          className="gov-input"
                        />
                      </div>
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
                    className={`mt-5 rounded-md p-4 border flex gap-3 ${triggerResponse.success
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
                          ? `Ref #${triggerResponse.emergencyRequest?._id} logged for ${triggerResponse.emergencyRequest?.village || village
                          } — ${triggerResponse.emergencyRequest?.disasterCategory || disasterCategory
                          } / ${triggerResponse.emergencyRequest?.disasterType || disasterType
                          } (${triggerResponse.emergencyRequest?.severity || severity}). Relief requested: ₹${triggerResponse.emergencyRequest?.requestedAmount || requestedAmount
                          }.`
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
                  "Tehsildar receives registered farmer land & relief bank/UPI details",
                  "Police Patil and Talathi are notified via SMS & email",
                  "District primary financial relief assessment & disbursal begins",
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
                  Schemes &amp; Relief Tracker
                </h3>
              </div>
              <p className="text-sm text-[#4A5D52] mb-4">
                Explore recent government schemes for farmers and track the status of your emergency relief requests.
              </p>
              <ul className="space-y-2 text-sm text-[#374B40] mb-5">
                {[
                  "PM-KISAN Samman Nidhi",
                  "PM Fasal Bima Yojana (PMFBY)",
                  "SDRF / NDRF Crop Loss Relief",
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
      </main>
    </Layout>
  )
}

export default GovAssistance
