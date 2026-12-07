import React, { useState } from "react";
import {
  BeakerIcon,
  ClipboardDocumentCheckIcon,
  UserIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  CheckIcon,
} from "@heroicons/react/24/outline";
import Layout from "../Pages/Layout";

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

  const inputCls =
    "w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 placeholder-slate-400 transition duration-150 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600";
  const labelCls = "block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5";

  return (
    <Layout>
      {/* Page Header */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 mb-3">
            <BeakerIcon className="w-4 h-4" />
            Field Diagnostics
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#0F2942] mb-2">
            Soil Testing Appointment
          </h1>
          <p className="text-base text-slate-600 max-w-xl">
            Schedule a certified field officer to inspect soil health, measure nutrient balance, and recommend sustainable crop plans.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid lg:grid-cols-3 gap-8">
        {/* Left Sidebar */}
        <div className="space-y-6">
          {/* Step Tracker */}
          <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
              Booking Steps
            </p>
            <ol className="space-y-3.5">
              {STEPS.map((s, i) => (
                <li key={s} className="flex items-center gap-3">
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-colors ${
                      i < step
                        ? "bg-emerald-600 text-white"
                        : i === step
                          ? "bg-blue-700 text-white ring-4 ring-blue-100"
                          : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {i < step ? <CheckIcon className="w-4 h-4" /> : i + 1}
                  </span>
                  <span
                    className={`text-sm font-medium ${
                      i === step
                        ? "text-[#0F2942] font-semibold"
                        : i < step
                          ? "text-slate-700"
                          : "text-slate-400"
                    }`}
                  >
                    {s}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Why Soil Test */}
          <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-4 flex items-center gap-2">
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
                  <CheckCircleIcon className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Officers List */}
          <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-4 flex items-center gap-2">
              <UserIcon className="w-4 h-4" />
              Field Officers
            </p>
            <ul className="space-y-3">
              {officers.map((o) => (
                <li key={o.name} className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{o.name}</p>
                    <p className="text-xs text-slate-500">{o.title}</p>
                  </div>
                  <span
                    className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                      o.available
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-slate-100 text-slate-500"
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
            <div className="rounded-2xl bg-white border border-emerald-300 shadow-sm p-8">
              <div className="text-center mb-6">
                <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto mb-4">
                  <CheckCircleIcon className="w-8 h-8 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-extrabold text-[#0F2942]">
                  Appointment Confirmed
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Booking Reference:{" "}
                  <span className="font-mono font-bold text-blue-700">
                    {confirmation.appointmentId}
                  </span>
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 text-sm rounded-xl bg-slate-50 border border-slate-200/80 p-5">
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
                    <p className="font-semibold text-slate-900 mt-0.5">{v}</p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setConfirmation(null)}
                className="mt-6 w-full py-2.5 rounded-xl font-semibold text-sm bg-blue-700 text-white hover:bg-blue-800 transition-colors"
              >
                Book Another Appointment
              </button>
            </div>
          ) : (
            <form onSubmit={handleBooking}>
              <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm overflow-hidden">
                {/* Progress Bar */}
                <div className="h-1.5 bg-slate-100">
                  <div
                    className="h-full bg-blue-700 transition-all duration-300"
                    style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
                  />
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-bold text-[#0F2942]">
                      Step {step + 1} of {STEPS.length} — {STEPS[step]}
                    </h2>
                    <span className="text-xs font-semibold text-slate-500">
                      {Math.round(((step + 1) / STEPS.length) * 100)}% Complete
                    </span>
                  </div>

                  {formError && (
                    <div className="mb-5 rounded-xl p-3.5 bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-2.5">
                      <ExclamationCircleIcon className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <span>{formError}</span>
                    </div>
                  )}

                  {/* Step 0 */}
                  {step === 0 && (
                    <div className="space-y-5">
                      <div>
                        <label className={labelCls}>Farmer Full Name *</label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            setFormError("");
                          }}
                          placeholder="e.g., Anil Kumar"
                          required
                          className={inputCls}
                        />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className={labelCls}>Preferred Date *</label>
                          <input
                            type="date"
                            value={date}
                            onChange={(e) => {
                              setDate(e.target.value);
                              setFormError("");
                            }}
                            required
                            className={inputCls}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Preferred Time *</label>
                          <input
                            type="time"
                            value={time}
                            onChange={(e) => {
                              setTime(e.target.value);
                              setFormError("");
                            }}
                            required
                            className={inputCls}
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
                          <label className={labelCls}>Email Address *</label>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              setFormError("");
                            }}
                            placeholder="farmer@example.com"
                            required
                            className={inputCls}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Phone Number *</label>
                          <input
                            type="tel"
                            value={phone}
                            onChange={(e) => {
                              setPhone(e.target.value);
                              setFormError("");
                            }}
                            placeholder="9876543210"
                            required
                            className={inputCls}
                          />
                        </div>
                      </div>
                      <div>
                        <label className={labelCls}>Select Certified Officer *</label>
                        <div className="grid sm:grid-cols-2 gap-3 mt-1">
                          {officers
                            .filter((o) => o.available)
                            .map((o) => (
                              <label
                                key={o.name}
                                className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all duration-150 ${
                                  officer === o.name
                                    ? "border-blue-600 bg-blue-50/70 ring-2 ring-blue-600/20"
                                    : "border-slate-200 hover:border-slate-300 bg-white"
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
                                      ? "bg-blue-700 text-white"
                                      : "bg-slate-100 text-slate-700"
                                  }`}
                                >
                                  {o.name.charAt(0)}
                                </div>
                                <div>
                                  <p className="text-sm font-semibold text-slate-900 leading-tight">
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
                        <label className={labelCls}>Farm Address / Landmark *</label>
                        <input
                          type="text"
                          value={addressLine1}
                          onChange={(e) => {
                            setAddressLine1(e.target.value);
                            setFormError("");
                          }}
                          placeholder="Plot number, road, or local landmark"
                          required
                          className={inputCls}
                        />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className={labelCls}>Village / City *</label>
                          <input
                            type="text"
                            value={city}
                            onChange={(e) => {
                              setCity(e.target.value);
                              setFormError("");
                            }}
                            placeholder="e.g., Shendurjane"
                            required
                            className={inputCls}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Pincode *</label>
                          <input
                            type="text"
                            value={pincode}
                            onChange={(e) => {
                              setPincode(e.target.value);
                              setFormError("");
                            }}
                            placeholder="e.g., 412803"
                            required
                            className={inputCls}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 3 */}
                  {step === 3 && (
                    <div className="space-y-4">
                      <div className="rounded-xl p-5 bg-slate-50 border border-slate-200/80">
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
                              <p className="font-semibold text-slate-900 mt-0.5 truncate">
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
                        className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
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
                        className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-blue-700 text-white hover:bg-blue-800 shadow-sm transition-colors"
                      >
                        Continue
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={submitting}
                        className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-emerald-700 text-white hover:bg-emerald-800 shadow-sm transition-colors disabled:opacity-60"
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
