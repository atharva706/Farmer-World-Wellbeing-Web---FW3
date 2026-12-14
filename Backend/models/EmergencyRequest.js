import mongoose from "mongoose";

const EmergencyRequestSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    farmerName: {
        type: String,
        required: true
    },
    contact: {
        type: String,
        required: true
    },
    village: {
        type: String,
        required: true,
        trim: true
    },
    disasterCategory: {
        type: String,
        enum: ['Natural', 'Man-made'],
        required: true
    },
    disasterType: {
        type: String,
        required: true,
        trim: true,
    },
    severity: {
        type: String,
        enum: ["Low", "Medium", "High", "Critical"],
        default: "Medium"
    },
    description: {
        type: String,
        required: true
    },
    requestedAmount: {
        type: Number,
        required: true,
        min: 0
    },
    upiOrBankInfo: { type: String, required: true, trim: true },
    status: { type: String, enum: ["Triggered", "In Review", "Approved", "Disbursed", "Rejected"], default: "Triggered" }
}, { timestamps: true })

export const EmergencyRequest = mongoose.model("EmergencyRequest", EmergencyRequestSchema);