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
import Layout from "./Layout";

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
  Active: { cls: "bg-[#F0FDF4] text-[#166534] border-[#BBF7D0]", dot: "bg-[#166534]" },
  Approved: { cls: "bg-[#F0FDF4] text-[#166534] border-[#BBF7D0]", dot: "bg-[#166534]" },
  "In Review": { cls: "bg-[#FFFBEB] text-[#92400E] border-[#FDE68A]", dot: "bg-[#B45309]" },
  Processing: { cls: "bg-[#FFFBEB] text-[#92400E] border-[#FDE68A]", dot: "bg-[#B45309]" },
  "Closed (Processing)": { cls: "bg-[#FFFBEB] text-[#92400E] border-[#FDE68A]", dot: "bg-[#B45309]" },
  Rejected: { cls: "bg-[#FEF2F2] text-[#991B1B] border-[#FECACA]", dot: "bg-[#991B1B]" },
  Pending: { cls: "bg-sky-50 text-sky-800 border-sky-200", dot: "bg-sky-600" },
};

const StatusBadge = ({ status }) => {
  const cfg = STATUS_CONFIG[status] || {
    cls: "bg-slate-100 text-slate-700 border-slate-200",
    dot: "bg-slate-400",
  };
  return (
    <span
      className={`font-mono inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${cfg.cls}`}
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

  const renderSchemes = () => (
    <div className="space-y-4">
      {availableSchemes.map((s) => (
        <div
          key={s.id}
          className="gov-card p-5 sm:p-6 hover:border-[#16A34A] transition-colors duration-150"
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#15803D] flex items-center justify-center flex-shrink-0">
              <BuildingLibraryIcon className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <h3 className="font-display font-bold text-base text-[#0F3D2E]">{s.name}</h3>
                <StatusBadge status={s.status} />
              </div>
              <p className="text-xs sm:text-sm text-[#4A5D52] mt-1">
                Village: <span className="font-semibold text-[#0F3D2E]">{s.village}</span>
                {" · "}
                Eligibility: {s.eligibility}
              </p>
              <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-[#E8EDE8] flex-wrap gap-3">
                <span className="font-display text-sm font-bold text-[#15803D]">{s.amount}</span>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("claim");
                    setClaimData((p) => ({ ...p, schemeId: String(s.id) }));
                  }}
                  className="text-xs px-4 py-2 gov-btn-primary cursor-pointer"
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
      className="gov-card p-6 sm:p-8 space-y-5 max-w-3xl"
    >
      <div className="rounded-lg p-4 bg-[#F4F7F4] border border-[#DCE4DC] flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#15803D] to-[#0F766E] text-white flex items-center justify-center text-sm font-bold">
            F
          </div>
          <div>
            <p className="font-bold text-sm text-[#0F3D2E]">Farmer FARM101</p>
            <p className="text-xs text-[#5A6D62]">Verified Village Member</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#166534] bg-[#F0FDF4] border border-[#BBF7D0] px-2.5 py-0.5 rounded">
          <ShieldCheckIcon className="w-3.5 h-3.5" />
          Eligible
        </span>
      </div>

      <div>
        <label className="gov-label">Select Assistance Scheme *</label>
        <select
          value={claimData.schemeId}
          onChange={(e) => setClaimData({ ...claimData, schemeId: e.target.value })}
          required
          className="gov-input"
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
        <label className="gov-label">Claim Amount (INR) *</label>
        <input
          type="number"
          placeholder="e.g., 25000"
          value={claimData.claimAmount}
          onChange={(e) => setClaimData({ ...claimData, claimAmount: e.target.value })}
          required
          min="100"
          className="gov-input"
        />
      </div>

      <div>
        <label className="gov-label">Description of Loss / Need *</label>
        <textarea
          rows="4"
          placeholder="Describe the nature of the loss, e.g., 50% crop loss due to unseasonal rainfall..."
          value={claimData.description}
          onChange={(e) => setClaimData({ ...claimData, description: e.target.value })}
          required
          className="gov-input"
        />
      </div>

      <div>
        <label className="gov-label">Supporting Documents</label>
        <div className="relative w-full rounded-lg border-2 border-dashed border-[#C9D6CE] bg-[#F4F7F4] px-4 py-6 text-center hover:border-[#15803D] transition-colors">
          <PaperClipIcon className="w-6 h-6 text-[#5A6D62] mx-auto mb-2" />
          <p className="text-sm text-[#4A5D52]">
            Drag &amp; drop files or{" "}
            <span className="font-semibold text-[#15803D]">browse device</span>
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
        className="w-full py-3 gov-btn-primary text-sm flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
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
          <div className="rounded-md p-4 border border-[#BBF7D0] bg-[#F0FDF4] flex items-start justify-between gap-4 flex-wrap">
            <div className="flex items-start gap-3">
              <CheckCircleIcon className="h-5 w-5 text-[#166534] flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-sm text-[#166534]">
                  New Claim Submitted Successfully
                </p>
                <p className="text-xs text-[#166534] mt-0.5">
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
            className="gov-card overflow-hidden"
          >
            <div className="gov-panel-header px-5 py-3.5 flex items-center justify-between gap-3 flex-wrap">
              <div>
                <p className="font-bold text-sm text-[#0F3D2E]">{claim.scheme}</p>
                <p className="text-xs font-mono text-[#5A6D62]">{claim.id}</p>
              </div>
              <StatusBadge status={claim.status} />
            </div>
            <div className="px-5 py-4">
              <div className="grid grid-cols-2 gap-3 text-sm mb-3">
                <div>
                  <p className="text-xs uppercase tracking-wide font-semibold text-[#5A6D62]">
                    Claim Amount
                  </p>
                  <p className="font-bold text-[#15803D] mt-0.5">
                    ₹{Number(claim.amount).toLocaleString("en-IN")}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide font-semibold text-[#5A6D62]">
                    Date Filed
                  </p>
                  <p className="font-semibold text-[#0F3D2E] mt-0.5">{claim.date}</p>
                </div>
              </div>
              <div className="rounded-lg px-4 py-2.5 bg-[#F4F7F4] border border-[#DCE4DC] text-xs text-[#4A5D52]">
                <span className="font-semibold text-[#0F3D2E]">Officer Remarks:</span>{" "}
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
      <section className="gov-page-header">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <p className="gov-eyebrow text-[#15803D] mb-2">
            Government Assistance
          </p>
          <h1 className="font-editorial text-3xl md:text-4xl font-semibold text-[#0F3D2E] mb-2">
            Assistance Dashboard
          </h1>
          <p className="text-base text-[#4A5D52] max-w-xl">
            Browse verified welfare schemes, submit relief claims, and monitor approval progress.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Tabs */}
        <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-white border border-[#DCE4DC] shadow-xs mb-8">
          {TABS.map((tab) => {
            const TabIcon = tab.Icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`font-display flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-[#15803D] text-white shadow-xs"
                    : "text-[#4A5D52] hover:text-[#0F3D2E] hover:bg-[#F4F7F4]"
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
