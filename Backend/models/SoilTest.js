import mongoose from 'mongoose';

const SoilTestSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    farmerName: {
      type: String,
      required: true,
    },
    farmerEmail: {
      type: String,
      required: true,
    },
    contactNo: {
      type: String,
      required: true,
    },
    scheduledAt: {
      type: Date,
      required: true,
    },
    timeSlot: {
      type: String,
      required: true,
    },
    farmLocation: {
      type: String,
      required: true,
    },
    pincode: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Completed", "Cancelled"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

export const SoilTest = mongoose.model("SoilTest", SoilTestSchema);