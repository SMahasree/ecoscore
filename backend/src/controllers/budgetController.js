/**
 * Budget Controller
 */

const User = require("../models/User");

/**
 * Get current budget status
 */
exports.getCurrentBudget = async (req, res) => {
  try {
    const userId = req.user?.id || "anonymous";

    let user = await User.findById(userId);

    if (!user) {
      // Create default user if doesn't exist
      user = new User({
        impactBudget: {
          monthlyLimit: 100,
          currentMonth: {
            year: new Date().getFullYear(),
            month: new Date().getMonth() + 1,
            used: 0,
            remaining: 100
          }
        }
      });
      await user.save();
    }

    const now = new Date();
    const currentMonth = user.impactBudget.currentMonth;

    // Check if month has changed
    if (
      currentMonth.year !== now.getFullYear() ||
      currentMonth.month !== now.getMonth() + 1
    ) {
      // Reset budget for new month
      user.impactBudget.history.push({
        year: currentMonth.year,
        month: currentMonth.month,
        limit: user.impactBudget.monthlyLimit,
        used: currentMonth.used
      });

      user.impactBudget.currentMonth = {
        year: now.getFullYear(),
        month: now.getMonth() + 1,
        used: 0,
        remaining: user.impactBudget.monthlyLimit
      };

      await user.save();
    }

    return res.json({
      success: true,
      budget: {
        monthlyLimit: user.impactBudget.monthlyLimit,
        used: user.impactBudget.currentMonth.used,
        remaining: user.impactBudget.currentMonth.remaining,
        usagePercentage: parseFloat(
          (
            (user.impactBudget.currentMonth.used /
              user.impactBudget.monthlyLimit) *
            100
          ).toFixed(1)
        ),
        month: `${now.toLocaleDateString("en-US", {
          month: "long"
        })} ${now.getFullYear()}`
      }
    });
  } catch (error) {
    return res.status(500).json({
      error: "Failed to get budget",
      message: error.message
    });
  }
};

/**
 * Track a purchase in budget
 */
exports.trackPurchase = async (req, res) => {
  try {
    const { carbon } = req.body;
    const userId = req.user?.id || "anonymous";

    if (!carbon || carbon <= 0) {
      return res
        .status(400)
        .json({ error: "Invalid carbon value provided" });
    }

    let user = await User.findById(userId);

    if (!user) {
      user = new User({
        impactBudget: {
          monthlyLimit: 100,
          currentMonth: {
            year: new Date().getFullYear(),
            month: new Date().getMonth() + 1,
            used: carbon,
            remaining: 100 - carbon
          }
        }
      });
    } else {
      const currentMonth = user.impactBudget.currentMonth;
      currentMonth.used += carbon;
      currentMonth.remaining = Math.max(
        0,
        user.impactBudget.monthlyLimit - currentMonth.used
      );
    }

    await user.save();

    return res.json({
      success: true,
      budget: {
        used: user.impactBudget.currentMonth.used,
        remaining: user.impactBudget.currentMonth.remaining,
        usagePercentage: parseFloat(
          (
            (user.impactBudget.currentMonth.used /
              user.impactBudget.monthlyLimit) *
            100
          ).toFixed(1)
        )
      }
    });
  } catch (error) {
    return res.status(500).json({
      error: "Failed to track purchase",
      message: error.message
    });
  }
};

/**
 * Update monthly budget limit
 */
exports.updateBudgetLimit = async (req, res) => {
  try {
    const { limit } = req.body;
    const userId = req.user?.id || "anonymous";

    if (!limit || limit <= 0) {
      return res.status(400).json({ error: "Invalid budget limit" });
    }

    let user = await User.findById(userId);

    if (!user) {
      user = new User({
        impactBudget: {
          monthlyLimit: limit,
          currentMonth: {
            year: new Date().getFullYear(),
            month: new Date().getMonth() + 1,
            used: 0,
            remaining: limit
          }
        }
      });
    } else {
      const diff = limit - user.impactBudget.monthlyLimit;
      user.impactBudget.monthlyLimit = limit;
      user.impactBudget.currentMonth.remaining += diff;
    }

    await user.save();

    return res.json({
      success: true,
      budget: {
        monthlyLimit: user.impactBudget.monthlyLimit,
        used: user.impactBudget.currentMonth.used,
        remaining: user.impactBudget.currentMonth.remaining
      }
    });
  } catch (error) {
    return res.status(500).json({
      error: "Failed to update budget",
      message: error.message
    });
  }
};

/**
 * Get budget history
 */
exports.getBudgetHistory = async (req, res) => {
  try {
    const userId = req.user?.id || "anonymous";

    const user = await User.findById(userId);

    if (!user) {
      return res.json({
        success: true,
        history: []
      });
    }

    return res.json({
      success: true,
      history: user.impactBudget.history,
      current: user.impactBudget.currentMonth
    });
  } catch (error) {
    return res.status(500).json({
      error: "Failed to get budget history",
      message: error.message
    });
  }
};
