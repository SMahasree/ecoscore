const mongoose = require("mongoose");

const ClickTrackingSchema = new mongoose.Schema({
  userId: String,
  originalProductId: mongoose.Schema.Types.ObjectId,
  recommendedProductId: String,
  platform: String,
  timestamp: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("ClickTracking", ClickTrackingSchema);