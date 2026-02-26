/**
 * EcoScoreCard Component
 * Displays the Eco Score with visual representation
 */

import React from "react";
import { TrendingUp, AlertCircle } from "lucide-react";

const EcoScoreCard = ({ score, confidence, confidenceLevel }) => {
  const getScoreColor = (score) => {
    if (score >= 80) return "text-emerald-500";
    if (score >= 60) return "text-yellow-500";
    if (score >= 40) return "text-orange-500";
    return "text-red-500";
  };

  const getScoreBackground = (score) => {
    if (score >= 80) return "bg-emerald-500/10";
    if (score >= 60) return "bg-yellow-500/10";
    if (score >= 40) return "bg-orange-500/10";
    return "bg-red-500/10";
  };

  const getConfidenceIcon = (level) => {
    if (level === "High") return "✓";
    if (level === "Medium") return "◐";
    return "○";
  };

  return (
    <div className={`rounded-2xl p-8 backdrop-blur-md border border-white/10 ${getScoreBackground(score)}`}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-gray-400 text-sm font-medium mb-1">Eco Score</h3>
          <div className="flex items-baseline gap-3">
            <span className={`text-6xl font-bold ${getScoreColor(score)}`}>
              {score}
            </span>
            <span className="text-gray-400">/100</span>
          </div>
        </div>
        <TrendingUp className={`w-12 h-12 ${getScoreColor(score)}`} />
      </div>

      <div className="space-y-4">
        {/* Score bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-gray-400">Impact Level</span>
            <span className="text-gray-300 font-medium">
              {score >= 80
                ? "Excellent"
                : score >= 60
                ? "Good"
                : score >= 40
                ? "Fair"
                : "High Impact"}
            </span>
          </div>
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                score >= 80
                  ? "bg-emerald-500"
                  : score >= 60
                  ? "bg-yellow-500"
                  : score >= 40
                  ? "bg-orange-500"
                  : "bg-red-500"
              }`}
              style={{ width: `${score}%` }}
            />
          </div>
        </div>

        {/* Confidence indicator */}
        <div className="flex items-center gap-2 text-sm">
          <span className="text-gray-400">Data Confidence:</span>
          <span className={`font-medium ${
            confidenceLevel === "High"
              ? "text-emerald-400"
              : confidenceLevel === "Medium"
              ? "text-yellow-400"
              : "text-orange-400"
          }`}>
            {confidenceLevel || "Medium"}
          </span>
          <span className="text-xs text-gray-500">
            ({Math.round(confidence * 100)}%)
          </span>
        </div>

        {confidence < 0.7 && (
          <div className="flex items-start gap-2 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
            <AlertCircle className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-gray-300">
              Limited product data available. Score based on category estimates.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EcoScoreCard;
