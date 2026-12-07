import React, { useState } from "react";
import {
  ClipboardDocumentListIcon,
  DocumentPlusIcon,
  ClockIcon,
  CheckCircleIcon,
  BuildingLibraryIcon,
  ShieldCheckIcon,
  PaperClipIcon,
} from "@heroicons/react/24/outline";
import Layout from "../Pages/Layout";

const availableSchemes = [
  {
    id: 1,
    name: "Kisan Samman Nidhi",
    village: "Shendurjane",
    eligibility: "Small & Marginal Farmers",
    status: "Active",
    amount: "₹6,000 / year",
  },
  {
    id: 2,
    name: "Crop Insurance Subsidy",
    village: "All Villages",
    eligibility: "Farmers with registered land records",
    status: "Active",
    amount: "Up to ₹50,000",
  },
  {
    id: 3,
    name: "Flood Relief Fund 2024",
    village: "Wai Gaon",
    eligibility: "Farmers with documented flood loss",
    status: "Closed (Processing)",
    amount: "Up to ₹1,00,000",
  },
];

const farmerClaims = [
  {
    id: "CL1001",
    scheme: "Kisan Samman Nidhi",
    amount: 6000,
    date: "2024-03-15",
    status: "Approved",
    remarks: "Funds transferred to SBI-123456789.",
  },
  {
    id: "CL1002",
    scheme: "Flood Relief Fund 2024",
    amount: 25000,
    date: "2024-08-01",
    status: "In Review",
    remarks: "Tehsildar verification pending.",
  },
  {
    id: "CL1003",
    scheme: "Crop Insurance Subsidy",
    amount: 12000,
    date: "2024-07-20",
    status: "Rejected",
    remarks: "Missing land registration document.",
  },
];

const STATUS_CONFIG = {
  Active: { cls: "bg-emerald-50 text-emerald-800 border-emerald-200", dot: "bg-emerald-500" },
  Approved: { cls: "bg-emerald-50 text-emerald-800 border-emerald-200", dot: "bg-emerald-500" },
  "In Review": { cls: "bg-amber-50 text-amber-800 border-amber-200", dot: "bg-amber-500" },
  Processing: { cls: "bg-amber-50 text-amber-800 border-amber-200", dot: "bg-amber-500" },
  "Closed (Processing)": { cls: "bg-amber-50 text-amber-800 border-amber-200", dot: "bg-amber-500" },
  Rejected: { cls: "bg-red-50 text-red-800 border-red-200", dot: "bg-red-500" },
  Pending: { cls: "bg-blue-50 text-blue-800 border-blue-200", dot: "bg-blue-600" },
};

const StatusBadge = ({ status }) => {
  const cfg = STATUS_CONFIG[status] || {
    cls: "bg-slate-100 text-slate-700 border-slate-200",
    dot: "bg-slate-400",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${cfg.cls}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {status}
    </span>
  );
};

const TABS = [
  { id: "schemes", label: "Active Schemes", Icon: ClipboardDocumentListIcon },
  { id: "claim", label: "File a Claim", Icon: DocumentPlusIcon },
  { id: "status", label: "Claim Status", Icon: ClockIcon },
];

const FarmerAssistanceDashboard = () => {
  const [activeTab, setActiveTab] = useState("schemes");
  const [claimData, setClaimData] = useState({
    farmerId: "FARM101",
    schemeId: "",
    claimAmount: "",
    description: "",
  });
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [claimSubmitted, setClaimSubmitted] = useState(null);
  const [claimLoading, setClaimLoading] = useState(false);

  const handleClaimSubmit = (e) => {
    e.preventDefault();
    setClaimLoading(true);
    setTimeout(() => {
      setClaimSubmitted({
        id: "CL" + Math.floor(Math.random() * 9000 + 1000),
        scheme:
          availableSchemes.find((s) => s.id === parseInt(claimData.schemeId, 10))?.name || "N/A",
        amount: Number(claimData.claimAmount),
        date: new Date().toISOString().slice(0, 10),
        status: "Pending",
        remarks: "Initial submission received.",
      });
      setClaimLoading(false);
      setActiveTab("status");
    }, 1000);
  };

  const inputCls =
    "w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600";
  const labelCls = "block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5";

  const renderSchemes = () => (
    <div className="space-y-4">
      {availableSchemes.map((s) => (
        <div
          key={s.id}
          className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm hover:shadow-md transition-all duration-200"
        >
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-200/80 text-blue-700 flex items-center justify-center flex-shrink-0">
              <BuildingLibraryIcon className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <h3 className="font-bold text-base text-[#0F2942]">{s.name}</h3>
                <StatusBadge status={s.status} />
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Village: <span className="font-semibold text-slate-800">{s.village}</span>
                {" · "}
                Eligibility: {s.eligibility}
              </p>
              <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-slate-100 flex-wrap gap-3">
                <span className="text-sm font-bold text-emerald-700">{s.amount}</span>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("claim");
                    setClaimData((p) => ({ ...p, schemeId: String(s.id) }));
                  }}
                  className="text-xs font-semibold px-4 py-2 rounded-lg bg-blue-700 text-white hover:bg-blue-800 transition-colors"
                >
                  Apply Now
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderFileClaim = () => (
    <form
      onSubmit={handleClaimSubmit}
      className="rounded-2xl bg-white border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-5 max-w-3xl"
    >
      <div className="rounded-xl p-4 bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center text-sm font-extrabold">
            F
          </div>
          <div>
            <p className="font-bold text-sm text-[#0F2942]">Farmer FARM101</p>
            <p className="text-xs text-slate-500">Verified Village Member</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
          <ShieldCheckIcon className="w-3.5 h-3.5" />
          Eligible
        </span>
      </div>

      <div>
        <label className={labelCls}>Select Assistance Scheme *</label>
        <select
          value={claimData.schemeId}
          onChange={(e) => setClaimData({ ...claimData, schemeId: e.target.value })}
          required
          className={inputCls}
        >
          <option value="">Choose a scheme...</option>
          {availableSchemes.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name} — {s.village}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelCls}>Claim Amount (INR) *</label>
        <input
          type="number"
          placeholder="e.g., 25000"
          value={claimData.claimAmount}
          onChange={(e) => setClaimData({ ...claimData, claimAmount: e.target.value })}
          required
          min="100"
          className={inputCls}
        />
      </div>

      <div>
        <label className={labelCls}>Description of Loss / Need *</label>
        <textarea
          rows="4"
          placeholder="Describe the nature of the loss, e.g., 50% crop loss due to unseasonal rainfall..."
          value={claimData.description}
          onChange={(e) => setClaimData({ ...claimData, description: e.target.value })}
          required
          className={inputCls}
        />
      </div>

      <div>
        <label className={labelCls}>Supporting Documents</label>
        <div className="relative w-full rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 px-4 py-6 text-center hover:border-blue-400 transition-colors">
          <PaperClipIcon className="w-6 h-6 text-slate-400 mx-auto mb-2" />
          <p className="text-sm text-slate-600">
            Drag &amp; drop files or{" "}
            <span className="font-semibold text-blue-700">browse device</span>
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {selectedFiles.length > 0
              ? `${selectedFiles.length} file(s) selected: ${selectedFiles.join(", ")}`
              : "Land records, photos, or inspection reports accepted"}
          </p>
          <input
            type="file"
            multiple
            onChange={(e) =>
              setSelectedFiles(Array.from(e.target.files || []).map((f) => f.name))
            }
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={claimLoading}
        className="w-full py-3 rounded-xl font-semibold text-sm bg-blue-700 text-white hover:bg-blue-800 shadow-sm transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
      >
        {claimLoading ? "Submitting Claim..." : "Submit Financial Claim"}
      </button>
    </form>
  );

  const renderClaimStatus = () => {
    const allClaims = [
      ...(claimSubmitted && !farmerClaims.some((c) => c.id === claimSubmitted.id)
        ? [claimSubmitted]
        : []),
      ...farmerClaims,
    ];

    return (
      <div className="space-y-4">
        {claimSubmitted && (
          <div className="rounded-2xl p-5 border border-emerald-300 bg-emerald-50 flex items-start justify-between gap-4 flex-wrap">
            <div className="flex items-start gap-3">
              <CheckCircleIcon className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-sm text-emerald-900">
                  New Claim Submitted Successfully
                </p>
                <p className="text-xs text-emerald-800 mt-0.5">
                  Claim ID: <span className="font-mono font-bold">{claimSubmitted.id}</span> ·{" "}
                  {claimSubmitted.scheme} · ₹
                  {Number(claimSubmitted.amount).toLocaleString("en-IN")}
                </p>
              </div>
            </div>
            <StatusBadge status={claimSubmitted.status} />
          </div>
        )}

        {allClaims.map((claim) => (
          <div
            key={claim.id}
            className="rounded-2xl bg-white border border-slate-200/90 shadow-sm overflow-hidden"
          >
            <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between gap-3 flex-wrap">
              <div>
                <p className="font-bold text-sm text-[#0F2942]">{claim.scheme}</p>
                <p className="text-xs font-mono text-slate-500">{claim.id}</p>
              </div>
              <StatusBadge status={claim.status} />
            </div>
            <div className="px-5 py-4">
              <div className="grid grid-cols-2 gap-3 text-sm mb-3">
                <div>
                  <p className="text-xs uppercase tracking-wide font-semibold text-slate-500">
                    Claim Amount
                  </p>
                  <p className="font-bold text-emerald-700 mt-0.5">
                    ₹{Number(claim.amount).toLocaleString("en-IN")}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide font-semibold text-slate-500">
                    Date Filed
                  </p>
                  <p className="font-semibold text-slate-800 mt-0.5">{claim.date}</p>
                </div>
              </div>
              <div className="rounded-xl px-4 py-2.5 bg-slate-50 border border-slate-200/70 text-xs text-slate-600">
                <span className="font-semibold text-slate-800">Officer Remarks:</span>{" "}
                {claim.remarks}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <Layout>
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3 bg-blue-50 text-blue-700 border border-blue-200">
            <BuildingLibraryIcon className="w-4 h-4" />
            Government Assistance
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#0F2942] mb-2">
            Assistance Dashboard
          </h1>
          <p className="text-base text-slate-600 max-w-xl">
            Browse verified welfare schemes, submit relief claims, and monitor approval progress.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Tabs */}
        <div className="inline-flex flex-wrap gap-1 p-1.5 rounded-xl bg-white border border-slate-200 shadow-2xs mb-8">
          {TABS.map((tab) => {
            const TabIcon = tab.Icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  activeTab === tab.id
                    ? "bg-blue-700 text-white shadow-2xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                <TabIcon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === "schemes"
          ? renderSchemes()
          : activeTab === "claim"
            ? renderFileClaim()
            : renderClaimStatus()}
      </div>
    </Layout>
  );
};

export default FarmerAssistanceDashboard;
