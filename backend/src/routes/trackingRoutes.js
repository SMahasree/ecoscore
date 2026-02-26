/**
 * Click Tracking Routes
 */

const express = require("express");
const router = express.Router();
const clickTrackingController = require("../controllers/clickTrackingController");

/**
 * POST /tracking/click
 * Track an affiliate link click
 */
router.post("/click", clickTrackingController.trackClick);

/**
 * GET /tracking/analytics
 * Get click analytics
 */
router.get("/analytics", clickTrackingController.getAnalytics);

/**
 * PUT /tracking/:trackingId/conversion
 * Update conversion status
 */
router.put("/:trackingId/conversion", clickTrackingController.updateConversionStatus);

/**
 * GET /tracking/dashboard
 * Get affiliate dashboard
 */
router.get("/dashboard", clickTrackingController.getDashboard);

module.exports = router;
