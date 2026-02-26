/**
 * Budget Routes
 */

const express = require("express");
const router = express.Router();
const budgetController = require("../controllers/budgetController");

// Get current budget status
router.get("/current", budgetController.getCurrentBudget);

// Track a purchase
router.post("/track", budgetController.trackPurchase);

// Update budget limit
router.put("/limit", budgetController.updateBudgetLimit);

// Get budget history
router.get("/history", budgetController.getBudgetHistory);

module.exports = router;
