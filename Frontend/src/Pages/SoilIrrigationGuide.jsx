import React from "react";
import {
  BeakerIcon,
  SunIcon,
  CheckCircleIcon,
  InformationCircleIcon,
} from "@heroicons/react/24/outline";

const PH_RANGES = [
  {
    range: "Below 6.0 (Acidic)",
    impact: "Reduces Phosphorus, Calcium & Magnesium uptake",
    action: "Apply agricultural lime (CaCO₃) and well-decomposed compost",
    badge: "bg-amber-50 text-amber-800 border-amber-200",
  },
  {
    range: "6.0 – 7.5 (Optimal)",
    impact: "Best availability for major NPK and micronutrients",
    action: "Maintain with balanced crop rotation and organic manure",
    badge: "bg-[#ECFDF5] text-[#15803D] border-[#A7F3D0]",
  },
  {
    range: "Above 7.5 (Alkaline)",
    impact: "Locks out Iron, Zinc & Boron; slows root growth",
    action: "Apply gypsum, green manure, or sulfur-based amendments",
    badge: "bg-rose-50 text-rose-800 border-rose-200",
  },
];

const IRRIGATION_METHODS = [
  {
    title: "Drip Irrigation",
    saving: "Saves 40–60% water",
    bestFor: "Vegetables, orchards, sugarcane, cotton",
    points: [
      "Delivers water directly to the root zone",
      "Supports fertigation (water-soluble fertilizers)",
      "Minimizes weed growth and evaporation loss",
    ],
  },
  {
    title: "Sprinkler Irrigation",
    saving: "Saves 30–40% water",
    bestFor: "Wheat, pulses, oilseeds, uneven land",
    points: [
      "Simulates light rainfall across the field",
      "Suitable for sandy soils with high infiltration",
      "Helps protect crops from light frost and heat stress",
    ],
  },
  {
    title: "Furrow & Check Basin",
    saving: "Traditional / Low Setup Cost",
    bestFor: "Paddy, row crops on leveled fields",
    points: [
      "Requires proper laser land leveling to avoid waterlogging",
      "Irrigate alternate furrows to reduce water use",
      "Always provide drainage channels during monsoon",
    ],
  },
];

const CRITICAL_STAGES = [
  "Crown Root Initiation (CRI) & tillering in cereals (20–25 days after sowing)",
  "Flowering & pod/panicle initiation — moisture stress here cuts yield sharply",
  "Grain filling / fruit development stage — keep moisture steady, avoid flooding",
  "Apply crop-residue mulch (5–7 cm) to cut soil evaporation by up to 25%",
];

const SoilIrrigationGuide = () => {
  return (
    <div className="space-y-8 animate-fadeInUp">
      {/* Soil pH & Health Management */}
      <section className="gov-card p-6 sm:p-8 border-t-4 border-t-[#1B5E3A]">
        <div className="mb-6">
          <p className="gov-eyebrow text-[#1B5E3A] flex items-center gap-2 mb-1.5">
            <BeakerIcon className="w-4 h-4" />
            Soil Health & pH Balance
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#143627]">
            Soil Management Guidelines
          </h2>
          <p className="text-sm text-[#4D5E53] mt-1">
            Use your Soil Health Card pH and NPK readings to correct imbalances before sowing.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {PH_RANGES.map((item) => (
            <div
              key={item.range}
              className="rounded-lg border border-[#E3DED3] bg-[#FAF8F3] p-5 flex flex-col justify-between"
            >
              <div>
                <span
                  className={`inline-block font-mono text-xs font-semibold px-2.5 py-1 rounded-full border mb-3 ${item.badge}`}
                >
                  {item.range}
                </span>
                <p className="text-sm font-semibold text-[#143627] mb-2">
                  {item.impact}
                </p>
              </div>
              <p className="text-xs text-[#4D5E53] pt-3 border-t border-[#E3DED3]">
                <strong className="text-[#18241D]">Action:</strong> {item.action}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Irrigation Methods */}
      <section className="gov-card p-6 sm:p-8">
        <div className="mb-6">
          <p className="gov-eyebrow text-[#0F766E] flex items-center gap-2 mb-1.5">
            <SunIcon className="w-4 h-4" />
            Water Efficiency
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#143627]">
            Irrigation Management Practices
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {IRRIGATION_METHODS.map((method) => (
            <div key={method.title} className="gov-card-interactive p-5">
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="font-display text-base font-bold text-[#143627]">
                  {method.title}
                </h3>
                <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-[#EEF6F0] text-[#1B5E3A] border border-[#C3DEC9]">
                  {method.saving}
                </span>
              </div>
              <p className="text-xs text-[#4D5E53] mb-4">
                <strong>Best for:</strong> {method.bestFor}
              </p>
              <ul className="space-y-2 text-xs text-[#18241D]">
                {method.points.map((pt) => (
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

      {/* Critical Watering & Moisture Conservation */}
      <section className="gov-card p-6 sm:p-8 bg-[#F7F5EE]">
        <p className="gov-eyebrow text-[#B45309] flex items-center gap-2 mb-2">
          <InformationCircleIcon className="w-4 h-4" />
          Scheduling & Conservation
        </p>
        <h3 className="font-display text-lg font-bold text-[#143627] mb-4">
          Key Irrigation & Moisture Tips
        </h3>
        <div className="grid sm:grid-cols-2 gap-3">
          {CRITICAL_STAGES.map((tip) => (
            <div
              key={tip}
              className="flex items-start gap-2.5 bg-white border border-[#E3DED3] rounded-lg p-3.5 text-sm text-[#18241D]"
            >
              <CheckCircleIcon className="w-4 h-4 text-[#1B5E3A] flex-shrink-0 mt-0.5" />
              <span>{tip}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default SoilIrrigationGuide;