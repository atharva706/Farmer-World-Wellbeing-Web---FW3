import mongoose from "mongoose";

const GovtSchemes = mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        required: true,
        enum: ["Income Support", "Crop Insurance", "Disaster Relief", "Subsidy & Loan", "Irrigation & Soil"]
    },
    description: {
        type: String,
        required: true,
    },
    eligibility: {
        type: String,
        required: true,
    },
    benefitAmount: {
        type: String,
        required: true,
    },
    documentsRequired: {
        type: [String],
        default: [],
    },
    region: {
        type: String,
        required: true,
        default: "All India",
        trim: true
    },
    officialLink: {
        type: String,
        trim: true
    },
    status: {
        type: String,
        enum: ["Active", "Upcoming", "Closed"], default: "Active"
    },
    launchedOrUpdatedAt: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true })

export const GovScheme = mongoose.model("GovScheme", GovtSchemes);