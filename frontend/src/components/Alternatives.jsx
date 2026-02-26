/**
 * Alternatives Component (Enhanced)
 * Shows eco-friendly alternative products with sorting, rankings, and affiliate tracking
 */

import React, { useState } from "react";
import { Badge, TrendingUp, ArrowDown, ExternalLink, Star, DollarSign, Zap } from "lucide-react";

const Alternatives = ({ alternatives, recommendation, impactSaved, ranking }) => {
  const [sortBy, setSortBy] = useState("eco");
  const [selectedAlt, setSelectedAlt] = useState(null);

  if (!alternatives || alternatives.length === 0) {
    return (
      <div className="p-8 rounded-lg bg-white/5 border border-white/10 text-center text-gray-400">
        <p>No alternative products found in similar category/price range</p>
      </div>
    );
  }

  // Sort alternatives
  const sortedAlternatives = [...alternatives].sort((a, b) => {
    if (sortBy === "eco") {
      return (b.ecoRank || 999) - (a.ecoRank || 999);
    } else if (sortBy === "price") {
      return (a.priceRank || 999) - (b.priceRank || 999);
    } else if (sortBy === "value") {
      return (b.overallScore?.value || 0) - (a.overallScore?.value || 0);
    }
    return 0;
  });

  const handleAffiliateClick = (alt) => {
    setSelectedAlt(alt);
    
    // Get the appropriate search URL based on platform
    const searchUrl = alt.searchUrls?.[alt.platform] || alt.url;
    
    if (searchUrl) {
      // Track the click
      fetch("/api/tracking/click", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recommendedProductId: alt.id,
          recommendedPlatform: alt.platform,
          affiliateLink: searchUrl,
          impactSaved,
          clickSource: { page: "AnalysisPage", component: "Alternatives" }
        })
      }).catch(console.error);

      // Open platform search in new tab
      setTimeout(() => {
        window.open(searchUrl, "_blank");
      }, 200);
    } else {
      console.warn("No search URL available for product", alt);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Sorting */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-white mb-1">
            ✨ Eco-Friendly Alternatives
          </h3>
          <p className="text-sm text-gray-400">
            {alternatives.length} similar products ranked by environmental impact
          </p>
        </div>
        
        {/* Sorting Dropdown */}
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-400">Sort by:</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white text-sm focus:outline-none focus:border-emerald-500 transition-colors"
          >
            <option value="eco">Highest Eco Score</option>
            <option value="price">Lowest Price</option>
            <option value="value">Best Eco Value</option>
          </select>
        </div>
      </div>

      {/* Ranking Summary Cards */}
      {ranking && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-semibold text-gray-400">ECO LEADER</span>
            </div>
            <p className="text-sm font-medium text-white truncate">
              {ranking.ecoLeader?.title || "N/A"}
            </p>
            <p className="text-xs text-emerald-300 mt-1">
              Score: {ranking.ecoLeader?.impact?.ecoScore || 0}
            </p>
          </div>

          <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-semibold text-gray-400">BEST VALUE</span>
            </div>
            <p className="text-sm font-medium text-white truncate">
              {ranking.valueLeader?.title || "N/A"}
            </p>
            <p className="text-xs text-blue-300 mt-1">
              ₹{ranking.valueLeader?.price || 0}
            </p>
          </div>

          <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-purple-400" />
              <span className="text-xs font-semibold text-gray-400">TOP PICK</span>
            </div>
            <p className="text-sm font-medium text-white truncate">
              {ranking.topRecommended?.title || "N/A"}
            </p>
            <p className="text-xs text-purple-300 mt-1">
              Overall Ranking
            </p>
          </div>
        </div>
      )}

      {/* Alternatives List */}
      <div className="space-y-3">
        {sortedAlternatives.map((alt, index) => {
          const isRecommended = index === 0 && sortBy === "eco";
          const ecoScore = (alt?.impact?.ecoScore) || 0;

          return (
            <div
              key={alt?.id || `alt-${index}`}
              className={`p-4 rounded-lg border transition-all ${
                isRecommended
                  ? "bg-emerald-500/10 border-emerald-500/50 ring-2 ring-emerald-500/30"
                  : "bg-white/5 border-white/10 hover:border-emerald-500/30"
              }`}
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {/* Platform Badge */}
                    <Badge className={`px-2 py-1 text-xs font-medium rounded ${
                      alt.platform === "amazon" ? "bg-orange-500/20 text-orange-300" :
                      alt.platform === "flipkart" ? "bg-blue-500/20 text-blue-300" :
                      alt.platform === "meesho" ? "bg-pink-500/20 text-pink-300" :
                      "bg-purple-500/20 text-purple-300"
                    }`}>
                      {alt.platform.toUpperCase()}
                    </Badge>

                    {/* Recommended Badge */}
                    {isRecommended && (
                      <Badge className="bg-emerald-500/20 text-emerald-300 text-xs font-semibold">
                        ⭐ RECOMMENDED
                      </Badge>
                    )}

                    {/* Eco Leader Badge */}
                    {alt.ecoRank === 1 && sortBy !== "eco" && (
                      <Badge className="bg-green-500/20 text-green-300 text-xs">
                        🌱 Eco Leader
                      </Badge>
                    )}
                  </div>

                  <h4 className="font-medium text-white text-sm line-clamp-2 mb-1">
                    {alt?.brand && <span className="text-gray-400">{alt.brand} • </span>}
                    {alt?.title || "Product"}
                  </h4>

                  <p className="text-xs text-gray-400">
                    ₹{(alt?.price || 0)?.toLocaleString()} • {(alt?.weight || 0).toFixed(2)}kg
                  </p>
                </div>

                {/* Eco Score Display */}
                <div className="text-right">
                  <div className={`text-2xl font-bold ${
                    ecoScore >= 80
                      ? "text-emerald-500"
                      : ecoScore >= 60
                      ? "text-yellow-500"
                      : "text-orange-500"
                  }`}>
                    {ecoScore.toFixed(1)}
                  </div>
                  <p className="text-xs text-gray-400">score</p>
                  <p className="text-xs">
                    <span className="text-emerald-400">Est.</span>
                  </p>
                </div>
              </div>

              {/* Rankings Grid */}
              <div className="grid grid-cols-3 gap-2 mb-3 text-xs">
                <div className="p-2 bg-white/5 rounded">
                  <p className="text-gray-500 mb-1">Eco Rank</p>
                  <p className="font-semibold text-white">#{alt?.ecoRank || "-"}</p>
                </div>
                <div className="p-2 bg-white/5 rounded">
                  <p className="text-gray-500 mb-1">Price Rank</p>
                  <p className="font-semibold text-white">#{alt?.priceRank || "-"}</p>
                </div>
                <div className="p-2 bg-white/5 rounded">
                  <p className="text-gray-500 mb-1">Value Rank</p>
                  <p className="font-semibold text-white">#{alt?.valueRank || "-"}</p>
                </div>
              </div>

              {/* Impact Metrics */}
              <div className="flex gap-2 text-xs text-gray-400 mb-3">
                <div>
                  <span className="text-emerald-400 font-medium">
                    {(alt?.impact?.totalCarbon || 0)?.toFixed(1) || 0} kg CO₂e
                  </span>
                </div>
                <span>•</span>
                <div>
                  <span>{(alt?.impact?.totalWater || 0)?.toFixed(0) || 0} L water</span>
                </div>
              </div>

              {/* Impact Saved (compared to original product) */}
              {impactSaved && (
                <div className="p-2 rounded bg-emerald-500/5 border border-emerald-500/20 mb-3">
                  <p className="text-xs text-emerald-300 font-medium mb-1">
                    Save: {impactSaved.individual.carbon.toFixed(1)} kg CO₂e by choosing this
                  </p>
                  <p className="text-xs text-gray-400">
                    {impactSaved.percentageSaved.carbon}% reduction • Scales to{" "}
                    <span className="font-semibold text-emerald-300">
                      {(impactSaved.scaledTo1000Users.carbon).toFixed(0)} kg
                    </span>{" "}
                    for 1,000 users
                  </p>
                </div>
              )}

              {/* CTA Button */}
              <button
                onClick={() => handleAffiliateClick(alt)}
                className="w-full py-2 px-3 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 hover:bg-emerald-500/30 transition-colors flex items-center justify-center gap-2 text-sm font-medium"
              >
                <ExternalLink className="w-4 h-4" />
                View on {(alt?.platform || "Store").charAt(0).toUpperCase() + (alt?.platform || "Store").slice(1)}
              </button>
            </div>
          );
        })}
      </div>

      {/* Impact Saved Summary */}
      {impactSaved && (
        <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30 space-y-3">
          <h4 className="font-semibold text-emerald-300 flex items-center gap-2">
            <ArrowDown className="w-4 h-4" />
            💚 Total Impact Saved (vs Original Product)
          </h4>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/5 rounded p-3">
              <p className="text-xs text-gray-400 mb-1">Individual Impact</p>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-emerald-300">
                  {impactSaved.individual.carbon.toFixed(1)} kg CO₂e
                </p>
                <p className="text-xs text-gray-500">
                  {impactSaved.percentageSaved.carbon}% reduction
                </p>
              </div>
            </div>
            <div className="bg-white/5 rounded p-3">
              <p className="text-xs text-gray-400 mb-1">Scaled to 1,000 Users</p>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-emerald-300">
                  {(impactSaved.scaledTo1000Users.carbon / 1000).toFixed(1)} metric tons
                </p>
                <p className="text-xs text-gray-500">CO₂ equivalent saved</p>
              </div>
            </div>
          </div>
          
          {/* Water & Waste */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-emerald-500/20 text-xs">
            <div>
              <p className="text-gray-400 mb-1">Water Saved</p>
              <p className="font-semibold text-blue-300">
                {impactSaved.individual.water.toFixed(0)} L
              </p>
            </div>
            <div>
              <p className="text-gray-400 mb-1">Waste Reduced</p>
              <p className="font-semibold text-gray-300">
                {impactSaved.individual.waste?.toFixed(2) || "N/A"} kg
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <div className="p-3 rounded-lg bg-yellow-500/5 border border-yellow-500/20 text-xs text-yellow-700 dark:text-yellow-300">
        <p>
          ⓘ <span className="font-medium">Estimated Values:</span> Impact values are estimated using publicly available life-cycle assessment datasets. Actual environmental impact may vary based on manufacturing location and distribution methods.
        </p>
      </div>
    </div>
  );
};

export default Alternatives;

