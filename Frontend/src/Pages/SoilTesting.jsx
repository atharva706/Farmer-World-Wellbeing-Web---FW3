import React, { useState } from "react";
import {
  ClipboardDocumentCheckIcon,
  UserIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  CheckIcon,
} from "@heroicons/react/24/outline";
import Layout from "./Layout";

const officers = [
  { name: "Yogesh Kadam", title: "Sr. Soil Scientist", available: true },
  { name: "Atharva Kulkarni", title: "Field Officer", available: true },
  { name: "Rupali Shirnath", title: "Lab Analyst", available: true },
  { name: "Ankit Khamitkar", title: "Field Officer", available: false },
];

const STEPS = ["Personal Info", "Contact & Officer", "Farm Location", "Confirm"];

const SoilTesting = () => {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [officer, setOfficer] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [confirmation, setConfirmation] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const validateCurrentStep = () => {
    setFormError("");
    if (step === 0) {
      if (!name.trim() || !date || !time) {
        setFormError("Please enter farmer name, preferred date, and preferred time.");
        return false;
      }
    } else if (step === 1) {
      if (!email.trim() || !phone.trim() || !officer) {
        setFormError("Please provide email, phone number, and select an available officer.");
        return false;
      }
    } else if (step === 2) {
      if (!addressLine1.trim() || !city.trim() || !pincode.trim()) {
        setFormError("Please complete the farm address, village/city, and pincode.");
        return false;
      }
    }
    return true;
  };

  const handleNextStep = () => {
    if (validateCurrentStep()) {
      setStep((s) => s + 1);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    setFormError("");
    setSubmitting(true);
    const bookingData = {
      farmerName: name,
      farmerPhone: phone,
      village: city,
      preferredDate: date,
      landLocation: `${addressLine1}, ${city}, Pincode: ${pincode}`,
      time,
      officer,
      email,
      pincode,
    };
    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_URI}/book-appointment`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });
      if (!response.ok) {
        let msg = `Server Error (${response.status}).`;
        try {
          const d = await response.json();
          msg = d.message || msg;
        } catch {
          // ignore parse errors
        }
        throw new Error(msg);
      }
      const result = await response.json();
      setConfirmation({
        ...bookingData,
        appointmentId: result.appointment.id,
        officerEmail: "officer@gov.in",
      });
      setStep(0);
      setName("");
      setDate("");
      setTime("");
      setOfficer("");
      setAddressLine1("");
      setCity("");
      setPincode("");
      setEmail("");
      setPhone("");
    } catch (err) {
      setFormError(`Booking failed: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      {/* Page Header */}
      <section className="bg-white border-b border-[#D6DFE9]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <p className="text-xs font-bold uppercase tracking-widest text-[#194B8A] mb-2">
            Field Diagnostics
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-[#0B2447] mb-2">
            Soil Testing Appointment
          </h1>
          <p className="text-base text-slate-600 max-w-2xl">
            Schedule a certified agricultural officer to inspect soil health, measure nutrient balance, and recommend sustainable crop plans.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid lg:grid-cols-3 gap-8">
        {/* Left Sidebar */}
        <div className="space-y-6">
          {/* Step Tracker */}
          <div className="gov-card p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4 pb-2 border-b border-slate-200">
              Application Steps
            </p>
            <ol className="space-y-3.5">
              {STEPS.map((s, i) => (
                <li key={s} className="flex items-center gap-3">
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-colors ${
                      i < step
                        ? "bg-[#166534] text-white"
                        : i === step
                          ? "bg-[#194B8A] text-white ring-4 ring-[#EDF3FA]"
                          : "bg-slate-100 text-slate-500 border border-slate-200"
                    }`}
                  >
                    {i < step ? <CheckIcon className="w-4 h-4" /> : i + 1}
                  </span>
                  <span
                    className={`text-sm ${
                      i === step
                        ? "text-[#0B2447] font-semibold"
                        : i < step
                          ? "text-slate-700 font-medium"
                          : "text-slate-400 font-medium"
                    }`}
                  >
                    {s}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Why Soil Test */}
          <div className="gov-card p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#194B8A] mb-4 pb-2 border-b border-slate-200 flex items-center gap-2">
              <ClipboardDocumentCheckIcon className="w-4 h-4" />
              Benefits of Testing
            </p>
            <ul className="space-y-3 text-sm text-slate-600">
              {[
                "Identify pH and micronutrient imbalances",
                "Receive precise fertilizer dosage guidance",
                "Plan crop rotation for long-term soil yield",
                "Verified analysis by certified govt officers",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircleIcon className="w-4 h-4 text-[#166534] flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Officers List */}
          <div className="gov-card p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#194B8A] mb-4 pb-2 border-b border-slate-200 flex items-center gap-2">
              <UserIcon className="w-4 h-4" />
              Assigned Field Officers
            </p>
            <ul className="space-y-3">
              {officers.map((o) => (
                <li key={o.name} className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-[#0B2447]">{o.name}</p>
                    <p className="text-xs text-slate-500">{o.title}</p>
                  </div>
                  <span
                    className={`text-[11px] px-2.5 py-0.5 rounded font-semibold border ${
                      o.available
                        ? "bg-[#F0FDF4] text-[#166534] border-[#BBF7D0]"
                        : "bg-slate-100 text-slate-500 border-slate-200"
                    }`}
                  >
                    {o.available ? "Available" : "Unavailable"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-2">
          {confirmation ? (
            <div className="gov-card border-t-4 border-t-[#166534] p-8">
              <div className="text-center mb-6">
                <div className="w-12 h-12 rounded-full bg-[#F0FDF4] border border-[#BBF7D0] flex items-center justify-center mx-auto mb-3">
                  <CheckCircleIcon className="w-7 h-7 text-[#166534]" />
                </div>
                <h2 className="text-2xl font-bold text-[#0B2447]">
                  Appointment Confirmed
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Booking Reference:{" "}
                  <span className="font-mono font-bold text-[#194B8A]">
                    {confirmation.appointmentId}
                  </span>
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 text-sm rounded-md bg-[#F8FAFC] border border-[#D6DFE9] p-5">
                {[
                  ["Farmer", confirmation.farmerName],
                  ["Assigned Officer", confirmation.officer],
                  ["Preferred Date", confirmation.preferredDate],
                  ["Preferred Time", confirmation.time],
                  ["Village", confirmation.village],
                  ["Contact Phone", confirmation.farmerPhone],
                ].map(([k, v]) => (
                  <div key={k}>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {k}
                    </p>
                    <p className="font-semibold text-[#0B2447] mt-0.5">{v}</p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setConfirmation(null)}
                className="mt-6 w-full py-2.5 gov-btn-primary text-sm cursor-pointer"
              >
                Book Another Appointment
              </button>
            </div>
          ) : (
            <form onSubmit={handleBooking}>
              <div className="gov-card overflow-hidden">
                {/* Progress Bar */}
                <div className="h-1.5 bg-slate-100">
                  <div
                    className="h-full bg-[#194B8A] transition-all duration-300"
                    style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
                  />
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
                    <h2 className="text-lg font-bold text-[#0B2447]">
                      Step {step + 1} of {STEPS.length} — {STEPS[step]}
                    </h2>
                    <span className="text-xs font-semibold text-slate-500">
                      {Math.round(((step + 1) / STEPS.length) * 100)}% Complete
                    </span>
                  </div>

                  {formError && (
                    <div className="mb-5 rounded-md p-3.5 bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-sm flex items-start gap-2.5">
                      <ExclamationCircleIcon className="w-5 h-5 text-[#991B1B] flex-shrink-0 mt-0.5" />
                      <span>{formError}</span>
                    </div>
                  )}

                  {/* Step 0 */}
                  {step === 0 && (
                    <div className="space-y-5">
                      <div>
                        <label className="gov-label">Farmer Full Name *</label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            setFormError("");
                          }}
                          placeholder="e.g., Anil Kumar"
                          required
                          className="gov-input"
                        />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="gov-label">Preferred Date *</label>
                          <input
                            type="date"
                            value={date}
                            onChange={(e) => {
                              setDate(e.target.value);
                              setFormError("");
                            }}
                            required
                            className="gov-input"
                          />
                        </div>
                        <div>
                          <label className="gov-label">Preferred Time *</label>
                          <input
                            type="time"
                            value={time}
                            onChange={(e) => {
                              setTime(e.target.value);
                              setFormError("");
                            }}
                            required
                            className="gov-input"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 1 */}
                  {step === 1 && (
                    <div className="space-y-5">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="gov-label">Email Address *</label>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              setFormError("");
                            }}
                            placeholder="farmer@example.com"
                            required
                            className="gov-input"
                          />
                        </div>
                        <div>
                          <label className="gov-label">Phone Number *</label>
                          <input
                            type="tel"
                            value={phone}
                            onChange={(e) => {
                              setPhone(e.target.value);
                              setFormError("");
                            }}
                            placeholder="9876543210"
                            required
                            className="gov-input"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="gov-label">Select Certified Officer *</label>
                        <div className="grid sm:grid-cols-2 gap-3 mt-1">
                          {officers
                            .filter((o) => o.available)
                            .map((o) => (
                              <label
                                key={o.name}
                                className={`flex items-center gap-3 p-3.5 rounded-md border cursor-pointer transition-all duration-150 ${
                                  officer === o.name
                                    ? "border-[#194B8A] bg-[#EDF3FA] ring-1 ring-[#194B8A]"
                                    : "border-[#D6DFE9] hover:border-slate-400 bg-white"
                                }`}
                              >
                                <input
                                  type="radio"
                                  name="officer"
                                  value={o.name}
                                  checked={officer === o.name}
                                  onChange={() => {
                                    setOfficer(o.name);
                                    setFormError("");
                                  }}
                                  className="sr-only"
                                  required
                                />
                                <div
                                  className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                                    officer === o.name
                                      ? "bg-[#194B8A] text-white"
                                      : "bg-slate-100 text-slate-700"
                                  }`}
                                >
                                  {o.name.charAt(0)}
                                </div>
                                <div>
                                  <p className="text-sm font-semibold text-[#0B2447] leading-tight">
                                    {o.name}
                                  </p>
                                  <p className="text-xs text-slate-500">{o.title}</p>
                                </div>
                              </label>
                            ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 2 */}
                  {step === 2 && (
                    <div className="space-y-5">
                      <div>
                        <label className="gov-label">Farm Address / Landmark *</label>
                        <input
                          type="text"
                          value={addressLine1}
                          onChange={(e) => {
                            setAddressLine1(e.target.value);
                            setFormError("");
                          }}
                          placeholder="Plot number, road, or local landmark"
                          required
                          className="gov-input"
                        />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="gov-label">Village / City *</label>
                          <input
                            type="text"
                            value={city}
                            onChange={(e) => {
                              setCity(e.target.value);
                              setFormError("");
                            }}
                            placeholder="e.g., Shendurjane"
                            required
                            className="gov-input"
                          />
                        </div>
                        <div>
                          <label className="gov-label">Pincode *</label>
                          <input
                            type="text"
                            value={pincode}
                            onChange={(e) => {
                              setPincode(e.target.value);
                              setFormError("");
                            }}
                            placeholder="e.g., 412803"
                            required
                            className="gov-input"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 3 */}
                  {step === 3 && (
                    <div className="space-y-4">
                      <div className="rounded-md p-5 bg-[#F8FAFC] border border-[#D6DFE9]">
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
                          Review Appointment Details
                        </p>
                        <div className="grid sm:grid-cols-2 gap-3.5 text-sm">
                          {[
                            ["Farmer Name", name],
                            ["Officer", officer || "—"],
                            ["Date", date],
                            ["Time", time],
                            ["Email", email],
                            ["Phone", phone],
                            ["Address", addressLine1],
                            ["Village", city],
                            ["Pincode", pincode],
                          ].map(([k, v]) => (
                            <div key={k}>
                              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                {k}
                              </p>
                              <p className="font-semibold text-[#0B2447] mt-0.5 truncate">
                                {v}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-slate-500">
                        Confirming will dispatch an official appointment request and email confirmation to both you and the assigned officer.
                      </p>
                    </div>
                  )}

                  {/* Navigation Buttons */}
                  <div className="flex justify-between items-center mt-8 pt-5 border-t border-slate-200">
                    {step > 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          setFormError("");
                          setStep((s) => s - 1);
                        }}
                        className="px-5 py-2.5 gov-btn-secondary text-sm cursor-pointer"
                      >
                        Back
                      </button>
                    ) : (
                      <span />
                    )}

                    {step < STEPS.length - 1 ? (
                      <button
                        type="button"
                        onClick={handleNextStep}
                        className="px-6 py-2.5 gov-btn-primary text-sm cursor-pointer"
                      >
                        Continue
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={submitting}
                        className="px-6 py-2.5 rounded-md text-sm font-semibold bg-[#166534] text-white hover:bg-[#14532D] transition-colors disabled:opacity-60 cursor-pointer"
                      >
                        {submitting ? "Submitting..." : "Confirm Appointment"}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default SoilTesting;
