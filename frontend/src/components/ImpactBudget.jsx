/**
 * ImpactBudget Component
 * Track monthly environmental impact budget
 */

import React, { useState, useEffect } from "react";
import { AlertCircle, TrendingDown } from "lucide-react";
import axios from "axios";

const ImpactBudget = () => {
  const [budget, setBudget] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBudget();
  }, []);

  const fetchBudget = async () => {
    try {
      const response = await axios.get("/api/budget/current");
      setBudget(response.data.budget);
    } catch (error) {
      console.error("Error fetching budget:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-4 text-gray-400">Loading budget...</div>;
  }

  if (!budget) {
    return <div className="p-4 text-gray-400">Budget data unavailable</div>;
  }

  const isOverBudget = budget.remaining < 0;
  const isNearLimit = budget.usagePercentage > 75;

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-white">Monthly Impact Budget</h3>

      <div className={`p-6 rounded-lg border transition-all ${
        isOverBudget
          ? "bg-red-500/10 border-red-500/30"
          : isNearLimit
          ? "bg-yellow-500/10 border-yellow-500/30"
          : "bg-emerald-500/10 border-emerald-500/30"
      }`}>
        <p className="text-xs text-gray-400 mb-4">{budget.month}</p>

        <div className="space-y-4">
          {/* Budget display */}
          <div>
            <div className="flex justify-between items-baseline mb-2">
              <span className="text-gray-300">CO₂e Budget</span>
              <div className="text-right">
                <span className="text-2xl font-bold text-white">
                  {budget.remaining.toFixed(1)}
                </span>
                <span className="text-gray-400 ml-2">/ {budget.monthlyLimit.toFixed(1)} kg</span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="h-3 bg-white/10 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${
                  isOverBudget
                    ? "bg-red-500"
                    : isNearLimit
                    ? "bg-yellow-500"
                    : "bg-emerald-500"
                }`}
                style={{ width: `${Math.min(budget.usagePercentage, 100)}%` }}
              />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/5 rounded p-3">
              <p className="text-xs text-gray-400 mb-1">Used</p>
              <p className="text-lg font-semibold text-white">
                {budget.used.toFixed(1)} kg
              </p>
              <p className="text-xs text-gray-500">
                {budget.usagePercentage}% of budget
              </p>
            </div>
            <div className="bg-white/5 rounded p-3">
              <p className="text-xs text-gray-400 mb-1">Remaining</p>
              <p className={`text-lg font-semibold ${
                isOverBudget ? "text-red-400" : "text-emerald-400"
              }`}>
                {Math.max(budget.remaining, 0).toFixed(1)} kg
              </p>
              <p className="text-xs text-gray-500">
                {isOverBudget ? "Over budget" : "Available"}
              </p>
            </div>
          </div>

          {/* Warnings */}
          {isOverBudget && (
            <div className="flex items-start gap-2 p-3 rounded bg-red-500/10 border border-red-500/20">
              <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-gray-300">
                You've exceeded your monthly CO₂ budget. Consider choosing more sustainable alternatives for future purchases.
              </p>
            </div>
          )}

          {isNearLimit && !isOverBudget && (
            <div className="flex items-start gap-2 p-3 rounded bg-yellow-500/10 border border-yellow-500/20">
              <AlertCircle className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-gray-300">
                You're approaching your monthly limit. Look for lower-impact alternatives to stay within budget.
              </p>
            </div>
          )}
        </div>
      </div>

      <p className="text-xs text-gray-500 text-center">
        💡 Tip: Choose alternatives with lower eco scores to reduce your monthly impact
      </p>
    </div>
  );
};

export default ImpactBudget;
