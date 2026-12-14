import "dotenv/config";
import connectDB from "../config/db.js";
import {GovScheme} from "../models/GovScheme.js";

const recentSchemes = [
  {
    title: "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)",
    category: "Income Support",
    description:
      "Direct income support scheme providing financial assistance to all landholding farmer families across India to supplement their financial needs for procuring agricultural inputs and domestic expenses.",
    eligibility:
      "All landholding farmer families having cultivable landholding in their names (subject to exclusion criteria for higher-income groups and institutional landholders).",
    benefitAmount: "₹6,000 / year (paid in three equal installments of ₹2,000 every four months)",
    documentsRequired: [
      "Aadhaar Card",
      "Landholding papers / RoR (Record of Rights)",
      "Bank Account Passbook (Aadhaar-seeded)",
      "Mobile Number for e-KYC",
    ],
    region: "All India (Central Sector Scheme)",
    officialLink: "https://pmkisan.gov.in/",
    status: "Active",
    launchedOrUpdatedAt: new Date("2025-02-01"),
  },
  {
    title: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    category: "Crop Insurance",
    description:
      "Comprehensive crop insurance scheme providing financial support to farmers suffering crop loss or damage arising out of unforeseen events such as natural calamities, pests, and diseases.",
    eligibility:
      "All farmers including sharecroppers and tenant farmers growing notified crops in notified areas (voluntary for both loanee and non-loanee farmers).",
    benefitAmount:
      "Up to full sum insured (Farmer premium capped at 2% for Kharif, 1.5% for Rabi, and 5% for commercial/horticultural crops)",
    documentsRequired: [
      "Aadhaar Card",
      "Land Possession Certificate (LPC) or Tenancy Agreement",
      "Bank Account Details",
      "Sowing Declaration / Certificate",
    ],
    region: "All India (Notified Districts & Crops)",
    officialLink: "https://pmfby.gov.in/",
    status: "Active",
    launchedOrUpdatedAt: new Date("2025-01-15"),
  },
  {
    title: "SDRF / NDRF Crop Loss & Disaster Relief",
    category: "Disaster Relief",
    description:
      "Immediate input subsidy and financial relief provided to small, marginal, and affected farmers whose crops suffer 33% or more damage due to floods, drought, hailstorms, unseasonal rains, or cyclones.",
    eligibility:
      "Farmers with verified crop loss of 33% or above assessed through joint revenue and agriculture department panchnama surveys.",
    benefitAmount:
      "Up to ₹22,500 / hectare (₹8,500/ha for rainfed crops, ₹17,000/ha for assured irrigated crops, and ₹22,500/ha for perennial crops, up to 2 hectares)",
    documentsRequired: [
      "Aadhaar Card",
      "7/12 Extract or Land Ownership Proof",
      "Crop Loss Survey / Panchnama Report",
      "Bank Passbook Copy",
    ],
    region: "All India (State & National Disaster Response)",
    officialLink: "https://ndmindia.mha.gov.in/",
    status: "Active",
    launchedOrUpdatedAt: new Date("2024-11-10"),
  },
  {
    title: "Modified Interest Subvention Scheme (Kisan Credit Card - KCC)",
    category: "Subsidy & Loan",
    description:
      "Short-term crop loan facility through Kisan Credit Card offering concessional interest rates and prompt repayment incentives to meet cultivation, post-harvest, and working capital needs.",
    eligibility:
      "Individual/joint owner-cultivators, tenant farmers, oral lessees, sharecroppers, and SHGs/JLGs engaged in agriculture and allied activities.",
    benefitAmount:
      "4% effective interest rate up to ₹3,00,000 (2% government interest subvention + 3% additional prompt repayment incentive)",
    documentsRequired: [
      "Filled KCC Application Form",
      "Aadhaar Card & PAN Card",
      "Land Records / Cultivation Proof",
      "Passport-size Photographs",
    ],
    region: "All India",
    officialLink: "https://www.myscheme.gov.in/schemes/miss",
    status: "Active",
    launchedOrUpdatedAt: new Date("2025-02-01"),
  },
  {
    title: "Pradhan Mantri Krishi Sinchayee Yojana (Per Drop More Crop)",
    category: "Irrigation & Soil",
    description:
      "Promotes water-use efficiency at the farm level through micro-irrigation technologies such as drip and sprinkler irrigation systems to enhance crop productivity and conserve water.",
    eligibility:
      "All farmers owning or leasing agricultural land with a valid water source; higher subsidy rates applicable for Small & Marginal farmers.",
    benefitAmount:
      "Up to 55% subsidy on drip and sprinkler installation costs for Small & Marginal farmers (45% for other farmers, plus additional state top-ups where applicable)",
    documentsRequired: [
      "Aadhaar Card",
      "Land Records (RoR / 7/12 Extract)",
      "Bank Account Details",
      "Water Source Proof & Quotation from Empaneled Vendor",
    ],
    region: "All India",
    officialLink: "https://pmksy.gov.in/",
    status: "Active",
    launchedOrUpdatedAt: new Date("2024-12-05"),
  },
  {
    title: "Soil Health Card (SHC) & Soil Fertility Management Scheme",
    category: "Irrigation & Soil",
    description:
      "Provides crop-wise recommendations of nutrients and fertilizers required for individual farms based on soil testing, helping farmers improve soil health and reduce input costs.",
    eligibility: "All farmers across India holding agricultural land.",
    benefitAmount:
      "Free soil sample testing and customized Soil Health Card every 2 years, plus subsidies on micronutrients and soil amendments",
    documentsRequired: [
      "Aadhaar Card",
      "Land Parcel / Survey Number Details",
      "Mobile Number",
    ],
    region: "All India",
    officialLink: "https://soilhealth.dac.gov.in/",
    status: "Active",
    launchedOrUpdatedAt: new Date("2024-10-20"),
  },
];

const seedSchemes = async () => {
  try {
    await connectDB();

    console.log("Clearing existing GovScheme records...");
    await GovScheme.deleteMany({});

    console.log("Seeding recent government farmer schemes...");
    const inserted = await GovScheme.insertMany(recentSchemes);

    console.log(`Successfully seeded ${inserted.length} government schemes into MongoDB.`);
    process.exit(0);
  } catch (error) {
    console.error("Error seeding government schemes:", error.message);
    process.exit(1);
  }
};

seedSchemes();