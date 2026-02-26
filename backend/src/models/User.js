/**
 * User Model
 */

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      unique: true,
      sparse: true
    },
    name: String,
    impactBudget: {
      monthlyLimit: {
        type: Number, // kg CO₂e per month
        default: 100
      },
      currentMonth: {
        year: Number,
        month: Number,
        used: {
          type: Number,
          default: 0
        },
        remaining: {
          type: Number,
          default: 100
        }
      },
      history: [
        {
          year: Number,
          month: Number,
          limit: Number,
          used: Number
        }
      ]
    },
    purchases: [
      {
        productId: mongoose.Schema.Types.ObjectId,
        analysisId: mongoose.Schema.Types.ObjectId,
        carbon: Number,
        date: Date
      }
    ],
    preferences: {
      theme: {
        type: String,
        enum: ["dark", "light"],
        default: "dark"
      },
      notifications: Boolean
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("User", userSchema);
