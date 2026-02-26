/**
 * Click Tracking Controller
 * Handles affiliate link click tracking
 */

const ClickTracking = require("../models/ClickTracking");

/**
 * Track click on affiliate link
 */
exports.trackClick = async (req, res) => {
  try {
    const {
      originalProductId,
      recommendedProductId,
      recommendedPlatform,
      affiliateLink,
      impactSaved,
      ecoScoreDifference,
      priceDifference,
      clickSource
    } = req.body;

    // Validate required fields
    if (!recommendedProductId || !recommendedPlatform) {
      return res
        .status(400)
        .json({ error: "Missing required fields for tracking" });
    }

    // Create tracking record
    const clickRecord = new ClickTracking({
      userId: req.user?.id || null,
      originalProductId,
      recommendedProductId,
      recommendedPlatform,
      affiliateLink,
      impactSaved,
      ecoScoreDifference,
      priceDifference,
      conversionStatus: "clicked",
      clickSource,
      timestamp: new Date()
    });

    await clickRecord.save();

    return res.json({
      success: true,
      trackingId: clickRecord._id,
      message: "Click tracked successfully"
    });
  } catch (error) {
    console.error("Error tracking click:", error);
    return res
      .status(500)
      .json({ error: "Failed to track click", details: error.message });
  }
};

/**
 * Get click tracking analytics
 */
exports.getAnalytics = async (req, res) => {
  try {
    const { platform, days = 30, productId } = req.query;

    // Build query
    const query = {};
    if (platform) query.recommendedPlatform = platform;
    if (productId) query.originalProductId = productId;

    // Date range
    const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
    query.timestamp = { $gte: startDate };

    // Get analytics
    const clicks = await ClickTracking.find(query);
    const conversions = await ClickTracking.countDocuments({
      ...query,
      conversionStatus: "converted"
    });

    // Group by platform
    const byPlatform = {};
    clicks.forEach((click) => {
      if (!byPlatform[click.recommendedPlatform]) {
        byPlatform[click.recommendedPlatform] = 0;
      }
      byPlatform[click.recommendedPlatform]++;
    });

    // Calculate impact
    const totalImpactSaved = clicks.reduce((acc, click) => {
      return {
        carbon: acc.carbon + (click.impactSaved?.carbon || 0),
        water: acc.water + (click.impactSaved?.water || 0),
        waste: acc.waste + (click.impactSaved?.waste || 0)
      };
    }, { carbon: 0, water: 0, waste: 0 });

    // Scale to 1000 users
    const scaledImpact = {
      carbon: totalImpactSaved.carbon * (1000 / (clicks.length || 1)),
      water: totalImpactSaved.water * (1000 / (clicks.length || 1)),
      waste: totalImpactSaved.waste * (1000 / (clicks.length || 1))
    };

    return res.json({
      success: true,
      period: {
        startDate,
        endDate: new Date(),
        days
      },
      summary: {
        totalClicks: clicks.length,
        totalConversions: conversions,
        conversionRate: clicks.length > 0 ? (conversions / clicks.length) * 100 : 0
      },
      byPlatform,
      impactSaved: {
        actual: totalImpactSaved,
        scaledTo1000Users: scaledImpact
      }
    });
  } catch (error) {
    console.error("Error getting analytics:", error);
    return res
      .status(500)
      .json({ error: "Failed to get analytics", details: error.message });
  }
};

/**
 * Update click status (mark as converted)
 */
exports.updateConversionStatus = async (req, res) => {
  try {
    const { trackingId } = req.params;
    const { status } = req.body;

    if (!["clicked", "converted", "expired"].includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    const updated = await ClickTracking.findByIdAndUpdate(
      trackingId,
      { conversionStatus: status },
      { new: true }
    );

    return res.json({
      success: true,
      message: "Conversion status updated",
      data: updated
    });
  } catch (error) {
    console.error("Error updating conversion status:", error);
    return res.status(500).json({ error: "Failed to update status" });
  }
};

/**
 * Get dashboard data for affiliate program
 */
exports.getDashboard = async (req, res) => {
  try {
    // Get last 30 days data
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    
    const clicks = await ClickTracking.find({
      timestamp: { $gte: thirtyDaysAgo }
    });

    const conversions = clicks.filter(
      (c) => c.conversionStatus === "converted"
    ).length;

    // Top performing products
    const topProducts = {};
    clicks.forEach((click) => {
      const key = click.recommendedProductTitle;
      topProducts[key] = (topProducts[key] || 0) + 1;
    });

    const sorted = Object.entries(topProducts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5);

    return res.json({
      success: true,
      dashboard: {
        period: "Last 30 days",
        totalClicks: clicks.length,
        totalConversions: conversions,
        conversionRate: clicks.length > 0 ? ((conversions / clicks.length) * 100).toFixed(2) : 0,
        topProducts: sorted.map(([title, count]) => ({ title, clicks: count }))
      }
    });
  } catch (error) {
    console.error("Error getting dashboard:", error);
    return res.status(500).json({ error: "Failed to get dashboard data" });
  }
};
