/**
 * Product Model
 */

const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    url: {
      type: String,
      required: true,
      unique: true
    },
    platform: {
      type: String,
      enum: ["amazon", "flipkart", "meesho"],
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    category: {
      type: String,
      required: true
    },
    description: String,
    image: String,
    weight: {
      type: Number, // in kg
      default: 0.5
    },
    materials: [
      {
        name: String,
        weight: Number,
        carbonFootprint: Number,
        waterUsage: Number,
        wasteGeneration: Number,
        category: String
      }
    ],
    manufacturer: String,
    warranty: String,
    impact: {
      totalCarbon: Number,
      totalWater: Number,
      totalWaste: Number,
      ecoScore: {
        type: Number,
        min: 0,
        max: 100
      },
      confidence: {
        type: Number,
        min: 0,
        max: 1
      },
      confidenceLevel: String,
      breakdown: mongoose.Schema.Types.Mixed,
      percentageBreakdown: mongoose.Schema.Types.Mixed,
      lastUpdated: Date
    },
    analysisCount: {
      type: Number,
      default: 1
    },
    createdAt: {
      type: Date,
      default: Date.now
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Product", productSchema);
