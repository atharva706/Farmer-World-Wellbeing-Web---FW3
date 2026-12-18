import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  MagnifyingGlassIcon,
  ArrowsUpDownIcon,
  MapPinIcon,
  BuildingStorefrontIcon,
  PhoneIcon,
  CheckBadgeIcon,
  ChevronRightIcon,
  ExclamationCircleIcon,
  ClipboardDocumentIcon,
  CheckIcon,
  TruckIcon,
} from "@heroicons/react/24/outline";
import Layout from "./Layout";
import { useAuth } from "../context/AuthContext";

const BASE_URL = (
  import.meta.env.VITE_BACKEND_URI || "http://localhost:3002"
).replace(/\/+$/, "");

const CROP_SORT_OPTIONS = [
  { value: "name", label: "Crop Name (A–Z)" },
  { value: "price_desc", label: "Avg Price: High to Low" },
  { value: "price_asc", label: "Avg Price: Low to High" },
];

const DISTRICT_SORT_OPTIONS = [
  { value: "price_desc", label: "Price: High to Low" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "name", label: "District Name (A–Z)" },
];

const CATEGORY_BADGES = {
  Spices: "bg-amber-50 text-amber-900 border-amber-200",
  "Cash Crop": "bg-[#EEF6F0] text-[#143627] border-[#C3DEC9]",
  Oilseed: "bg-sky-50 text-sky-900 border-sky-200",
};

const formatINR = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN")}`;

const MyMarket = () => {
  const { token } = useAuth();

  // Step 1: Crops
  const [crops, setCrops] = useState([]);
  const [cropsLoading, setCropsLoading] = useState(false);
  const [cropsError, setCropsError] = useState("");
  const [cropSort, setCropSort] = useState("name");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCrop, setSelectedCrop] = useState(null);

  // Step 2: States
  const [states, setStates] = useState([]);
  const [statesLoading, setStatesLoading] = useState(false);
  const [statesError, setStatesError] = useState("");
  const [selectedState, setSelectedState] = useState(null);

  // Step 3: Districts & Traders
  const [districts, setDistricts] = useState([]);
  const [districtsLoading, setDistrictsLoading] = useState(false);
  const [districtsError, setDistrictsError] = useState("");
  const [districtSort, setDistrictSort] = useState("price_desc");
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [traderFilter, setTraderFilter] = useState("All");
  const [copiedPhone, setCopiedPhone] = useState("");

  // Fetch crops whenever sort or search changes
  useEffect(() => {
    if (!token) {
      setCropsError("Please log in with a farmer account to view My Market.");
      return;
    }

    let cancelled = false;
    const fetchCrops = async () => {
      setCropsLoading(true);
      setCropsError("");
      try {
        const res = await axios.get(`${BASE_URL}/api/services/my-market/crops`, {
          params: { sortBy: cropSort, search: searchQuery },
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!cancelled) {
          setCrops(res.data?.crops || []);
        }
      } catch (err) {
        if (!cancelled) {
          setCropsError(
            err.response?.data?.message ||
              err.message ||
              "Unable to fetch crop market data."
          );
        }
      } finally {
        if (!cancelled) {
          setCropsLoading(false);
        }
      }
    };

    fetchCrops();
    return () => {
      cancelled = true;
    };
  }, [token, cropSort, searchQuery]);

  // Fetch states when a crop is selected
  useEffect(() => {
    if (!token || !selectedCrop?.cropSlug) {
      setStates([]);
      return;
    }

    let cancelled = false;
    const fetchStates = async () => {
      setStatesLoading(true);
      setStatesError("");
      try {
        const res = await axios.get(
          `${BASE_URL}/api/services/my-market/crops/${selectedCrop.cropSlug}/states`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (!cancelled) {
          setStates(res.data?.states || []);
        }
      } catch (err) {
        if (!cancelled) {
          setStates([]);
          setStatesError(
            err.response?.data?.message ||
              err.message ||
              "Unable to load states for this crop."
          );
        }
      } finally {
        if (!cancelled) {
          setStatesLoading(false);
        }
      }
    };

    fetchStates();
    return () => {
      cancelled = true;
    };
  }, [token, selectedCrop?.cropSlug]);

  // Fetch districts & traders when a state is selected
  useEffect(() => {
    if (!token || !selectedCrop?.cropSlug || !selectedState?.stateSlug) {
      setDistricts([]);
      return;
    }

    let cancelled = false;
    const fetchDistricts = async () => {
      setDistrictsLoading(true);
      setDistrictsError("");
      try {
        const res = await axios.get(
          `${BASE_URL}/api/services/my-market/crops/${selectedCrop.cropSlug}/states/${selectedState.stateSlug}/districts`,
          {
            params: { sortBy: districtSort },
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        if (!cancelled) {
          const list = res.data?.districts || [];
          setDistricts(list);
          setSelectedDistrict((prev) => {
            if (prev && list.some((d) => d._id === prev._id)) {
              return list.find((d) => d._id === prev._id);
            }
            return list[0] || null;
          });
        }
      } catch (err) {
        if (!cancelled) {
          setDistricts([]);
          setSelectedDistrict(null);
          setDistrictsError(
            err.response?.data?.message ||
              err.message ||
              "Unable to load district prices."
          );
        }
      } finally {
        if (!cancelled) {
          setDistrictsLoading(false);
        }
      }
    };

    fetchDistricts();
    return () => {
      cancelled = true;
    };
  }, [token, selectedCrop?.cropSlug, selectedState?.stateSlug, districtSort]);

  const handleSelectCrop = (crop) => {
    setSelectedCrop(crop);
    setSelectedState(null);
    setSelectedDistrict(null);
    setDistricts([]);
    setTraderFilter("All");
  };

  const handleSelectState = (stateItem) => {
    setSelectedState(stateItem);
    setSelectedDistrict(null);
    setTraderFilter("All");
  };

  const handleCopyPhone = async (phone) => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopiedPhone(phone);
      setTimeout(() => setCopiedPhone(""), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const visibleTraders = (selectedDistrict?.traders || []).filter((t) =>
    traderFilter === "All" ? true : t.type === traderFilter
  );

  return (
    <Layout>
      {/* Page Header */}
      <section className="gov-page-header">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <p className="gov-eyebrow text-[#B45309] mb-2">
            At Harvest · Transparent Mandi Rates
          </p>
          <h1 className="font-editorial text-3xl md:text-4xl font-semibold text-[#143627] mb-2">
            My Market
          </h1>
          <p className="text-base text-[#4D5E53] max-w-2xl">
            Browse crop-wise mandi prices in ₹ per quintal across states and districts, and directly contact verified wholesalers and distributors.
          </p>

          {/* Interactive Breadcrumb */}
          <div className="mt-6 flex flex-wrap items-center gap-2 text-xs font-mono">
            <button
              type="button"
              onClick={() => {
                setSelectedCrop(null);
                setSelectedState(null);
                setSelectedDistrict(null);
              }}
              className={`px-3 py-1.5 rounded-full border transition-colors cursor-pointer ${
                !selectedCrop
                  ? "bg-[#143627] text-white border-[#143627]"
                  : "bg-[#EEF6F0] text-[#1B5E3A] border-[#C3DEC9] hover:bg-[#E1F0E5]"
              }`}
            >
              1. Select Crop
            </button>

            {selectedCrop && (
              <>
                <ChevronRightIcon className="w-4 h-4 text-[#8B978F]" />
                <button
                  type="button"
                  onClick={() => {
                    setSelectedState(null);
                    setSelectedDistrict(null);
                  }}
                  className={`px-3 py-1.5 rounded-full border transition-colors cursor-pointer ${
                    !selectedState
                      ? "bg-[#143627] text-white border-[#143627]"
                      : "bg-[#EEF6F0] text-[#1B5E3A] border-[#C3DEC9] hover:bg-[#E1F0E5]"
                  }`}
                >
                  2. {selectedCrop.cropName} · States
                </button>
              </>
            )}

            {selectedState && (
              <>
                <ChevronRightIcon className="w-4 h-4 text-[#8B978F]" />
                <span className="px-3 py-1.5 rounded-full border bg-[#143627] text-white border-[#143627]">
                  3. {selectedState.state} · Districts &amp; Traders
                </span>
              </>
            )}
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* STEP 1: CROP-WISE SORTING & SELECTION */}
        <section className="space-y-5">
          <div className="gov-card p-5 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <MagnifyingGlassIcon className="w-4 h-4 text-[#5A6B60] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search crops (e.g., Turmeric, Cotton, Sugarcane)..."
                className="gov-input pl-10"
              />
            </div>

            <div className="flex items-center gap-2 sm:w-64">
              <ArrowsUpDownIcon className="w-4 h-4 text-[#1B5E3A] flex-shrink-0" />
              <select
                value={cropSort}
                onChange={(e) => setCropSort(e.target.value)}
                aria-label="Sort crops"
                className="gov-input"
              >
                {CROP_SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {cropsLoading ? (
            <div className="gov-card p-8 text-center text-sm text-[#4D5E53]">
              Loading crops and mandi averages...
            </div>
          ) : cropsError ? (
            <div className="rounded-xl p-4 border border-[#FECACA] bg-[#FEF2F2] text-[#991B1B] flex items-center gap-3 text-sm">
              <ExclamationCircleIcon className="w-5 h-5 flex-shrink-0" />
              <span>{cropsError}</span>
            </div>
          ) : crops.length === 0 ? (
            <div className="gov-card p-8 text-center">
              <p className="font-display font-semibold text-[#143627]">
                No crops matched your search.
              </p>
              <p className="text-xs text-[#4D5E53] mt-1">
                Try searching for Turmeric, Cotton, Sugarcane, or Soybean.
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {crops.map((crop) => {
                const isSelected = selectedCrop?.cropSlug === crop.cropSlug;
                const badgeCls =
                  CATEGORY_BADGES[crop.category] ||
                  "bg-slate-50 text-slate-800 border-slate-200";
                return (
                  <button
                    key={crop.cropSlug}
                    type="button"
                    onClick={() => handleSelectCrop(crop)}
                    className={`text-left p-5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                      isSelected
                        ? "bg-[#EEF6F0] border-[#1B5E3A] ring-2 ring-[#1B5E3A]/30 shadow-md"
                        : "gov-card-interactive hover:border-[#1B5E3A]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className={`font-mono text-[10.5px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${badgeCls}`}
                        >
                          {crop.category}
                        </span>
                        <span className="font-mono text-[11px] text-[#5A6B60]">
                          {crop.statesCount} {crop.statesCount === 1 ? "State" : "States"}
                        </span>
                      </div>

                      <h2 className="font-display text-lg font-bold text-[#143627]">
                        {crop.cropName}
                      </h2>
                      <p className="text-xs text-[#4D5E53] mt-0.5">
                        {crop.variety}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#E3DED3]">
                      <p className="text-[11px] uppercase tracking-wider font-semibold text-[#5A6B60]">
                        Avg Mandi Rate
                      </p>
                      <p className="gov-stat-value text-xl font-extrabold text-[#1B5E3A] mt-0.5">
                        {formatINR(crop.avgPrice)}{" "}
                        <span className="text-xs font-medium text-[#4D5E53]">
                          / Quintal
                        </span>
                      </p>
                      <p className="font-mono text-[11px] text-[#5A6B60] mt-1">
                        Range: {formatINR(crop.minPrice)} – {formatINR(crop.maxPrice)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* STEP 2: STATE-WISE SELECTION FOR SELECTED CROP */}
        {selectedCrop && (
          <section className="space-y-4 animate-fadeInUp">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-[#E3DED3]">
              <div>
                <p className="gov-eyebrow text-[#1B5E3A]">
                  Step 2 · State-wise Rates
                </p>
                <h2 className="font-editorial text-2xl font-semibold text-[#143627]">
                  Select State for {selectedCrop.cropName}
                </h2>
              </div>
              <p className="text-xs font-mono text-[#5A6B60]">
                All prices in ₹ per Quintal (100 kg)
              </p>
            </div>

            {statesLoading ? (
              <div className="gov-card p-6 text-center text-sm text-[#4D5E53]">
                Loading states for {selectedCrop.cropName}...
              </div>
            ) : statesError ? (
              <div className="rounded-xl p-4 border border-[#FECACA] bg-[#FEF2F2] text-[#991B1B] flex items-center gap-3 text-sm">
                <ExclamationCircleIcon className="w-5 h-5 flex-shrink-0" />
                <span>{statesError}</span>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {states.map((st) => {
                  const isActive = selectedState?.stateSlug === st.stateSlug;
                  return (
                    <button
                      key={st.stateSlug}
                      type="button"
                      onClick={() => handleSelectState(st)}
                      className={`text-left p-5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                        isActive
                          ? "bg-[#143627] text-white border-[#143627] shadow-md"
                          : "gov-card-interactive hover:border-[#1B5E3A]"
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <MapPinIcon
                            className={`w-4 h-4 ${
                              isActive ? "text-[#FCD34D]" : "text-[#1B5E3A]"
                            }`}
                          />
                          <h3
                            className={`font-display font-bold text-base ${
                              isActive ? "text-white" : "text-[#143627]"
                            }`}
                          >
                            {st.state}
                          </h3>
                        </div>
                        <p
                          className={`text-xs mt-1 ${
                            isActive ? "text-stone-200" : "text-[#4D5E53]"
                          }`}
                        >
                          {st.districtCount}{" "}
                          {st.districtCount === 1 ? "District" : "Districts"} · Avg{" "}
                          {formatINR(st.avgPrice)} / qtl
                        </p>
                        <p
                          className={`font-mono text-[11px] mt-1 ${
                            isActive ? "text-[#A7F3D0]" : "text-[#5A6B60]"
                          }`}
                        >
                          {formatINR(st.minPrice)} – {formatINR(st.maxPrice)} / qtl
                        </p>
                      </div>
                      <ChevronRightIcon
                        className={`w-5 h-5 flex-shrink-0 ${
                          isActive ? "text-[#FCD34D]" : "text-[#8B978F]"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* STEP 3 & 4: DISTRICT-WISE PRICES & 4-5 DISTRIBUTORS / WHOLESALERS */}
        {selectedCrop && selectedState && (
          <section className="space-y-6 animate-fadeInUp">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 border-b border-[#E3DED3]">
              <div>
                <p className="gov-eyebrow text-[#B45309]">
                  Step 3 · District Prices &amp; Buyer Contacts
                </p>
                <h2 className="font-editorial text-2xl font-semibold text-[#143627]">
                  {selectedCrop.cropName} in {selectedState.state}
                </h2>
              </div>

              <div className="flex items-center gap-2 sm:w-60">
                <ArrowsUpDownIcon className="w-4 h-4 text-[#1B5E3A] flex-shrink-0" />
                <select
                  value={districtSort}
                  onChange={(e) => setDistrictSort(e.target.value)}
                  aria-label="Sort districts"
                  className="gov-input"
                >
                  {DISTRICT_SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {districtsLoading ? (
              <div className="gov-card p-8 text-center text-sm text-[#4D5E53]">
                Loading district rates and verified traders...
              </div>
            ) : districtsError ? (
              <div className="rounded-xl p-4 border border-[#FECACA] bg-[#FEF2F2] text-[#991B1B] flex items-center gap-3 text-sm">
                <ExclamationCircleIcon className="w-5 h-5 flex-shrink-0" />
                <span>{districtsError}</span>
              </div>
            ) : (
              <div className="grid lg:grid-cols-12 gap-6 items-start">
                {/* District Price List (5 cols) */}
                <div className="lg:col-span-5 space-y-3">
                  <p className="gov-eyebrow text-[#5A6B60]">
                    District Mandi Rates (₹ / Quintal)
                  </p>
                  {districts.map((dist) => {
                    const isSelected = selectedDistrict?._id === dist._id;
                    return (
                      <button
                        key={dist._id}
                        type="button"
                        onClick={() => {
                          setSelectedDistrict(dist);
                          setTraderFilter("All");
                        }}
                        className={`w-full text-left p-5 rounded-xl border transition-all cursor-pointer ${
                          isSelected
                            ? "bg-[#EEF6F0] border-[#1B5E3A] ring-2 ring-[#1B5E3A]/25 shadow-sm"
                            : "gov-card-interactive hover:border-[#1B5E3A]"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="font-display text-base font-bold text-[#143627]">
                              {dist.district} District
                            </h3>
                            <p className="text-xs text-[#4D5E53] mt-0.5">
                              {dist.mandiName}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="gov-stat-value text-xl font-extrabold text-[#1B5E3A]">
                              {formatINR(dist.pricePerQuintal)}
                            </p>
                            <p className="font-mono text-[10.5px] text-[#5A6B60]">
                              per Quintal
                            </p>
                          </div>
                        </div>

                        <div className="mt-3 pt-3 border-t border-[#E3DED3] flex flex-wrap items-center justify-between gap-2 text-xs text-[#4D5E53]">
                          <span className="font-mono">
                            Min {formatINR(dist.minPricePerQuintal)} · Max{" "}
                            {formatINR(dist.maxPricePerQuintal)}
                          </span>
                          {dist.mspPerQuintal ? (
                            <span className="font-mono px-2 py-0.5 rounded bg-[#FEF6E6] text-[#92400E] border border-[#F6D79A]">
                              MSP/FRP: {formatINR(dist.mspPerQuintal)}
                            </span>
                          ) : (
                            <span className="font-mono text-[#1B5E3A] font-semibold">
                              {dist.traders?.length || 0} Contacts
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* District Distributors & Wholesalers Panel (7 cols) */}
                <div className="lg:col-span-7">
                  {selectedDistrict && (
                    <div className="gov-card overflow-hidden border-t-4 border-t-[#B45309]">
                      <div className="gov-panel-header px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <p className="gov-eyebrow text-[#B45309]">
                            Direct Buyer Contacts · {selectedDistrict.district}
                          </p>
                          <h3 className="font-display text-lg font-bold text-[#143627] mt-0.5">
                            Distributors &amp; Wholesalers ({selectedDistrict.traders?.length || 0})
                          </h3>
                        </div>

                        <div className="flex items-center gap-1.5">
                          {["All", "Wholesaler", "Distributor"].map((role) => (
                            <button
                              key={role}
                              type="button"
                              onClick={() => setTraderFilter(role)}
                              className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                                traderFilter === role
                                  ? "bg-[#143627] text-white border-[#143627]"
                                  : "bg-white text-[#4D5E53] border-[#D5DDD7] hover:border-[#1B5E3A]"
                              }`}
                            >
                              {role}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="p-5 sm:p-6 space-y-3.5">
                        {visibleTraders.length === 0 ? (
                          <p className="text-sm text-[#4D5E53] text-center py-6">
                            No {traderFilter.toLowerCase()} contacts listed for this district.
                          </p>
                        ) : (
                          visibleTraders.map((trader, idx) => {
                            const isDistributor = trader.type === "Distributor";
                            const isCopied = copiedPhone === trader.phone;
                            return (
                              <div
                                key={trader._id || `${trader.phone}-${idx}`}
                                className="rounded-xl border border-[#DCE4DC] bg-[#F8FAF8] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                              >
                                <div className="space-y-1 min-w-0">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span
                                      className={`font-mono inline-flex items-center gap-1 text-[10.5px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                                        isDistributor
                                          ? "bg-[#FEF6E6] text-[#92400E] border-[#F6D79A]"
                                          : "bg-[#EEF6F0] text-[#1B5E3A] border-[#C3DEC9]"
                                      }`}
                                    >
                                      {isDistributor ? (
                                        <TruckIcon className="w-3 h-3" />
                                      ) : (
                                        <BuildingStorefrontIcon className="w-3 h-3" />
                                      )}
                                      {trader.type}
                                    </span>
                                    {trader.verified && (
                                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#15803D]">
                                        <CheckBadgeIcon className="w-3.5 h-3.5" />
                                        Verified
                                      </span>
                                    )}
                                  </div>

                                  <h4 className="font-display font-bold text-sm sm:text-base text-[#143627]">
                                    {trader.businessName}
                                  </h4>
                                  <p className="text-xs font-medium text-[#3B4B41]">
                                    Contact: {trader.name}
                                  </p>
                                  <p className="text-xs text-[#5A6B60] flex items-start gap-1.5">
                                    <MapPinIcon className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-[#1B5E3A]" />
                                    <span>{trader.marketAddress}</span>
                                  </p>
                                </div>

                                <div className="flex sm:flex-col items-center sm:items-end gap-2 flex-shrink-0">
                                  <a
                                    href={`tel:${trader.phone}`}
                                    className="inline-flex items-center gap-1.5 px-4 py-2 gov-btn-primary text-xs font-mono font-bold rounded-lg"
                                  >
                                    <PhoneIcon className="w-3.5 h-3.5" />
                                    {trader.phone}
                                  </a>

                                  <button
                                    type="button"
                                    onClick={() => handleCopyPhone(trader.phone)}
                                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[#4D5E53] hover:text-[#143627] px-2 py-1 rounded border border-[#D5DDD7] bg-white cursor-pointer"
                                  >
                                    {isCopied ? (
                                      <>
                                        <CheckIcon className="w-3.5 h-3.5 text-[#15803D]" />
                                        Copied
                                      </>
                                    ) : (
                                      <>
                                        <ClipboardDocumentIcon className="w-3.5 h-3.5" />
                                        Copy No.
                                      </>
                                    )}
                                  </button>
                                </div>
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </section>
        )}
      </main>
    </Layout>
  );
};

export default MyMarket;
