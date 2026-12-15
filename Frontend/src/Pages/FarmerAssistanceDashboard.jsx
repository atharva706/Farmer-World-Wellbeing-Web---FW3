import React from 'react'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import {
  ClipboardDocumentListIcon,
  ClockIcon,
  ShieldExclamationIcon,
  BuildingLibraryIcon,
  MagnifyingGlassIcon,
  ArrowTopRightOnSquareIcon,
  ExclamationCircleIcon,
  DocumentTextIcon,
} from '@heroicons/react/24/outline'
import Layout from './Layout'
import { useAuth } from '../context/AuthContext'

const BASE_URL = (import.meta.env.VITE_BACKEND_URI || "http://localhost:3002").replace(/\/+$/, "")

const SCHEME_CATEGORIES = ["All", "Income Support", "Crop Insurance", "Disaster Relief", "Subsidy & Loan", "Irrigation & Soil"]

const STATUS_STYLES = {
  Active: "bg-[#F0FDF4] text-[#166534] border-[#BBF7D0]",
  Approved: "bg-[#F0FDF4] text-[#166534] border-[#BBF7D0]",
  Disbursed: "bg-[#F0FDF4] text-[#166534] border-[#BBF7D0]",
  Upcoming: "bg-[#FFFBEB] text-[#92400E] border-[#FDE68A]",
  "In Review": "bg-[#FFFBEB] text-[#92400E] border-[#FDE68A]",
  Triggered: "bg-sky-50 text-sky-800 border-sky-200",
  Closed: "bg-[#FEF2F2] text-[#991B1B] border-[#FECACA]",
  Rejected: "bg-[#FEF2F2] text-[#991B1B] border-[#FECACA]",
}

const SEVERITY_STYLES = {
  Low: "bg-[#F0FDF4] text-[#166534] border-[#BBF7D0]",
  Medium: "bg-[#FFFBEB] text-[#92400E] border-[#FDE68A]",
  High: "bg-orange-50 text-orange-900 border-orange-300",
  Critical: "bg-[#FEF2F2] text-[#991B1B] border-[#FECACA]",
}



const FarmerAssistanceDashboard = () => {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("schemes");

  // defining states of this jsx file
  const [schemes, setSchemes] = useState([])
  const [schemeLoading, setSchemeLoading] = useState(false)
  const [schemesError, setSchemesError] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const [request, setRequest] = useState([]);
  const [requestLoading, setRequestLoading] = useState(false)
  const [requestError, setRequestError] = useState("")

  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        setSchemeLoading(true)
        const res = await axios.get(`${BASE_URL}/api/services/gov-schemes`, {
          params: { category: selectedCategory, search: searchQuery }
        })

        setSchemes(res.data?.schemes || []);
      } catch (err) {
        setSchemesError(
          err.response?.data?.message ||
          err.message ||
          "Unbale to fetch schemes"
        )
      }
      finally {
        setSchemeLoading(false)
      }
    }
    setSchemesError("")
    fetchSchemes()
  }, [selectedCategory, searchQuery])


  useEffect(() => {
    const fetchRequest = async () => {
      try {
        if (!token) {
          throw new Error("Non authorized user , authorization failed")
        }

        setRequestLoading(true)

        const result = await axios.get(`${BASE_URL}/api/services/my-emergency-requests`, { headers: { Authorization: `Bearer ${token}` } }
        )
        setRequest(result.data?.requests || [])
      } catch (err) {
        setRequestError(
          err.response?.data?.message ||
          err.message ||
          "Unable to fetch emergency requests"
        )
      }
      finally {
        setRequestLoading(false)
      }
    }
    setRequestError("")
    fetchRequest();
  }, [token])

  return (
    <Layout>
      {/* Page Header */}
      <section className="gov-page-header">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="gov-eyebrow text-[#15803D] mb-2">
              Government Assistance
            </p>
            <h1 className="font-editorial text-3xl md:text-4xl font-semibold text-[#0F3D2E] mb-2">
              Assistance Dashboard
            </h1>
            <p className="text-base text-[#4A5D52] max-w-xl">
              Explore recent government schemes for farmers and track the status of your emergency relief requests.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate("/gov-assistance")}
            className="flex-shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-display font-bold text-sm bg-gradient-to-r from-[#991B1B] to-[#B91C1C] text-white hover:brightness-110 transition-all shadow-sm cursor-pointer"
          >
            <ShieldExclamationIcon className="h-4 w-4" />
            Trigger Emergency
          </button>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Tab switcher */}
        <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-white border border-[#DCE4DC] shadow-xs mb-8">
          <button
            type="button"
            onClick={() => setActiveTab("schemes")}
            className={`font-display flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === "schemes"
                ? "bg-[#15803D] text-white shadow-xs"
                : "text-[#4A5D52] hover:text-[#0F3D2E] hover:bg-[#F4F7F4]"
            }`}
          >
            <ClipboardDocumentListIcon className="h-4 w-4" />
            Recent Gov Schemes
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("requests")}
            className={`font-display flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === "requests"
                ? "bg-[#15803D] text-white shadow-xs"
                : "text-[#4A5D52] hover:text-[#0F3D2E] hover:bg-[#F4F7F4]"
            }`}
          >
            <ClockIcon className="h-4 w-4" />
            My Emergency Requests
            <span
              className={`font-mono text-xs px-2 py-0.5 rounded-full ${
                activeTab === "requests"
                  ? "bg-white/20 text-white"
                  : "bg-[#ECFDF5] text-[#15803D]"
              }`}
            >
              {request.length}
            </span>
          </button>
        </div>

        {/* Recent Gov Schemes Tab */}
        {activeTab === "schemes" && (
          <div className="space-y-6">
            {/* Search & Category Filters */}
            <div className="gov-card p-5 space-y-4">
              <div className="relative">
                <MagnifyingGlassIcon className="h-4 w-4 text-[#5A6D62] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search schemes by name or keyword (e.g. PM-KISAN, irrigation, insurance)..."
                  className="gov-input pl-10"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {SCHEME_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                      selectedCategory === cat
                        ? "bg-[#15803D] border-[#15803D] text-white shadow-xs"
                        : "bg-[#F4F7F4] border-[#DCE4DC] text-[#374B40] hover:border-[#8CA396] hover:bg-white"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {schemeLoading ? (
              <div className="gov-card p-10 text-center text-sm text-[#4A5D52]">
                Loading recent government schemes...
              </div>
            ) : schemesError ? (
              <div className="rounded-xl p-4 border border-[#FECACA] bg-[#FEF2F2] text-[#991B1B] flex items-center gap-3 text-sm">
                <ExclamationCircleIcon className="h-5 w-5 flex-shrink-0" />
                <span>{schemesError}</span>
              </div>
            ) : schemes.length === 0 ? (
              <div className="gov-card p-10 text-center">
                <p className="font-display font-semibold text-[#0F3D2E]">
                  No schemes matched your filter.
                </p>
                <p className="text-xs text-[#4A5D52] mt-1">
                  Try clearing the search box or choosing &quot;All&quot; categories.
                </p>
              </div>
            ) : (
              <div className="grid gap-5">
                {schemes.map((s) => (
                  <div
                    key={s._id}
                    className="gov-card p-5 sm:p-6 hover:border-[#16A34A] transition-colors duration-150"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#15803D] flex items-center justify-center flex-shrink-0">
                        <BuildingLibraryIcon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-3 flex-wrap">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap mb-1">
                              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-[#F4F7F4] text-[#374B40] border border-[#DCE4DC]">
                                {s.category}
                              </span>
                              <span className="text-xs text-[#5A6D62]">
                                {s.region}
                              </span>
                            </div>
                            <h3 className="font-display font-bold text-base sm:text-lg text-[#0F3D2E]">
                              {s.title}
                            </h3>
                          </div>
                          <span
                            className={`font-mono inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                              STATUS_STYLES[s.status] || "bg-slate-100 text-slate-700 border-slate-200"
                            }`}
                          >
                            {s.status}
                          </span>
                        </div>

                        <p className="text-sm text-[#4A5D52] mt-2 leading-relaxed">
                          {s.description}
                        </p>

                        <div className="grid sm:grid-cols-2 gap-3 mt-4 p-3.5 rounded-lg bg-[#F7F5EE] border border-[#E3DED3] text-xs sm:text-sm">
                          <div>
                            <p className="gov-eyebrow text-[#5A6D62] mb-0.5">Benefit</p>
                            <p className="font-bold text-[#15803D]">{s.benefitAmount}</p>
                          </div>
                          <div>
                            <p className="gov-eyebrow text-[#5A6D62] mb-0.5">Eligibility</p>
                            <p className="text-[#0F3D2E] font-medium">{s.eligibility}</p>
                          </div>
                        </div>

                        {Array.isArray(s.documentsRequired) && s.documentsRequired.length > 0 && (
                          <div className="mt-4">
                            <p className="gov-eyebrow text-[#5A6D62] mb-2 flex items-center gap-1.5">
                              <DocumentTextIcon className="h-3.5 w-3.5 text-[#15803D]" />
                              Documents Required
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {s.documentsRequired.map((doc) => (
                                <span
                                  key={doc}
                                  className="text-xs px-2.5 py-1 rounded-md bg-[#F4F7F4] border border-[#DCE4DC] text-[#374B40]"
                                >
                                  {doc}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {s.officialLink && (
                          <div className="mt-4 pt-3.5 border-t border-[#E8EDE8] flex justify-end">
                            <a
                              href={s.officialLink}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 gov-btn-primary rounded-lg"
                            >
                              Visit Official Portal
                              <ArrowTopRightOnSquareIcon className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* My Emergency Requests Tab */}
        {activeTab === "requests" && (
          <div className="space-y-4">
            {requestLoading ? (
              <div className="gov-card p-10 text-center text-sm text-[#4A5D52]">
                Loading your emergency requests...
              </div>
            ) : requestError ? (
              <div className="rounded-xl p-4 border border-[#FECACA] bg-[#FEF2F2] text-[#991B1B] flex items-center gap-3 text-sm">
                <ExclamationCircleIcon className="h-5 w-5 flex-shrink-0" />
                <span>{requestError}</span>
              </div>
            ) : request.length === 0 ? (
              <div className="gov-card p-10 text-center space-y-3">
                <p className="font-display font-semibold text-[#0F3D2E]">
                  No emergency requests submitted yet.
                </p>
                <p className="text-xs text-[#4A5D52]">
                  If your farm is affected by a natural or man-made disaster, you can trigger an emergency protocol anytime.
                </p>
                <button
                  type="button"
                  onClick={() => navigate("/gov-assistance")}
                  className="inline-flex items-center gap-2 px-4 py-2 gov-btn-primary text-xs rounded-lg cursor-pointer"
                >
                  <ShieldExclamationIcon className="h-4 w-4" />
                  Activate Emergency Protocol
                </button>
              </div>
            ) : (
              <div className="grid gap-4">
                {request.map((r) => (
                  <div key={r._id} className="gov-card overflow-hidden">
                    <div className="gov-panel-header px-5 py-3.5 flex items-center justify-between gap-3 flex-wrap">
                      <div>
                        <p className="font-display font-bold text-sm sm:text-base text-[#0F3D2E]">
                          {r.disasterCategory} — {r.disasterType} ({r.village})
                        </p>
                        <p className="text-xs font-mono text-[#5A6D62]">
                          Ref #{r._id}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-mono inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                            SEVERITY_STYLES[r.severity] || "bg-slate-100 text-slate-700 border-slate-200"
                          }`}
                        >
                          {r.severity}
                        </span>
                        <span
                          className={`font-mono inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                            STATUS_STYLES[r.status] || "bg-slate-100 text-slate-700 border-slate-200"
                          }`}
                        >
                          {r.status}
                        </span>
                      </div>
                    </div>

                    <div className="px-5 py-4 space-y-3">
                      <div className="grid sm:grid-cols-3 gap-3 text-sm">
                        <div>
                          <p className="text-xs uppercase tracking-wide font-semibold text-[#5A6D62]">
                            Relief Requested
                          </p>
                          <p className="font-bold text-[#15803D] mt-0.5">
                            ₹{Number(r.requestedAmount).toLocaleString("en-IN")}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs uppercase tracking-wide font-semibold text-[#5A6D62]">
                            UPI / Bank Info
                          </p>
                          <p className="font-mono text-xs sm:text-sm font-medium text-[#0F3D2E] mt-0.5 break-all">
                            {r.upiOrBankInfo}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs uppercase tracking-wide font-semibold text-[#5A6D62]">
                            Submitted On
                          </p>
                          <p className="font-semibold text-[#0F3D2E] mt-0.5">
                            {new Date(r.createdAt).toLocaleDateString("en-IN")}
                          </p>
                        </div>
                      </div>

                      <div className="rounded-lg px-4 py-2.5 bg-[#F4F7F4] border border-[#DCE4DC] text-xs sm:text-sm text-[#4A5D52]">
                        <span className="font-semibold text-[#0F3D2E]">Incident Details:</span>{" "}
                        {r.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </Layout>
  )
}

export default FarmerAssistanceDashboard
