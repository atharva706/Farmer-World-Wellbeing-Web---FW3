import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";
import {
  CalendarDaysIcon,
  ClockIcon,
  BeakerIcon,
  ShieldCheckIcon,
  ClipboardDocumentCheckIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  CheckIcon,
  EnvelopeIcon,
  DevicePhoneMobileIcon,
} from "@heroicons/react/24/outline";
import Layout from "./Layout";
import SoilIrrigationGuide from "./SoilIrrigationGuide";
import SeedFertilizerGuide from "./SeedFertilizerGuide";
import MySoilBookings from "./MySoilBookings";
import { useAuth } from "../context/AuthContext";

const BASE_URL = (
  import.meta.env.VITE_BACKEND_URI || "http://localhost:3002"
).replace(/\/+$/, "");

const TABS = [
  { id: "booking", label: "Book Appointment", Icon: CalendarDaysIcon },
  { id: "my-bookings", label: "My Bookings", Icon: ClockIcon },
  {
    id: "soil-irrigation",
    label: "Soil & Irrigation Management",
    Icon: BeakerIcon,
  },
  {
    id: "seed-fertilizer",
    label: "Seed & Fertilizer Quality",
    Icon: ShieldCheckIcon,
  },
];

const STEPS = ["Farmer & Schedule", "Farm Location", "Review & Confirm"];

const TIME_SLOTS = [
  "09:00 AM - 11:00 AM",
  "11:00 AM - 01:00 PM",
  "02:00 PM - 04:00 PM",
  "04:00 PM - 06:00 PM",
];

const SoilTesting = () => {
  const { user, token } = useAuth();
  const [activeTab, setActiveTab] = useState("booking");

  const [step, setStep] = useState(0);
  const [farmerName, setFarmerName] = useState(user?.name || "");
  const [farmerEmail, setFarmerEmail] = useState(user?.email || "");
  const [contactNo, setContactNo] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [address, setAddress] = useState("");
  const [village, setVillage] = useState("");
  const [pincode, setPincode] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  const [bookings, setBookings] = useState([]);
  const [bookingsLoading, setBookingsLoading] = useState(false);
  const [bookingsError, setBookingsError] = useState("");

  const fetchBookings = useCallback(async () => {
    if (!token) {
      setBookings([]);
      setBookingsError("Please log in as a farmer to view your past bookings.");
      return;
    }

    setBookingsLoading(true);
    setBookingsError("");
    try {
      const res = await axios.get(`${BASE_URL}/api/services/my-soil-test`, {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true,
      });
      setBookings(res.data?.result || []);
    } catch (err) {
      setBookingsError(
        err.response?.data?.message ||
          err.message ||
          "Failed to load past bookings."
      );
    } finally {
      setBookingsLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const todayStr = new Date().toISOString().split("T")[0];

  const validateCurrentStep = () => {
    setFormError("");
    if (step === 0) {
      if (
        !farmerName.trim() ||
        !farmerEmail.trim() ||
        !contactNo.trim() ||
        !scheduledAt ||
        !timeSlot
      ) {
        setFormError("Please complete all farmer contact and schedule fields.");
        return false;
      }
      if (!/^\d{10}$/.test(contactNo.trim())) {
        setFormError("Please enter a valid 10-digit mobile number.");
        return false;
      }
    } else if (step === 1) {
      if (!address.trim() || !village.trim() || !pincode.trim()) {
        setFormError("Please complete farm address, village/city, and pincode.");
        return false;
      }
      if (!/^\d{6}$/.test(pincode.trim())) {
        setFormError("Please enter a valid 6-digit pincode.");
        return false;
      }
    }
    return true;
  };

  const handleNextStep = () => {
    if (validateCurrentStep()) {
      setStep((prev) => prev + 1);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    setFormError("");
    setSubmitting(true);

    const payload = {
      farmerName: farmerName.trim(),
      farmerEmail: farmerEmail.trim(),
      contactNo: contactNo.trim(),
      scheduledAt,
      timeSlot,
      farmLocation: `${address.trim()}, ${village.trim()}`,
      pincode: pincode.trim(),
    };

    try {
      if (!token) {
        throw new Error("Please log in as a farmer to book a soil test.");
      }

      const res = await axios.post(
        `${BASE_URL}/api/services/soilTestAppointment`,
        payload,
        {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        }
      );

      setConfirmation({
        appointment: res.data.appointment,
        notifications: res.data.notifications,
        displayDate: scheduledAt,
      });

      if (res.data?.appointment) {
        setBookings((prev) => [res.data.appointment, ...prev]);
      }

      setStep(0);
      setContactNo("");
      setScheduledAt("");
      setTimeSlot(TIME_SLOTS[0]);
      setAddress("");
      setVillage("");
      setPincode("");
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.message ||
        "Failed to book appointment.";
      setFormError(`Booking failed: ${msg}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      {/* Page Header & Tabs */}
      <section className="gov-page-header">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
          <p className="gov-eyebrow text-[#1B5E3A] mb-2">
            Field Diagnostics & Advisory
          </p>
          <h1 className="font-editorial text-3xl md:text-4xl font-semibold text-[#143627] mb-2">
            Soil Testing & Crop Input Advisory
          </h1>
          <p className="text-base text-[#4D5E53] max-w-2xl mb-6">
            Book a soil sample inspection appointment or explore verified guides on soil, irrigation, seed, and fertilizer quality.
          </p>

          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2">
            {TABS.map((tab) => {
              const { id, label } = tab;
              const TabIcon = tab.Icon;
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-display font-semibold transition-all cursor-pointer border ${
                    isActive
                      ? "bg-[#1B5E3A] text-white border-[#1B5E3A] shadow-sm"
                      : "bg-white text-[#143627] border-[#E3DED3] hover:border-[#1B5E3A]"
                  }`}
                >
                  <TabIcon className="w-4 h-4" />
                  {label}
                  {id === "my-bookings" && bookings.length > 0 && (
                    <span
                      className={`font-mono text-[11px] px-1.5 py-0.5 rounded-full ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-[#EEF6F0] text-[#1B5E3A]"
                      }`}
                    >
                      {bookings.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {activeTab === "booking" && (
          <div className="grid lg:grid-cols-3 gap-8 animate-fadeInUp">
            {/* Left Sidebar */}
            <div className="space-y-6">
              {/* Step Tracker */}
              <div className="gov-card p-6 border-t-4 border-t-[#1B5E3A]">
                <p className="gov-eyebrow text-[#4D5E53] mb-4 pb-2 border-b border-[#E3DED3]">
                  Booking Progress
                </p>
                <ol className="space-y-3.5">
                  {STEPS.map((label, i) => (
                    <li key={label} className="flex items-center gap-3">
                      <span
                        className={`font-mono w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-colors ${
                          i < step
                            ? "bg-[#1B5E3A] text-white"
                            : i === step
                              ? "bg-[#0F766E] text-white ring-4 ring-[#CCFBF1]"
                              : "bg-slate-50 text-[#4D5E53] border border-[#E3DED3]"
                        }`}
                      >
                        {i < step ? <CheckIcon className="w-4 h-4" /> : i + 1}
                      </span>
                      <span
                        className={`font-display text-sm ${
                          i === step
                            ? "text-[#143627] font-semibold"
                            : i < step
                              ? "text-[#1B5E3A] font-medium"
                              : "text-slate-400 font-medium"
                        }`}
                      >
                        {label}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Service Highlights */}
              <div className="gov-card p-6">
                <p className="gov-eyebrow text-[#1B5E3A] mb-4 pb-2 border-b border-[#E3DED3] flex items-center gap-2">
                  <ClipboardDocumentCheckIcon className="w-4 h-4" />
                  What Happens Next
                </p>
                <ul className="space-y-3 text-sm text-[#4D5E53]">
                  {[
                    "Instant confirmation via Email & Twilio SMS",
                    "Agricultural officer notified automatically",
                    "Soil pH, NPK & micronutrient lab analysis",
                    "Actionable fertilizer & crop recommendations",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircleIcon className="w-4 h-4 text-[#1B5E3A] flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Form / Confirmation Panel */}
            <div className="lg:col-span-2">
              {confirmation ? (
                <div className="gov-card border-t-4 border-t-[#1B5E3A] p-8">
                  <div className="text-center mb-6">
                    <div className="w-12 h-12 rounded-full bg-[#EEF6F0] border border-[#C3DEC9] flex items-center justify-center mx-auto mb-3">
                      <CheckCircleIcon className="w-7 h-7 text-[#1B5E3A]" />
                    </div>
                    <h2 className="font-display text-2xl font-bold text-[#143627]">
                      Appointment Confirmed
                    </h2>
                    <p className="text-sm text-[#4D5E53] mt-1">
                      Booking Reference:{" "}
                      <span className="font-mono font-bold text-[#1B5E3A]">
                        {confirmation.appointment?._id}
                      </span>
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 text-sm rounded-lg bg-slate-50/80 border border-slate-200 p-5 mb-5">
                    {[
                      ["Farmer Name", confirmation.appointment?.farmerName],
                      ["Date", confirmation.displayDate],
                      ["Time Slot", confirmation.appointment?.timeSlot],
                      ["Phone", confirmation.appointment?.contactNo],
                      ["Location", confirmation.appointment?.farmLocation],
                      ["Pincode", confirmation.appointment?.pincode],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <p className="text-xs font-semibold uppercase tracking-wide text-[#4D5E53]">
                          {k}
                        </p>
                        <p className="font-semibold text-[#143627] mt-0.5">{v}</p>
                      </div>
                    ))}
                  </div>

                  {/* Notification Status Badges */}
                  <div className="grid sm:grid-cols-2 gap-3 mb-6">
                    <div className="flex items-center gap-2.5 rounded-lg border border-[#E3DED3] bg-white px-4 py-3 text-xs">
                      <EnvelopeIcon className="w-4 h-4 text-[#1B5E3A]" />
                      <div>
                        <p className="font-semibold text-[#143627]">Farmer Email</p>
                        <p className="text-[#4D5E53]">
                          {confirmation.notifications?.farmerEmail || "Processed"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5 rounded-lg border border-[#E3DED3] bg-white px-4 py-3 text-xs">
                      <DevicePhoneMobileIcon className="w-4 h-4 text-[#1B5E3A]" />
                      <div>
                        <p className="font-semibold text-[#143627]">Twilio SMS</p>
                        <p className="text-[#4D5E53]">
                          {confirmation.notifications?.farmerSms || "Processed"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setConfirmation(null)}
                    className="w-full py-2.5 gov-btn-primary text-sm cursor-pointer"
                  >
                    Book Another Appointment
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBooking}>
                  <div className="gov-card overflow-hidden">
                    {/* Progress Bar */}
                    <div className="h-1.5 bg-[#E3DED3]">
                      <div
                        className="h-full bg-gradient-to-r from-[#1B5E3A] to-[#0F766E] transition-all duration-300"
                        style={{
                          width: `${((step + 1) / STEPS.length) * 100}%`,
                        }}
                      />
                    </div>

                    <div className="p-6 sm:p-8">
                      <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#E3DED3]">
                        <h2 className="font-display text-lg font-bold text-[#143627]">
                          Step {step + 1} of {STEPS.length} — {STEPS[step]}
                        </h2>
                        <span className="font-mono text-xs font-semibold text-[#1B5E3A]">
                          {Math.round(((step + 1) / STEPS.length) * 100)}%
                        </span>
                      </div>

                      {formError && (
                        <div className="mb-5 rounded-md p-3.5 bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-sm flex items-start gap-2.5">
                          <ExclamationCircleIcon className="w-5 h-5 flex-shrink-0 mt-0.5" />
                          <span>{formError}</span>
                        </div>
                      )}

                      {/* Step 0: Farmer & Schedule */}
                      {step === 0 && (
                        <div className="space-y-5">
                          <div>
                            <label className="gov-label">Farmer Full Name *</label>
                            <input
                              type="text"
                              value={farmerName}
                              onChange={(e) => {
                                setFarmerName(e.target.value);
                                setFormError("");
                              }}
                              placeholder="e.g., Anil Kumar"
                              className="gov-input"
                              required
                            />
                          </div>

                          <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                              <label className="gov-label">Email Address *</label>
                              <input
                                type="email"
                                value={farmerEmail}
                                onChange={(e) => {
                                  setFarmerEmail(e.target.value);
                                  setFormError("");
                                }}
                                placeholder="farmer@example.com"
                                className="gov-input"
                                required
                              />
                            </div>
                            <div>
                              <label className="gov-label">Mobile Number *</label>
                              <input
                                type="tel"
                                maxLength={10}
                                value={contactNo}
                                onChange={(e) => {
                                  setContactNo(e.target.value.replace(/\D/g, ""));
                                  setFormError("");
                                }}
                                placeholder="10-digit mobile number"
                                className="gov-input"
                                required
                              />
                            </div>
                          </div>

                          <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                              <label className="gov-label">Preferred Date *</label>
                              <input
                                type="date"
                                min={todayStr}
                                value={scheduledAt}
                                onChange={(e) => {
                                  setScheduledAt(e.target.value);
                                  setFormError("");
                                }}
                                className="gov-input"
                                required
                              />
                            </div>
                            <div>
                              <label className="gov-label">Preferred Time Slot *</label>
                              <select
                                value={timeSlot}
                                onChange={(e) => {
                                  setTimeSlot(e.target.value);
                                  setFormError("");
                                }}
                                className="gov-input"
                                required
                              >
                                {TIME_SLOTS.map((slot) => (
                                  <option key={slot} value={slot}>
                                    {slot}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Step 1: Farm Location */}
                      {step === 1 && (
                        <div className="space-y-5">
                          <div>
                            <label className="gov-label">
                              Farm Address / Survey No. / Landmark *
                            </label>
                            <input
                              type="text"
                              value={address}
                              onChange={(e) => {
                                setAddress(e.target.value);
                                setFormError("");
                              }}
                              placeholder="Plot no., road, or landmark"
                              className="gov-input"
                              required
                            />
                          </div>

                          <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                              <label className="gov-label">Village / City *</label>
                              <input
                                type="text"
                                value={village}
                                onChange={(e) => {
                                  setVillage(e.target.value);
                                  setFormError("");
                                }}
                                placeholder="e.g., Shendurjane"
                                className="gov-input"
                                required
                              />
                            </div>
                            <div>
                              <label className="gov-label">Pincode *</label>
                              <input
                                type="text"
                                maxLength={6}
                                value={pincode}
                                onChange={(e) => {
                                  setPincode(e.target.value.replace(/\D/g, ""));
                                  setFormError("");
                                }}
                                placeholder="e.g., 412803"
                                className="gov-input"
                                required
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Step 2: Review & Confirm */}
                      {step === 2 && (
                        <div className="space-y-4">
                          <div className="rounded-lg p-5 bg-slate-50/80 border border-slate-200">
                            <p className="text-xs font-bold uppercase tracking-wider text-[#4D5E53] mb-4">
                              Review Your Appointment
                            </p>
                            <div className="grid sm:grid-cols-2 gap-3.5 text-sm">
                              {[
                                ["Farmer Name", farmerName],
                                ["Email", farmerEmail],
                                ["Mobile", contactNo],
                                ["Date", scheduledAt],
                                ["Time Slot", timeSlot],
                                ["Address", address],
                                ["Village / City", village],
                                ["Pincode", pincode],
                              ].map(([k, v]) => (
                                <div key={k}>
                                  <p className="text-xs font-semibold uppercase tracking-wide text-[#4D5E53]">
                                    {k}
                                  </p>
                                  <p className="font-semibold text-[#143627] mt-0.5 truncate">
                                    {v}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                          <p className="text-xs text-[#4D5E53]">
                            Confirming will save your appointment, notify the agricultural department officer by email, and send you confirmation via email and SMS.
                          </p>
                        </div>
                      )}

                      {/* Navigation Buttons */}
                      <div className="flex justify-between items-center mt-8 pt-5 border-t border-[#E3DED3]">
                        {step > 0 ? (
                          <button
                            type="button"
                            onClick={() => {
                              setFormError("");
                              setStep((prev) => prev - 1);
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
                            className="px-6 py-2.5 gov-btn-primary text-sm disabled:opacity-60 cursor-pointer"
                          >
                            {submitting ? "Booking..." : "Confirm Appointment"}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}

        {activeTab === "my-bookings" && (
          <MySoilBookings
            appointments={bookings}
            loading={bookingsLoading}
            error={bookingsError}
            onBookClick={() => setActiveTab("booking")}
          />
        )}
        {activeTab === "soil-irrigation" && <SoilIrrigationGuide />}
        {activeTab === "seed-fertilizer" && <SeedFertilizerGuide />}
      </div>
    </Layout>
  );
};

export default SoilTesting;