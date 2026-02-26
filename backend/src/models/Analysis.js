/**
 * Analysis Model
 */

const mongoose = require("mongoose");

const analysisSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true
    },
    productUrl: String,
    productTitle: String,
    platform: String,
    impact: mongoose.Schema.Types.Mixed,
    alternatives: [
      {
        productId: mongoose.Schema.Types.ObjectId,
        title: String,
        price: Number,
        impact: mongoose.Schema.Types.Mixed,
        rank: Number
      }
    ],
    recommendation: mongoose.Schema.Types.Mixed,
    impactSaved: mongoose.Schema.Types.Mixed,
    userChose: {
      productId: mongoose.Schema.Types.ObjectId,
      title: String,
      isBetter: Boolean
    },
    notes: String,
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Analysis", analysisSchema);
