import React from "react";
import {
  ShieldCheckIcon,
  SparklesIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";

const SEED_CHECKS = [
  {
    title: "Certification Tag",
    detail: "Look for an intact Blue tag (Certified Seed) or White tag (Foundation Seed) stitched to the bag.",
  },
  {
    title: "Germination & Purity %",
    detail: "Verify minimum germination (typically 80–85%+) and physical purity printed on the label.",
  },
  {
    title: "Lot Number & Validity",
    detail: "Check test date and validity period (usually 9 months from testing); avoid expired seed lots.",
  },
  {
    title: "Home Germination Check",
    detail: "Before sowing, test 100 seeds in a damp cloth for 5–7 days to confirm actual sprout rate.",
  },
];

const FERTILIZER_PRACTICES = [
  {
    title: "Soil-Test Based NPK",
    tag: "4R Principle",
    points: [
      "Apply Right Source, Right Rate, Right Time, and Right Place",
      "Avoid blanket DAP/Urea overuse without checking soil phosphorus & potash",
      "Add Zinc (ZnSO₄) or Boron only when soil tests show deficiency",
    ],
  },
  {
    title: "Split Nitrogen Application",
    tag: "Higher Uptake",
    points: [
      "Apply Urea in 2–3 split doses instead of all at sowing",
      "Prefer Neem-Coated Urea to slow nitrogen leaching loss",
      "Top-dress when soil is moist, never during heavy rain",
    ],
  },
  {
    title: "Organic & Bio-Fertilizers",
    tag: "Soil Life",
    points: [
      "Mix 4–5 tonnes/acre of well-rotted FYM or vermicompost before tillage",
      "Use Rhizobium / Azotobacter / PSB seed treatment for better root uptake",
      "Rotate legumes with cereals to naturally restore nitrogen",
    ],
  },
];

const QUALITY_ALERTS = [
  "Always buy from licensed agri-dealers and collect a GST bill with batch number.",
  "Reject torn, re-stitched, or moisture-caked fertilizer and seed bags.",
  "Quick urea check: pure urea dissolves completely in clean water and feels cool to touch.",
  "Store bags on wooden pallets off the floor in a cool, dry, ventilated shed.",
];

const SeedFertilizerGuide = () => {
  return (
    <div className="space-y-8 animate-fadeInUp">
      {/* Seed Quality Verification */}
      <section className="gov-card p-6 sm:p-8 border-t-4 border-t-[#1B5E3A]">
        <div className="mb-6">
          <p className="gov-eyebrow text-[#1B5E3A] flex items-center gap-2 mb-1.5">
            <ShieldCheckIcon className="w-4 h-4" />
            Certified Input Standards
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#143627]">
            Seed Quality Verification
          </h2>
          <p className="text-sm text-[#4D5E53] mt-1">
            Inspect every seed packet before sowing to ensure uniform germination and healthy crop stand.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {SEED_CHECKS.map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-slate-200 bg-slate-50/80 p-5"
            >
              <h3 className="font-display text-sm font-bold text-[#143627] mb-1.5 flex items-center gap-2">
                <CheckCircleIcon className="w-4 h-4 text-[#1B5E3A] flex-shrink-0" />
                {item.title}
              </h3>
              <p className="text-xs text-[#4D5E53] leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Fertilizer Quality & Nutrient Management */}
      <section className="gov-card p-6 sm:p-8">
        <div className="mb-6">
          <p className="gov-eyebrow text-[#0F766E] flex items-center gap-2 mb-1.5">
            <SparklesIcon className="w-4 h-4" />
            Balanced Nutrition
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#143627]">
            Fertilizer Quality & Application Guide
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {FERTILIZER_PRACTICES.map((item) => (
            <div key={item.title} className="gov-card-interactive p-5">
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="font-display text-base font-bold text-[#143627]">
                  {item.title}
                </h3>
                <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-[#EEF6F0] text-[#1B5E3A] border border-[#C3DEC9]">
                  {item.tag}
                </span>
              </div>
              <ul className="space-y-2 text-xs text-[#18241D]">
                {item.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircleIcon className="w-4 h-4 text-[#1B5E3A] flex-shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Spotting Fake Inputs & Storage */}
      <section className="gov-card p-6 sm:p-8 bg-[#FEF6E6]/60 border-[#FDE68A]">
        <p className="gov-eyebrow text-[#B45309] flex items-center gap-2 mb-2">
          <ExclamationTriangleIcon className="w-4 h-4" />
          Quality & Storage Precautions
        </p>
        <h3 className="font-display text-lg font-bold text-[#143627] mb-4">
          How to Avoid Adulterated Inputs
        </h3>
        <div className="grid sm:grid-cols-2 gap-3">
          {QUALITY_ALERTS.map((alert) => (
            <div
              key={alert}
              className="flex items-start gap-2.5 bg-white border border-[#E3DED3] rounded-lg p-3.5 text-sm text-[#18241D]"
            >
              <CheckCircleIcon className="w-4 h-4 text-[#B45309] flex-shrink-0 mt-0.5" />
              <span>{alert}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default SeedFertilizerGuide;