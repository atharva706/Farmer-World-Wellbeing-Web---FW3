import mongoose from "mongoose";
import { TraderContactSchema } from "./TraderContactSchema.js";

const MarketListingSchema = new mongoose.Schema(
  {
    cropName: {
      type: String,
      required: true,
      trim: true,
    },
    cropSlug: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    variety: {
      type: String,
      required: true,
      trim: true,
    },
    state: {
      type: String,
      required: true,
      trim: true,
    },
    stateSlug: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    district: {
      type: String,
      required: true,
      trim: true,
    },
    districtSlug: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    mandiName: {
      type: String,
      required: true,
      trim: true,
    },
    pricePerQuintal: {
      type: Number,
      required: true,
      min: 0,
    },
    minPricePerQuintal: {
      type: Number,
      required: true,
      min: 0,
    },
    maxPricePerQuintal: {
      type: Number,
      required: true,
      min: 0,
    },
    mspPerQuintal: {
      type: Number,
      default: null,
      min: 0,
    },
    traders: {
      type: [TraderContactSchema],
      default: [],
    },
  },
  { timestamps: true }
);

MarketListingSchema.index(
  { cropSlug: 1, stateSlug: 1, districtSlug: 1 },
  { unique: true }
);

export const MarketListing = mongoose.model(
  "MarketListing",
  MarketListingSchema
);
