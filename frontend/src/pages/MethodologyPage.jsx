/**
 * Methodology Page
 * Transparency about calculation methods and data sources
 */

import React from "react";
import { ArrowLeft, CheckCircle, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const MethodologyPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-850 to-slate-900">
      {/* Header */}
      <div className="backdrop-blur-md bg-white/5 border-b border-white/10 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12 space-y-12">
        {/* Title */}
        <div className="space-y-4">
          <h1 className="text-5xl font-bold text-white">
            Our Methodology
          </h1>
          <p className="text-xl text-gray-400">
            How EcoLens calculates environmental impact
          </p>
        </div>

        {/* Key Disclaimer */}
        <div className="p-6 rounded-xl bg-yellow-500/10 border border-yellow-500/30 space-y-3">
          <div className="flex gap-3">
            <AlertCircle className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-white mb-2">
                Important Disclaimer
              </h3>
              <p className="text-gray-300">
                Impact values are <strong>estimated</strong> using publicly available
                life-cycle assessment datasets and average category material profiles.
                Actual environmental impact may vary significantly by manufacturer,
                production location, and production process.
              </p>
            </div>
          </div>
        </div>

        {/* Data Sources */}
        <section className="space-y-4">
          <h2 className="text-3xl font-bold text-white">Data Sources</h2>
          <p className="text-gray-400">
            EcoLens uses rigorously tested, publicly available LCA (Life Cycle
            Assessment) datasets:
          </p>
          <div className="grid gap-3">
            {[
              "EU Product Environmental Footprint (PEF) Database",
              "DEFRA Emission Factors (UK)",
              "USDA Life Cycle Assessment Database",
              "ecoinvent 3.8 LCA Database",
              "EPD International (Environmental Product Declarations)"
            ].map((source) => (
              <div
                key={source}
                className="p-4 rounded-lg bg-white/5 border border-white/10 flex items-start gap-3"
              >
                <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">{source}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Eco Score Calculation */}
        <section className="space-y-4">
          <h2 className="text-3xl font-bold text-white">Eco Score (0-100)</h2>
          <p className="text-gray-400">
            The Eco Score synthesizes multiple environmental impacts into a single,
            intuitive metric. Higher scores indicate lower environmental impact.
          </p>

          <div className="space-y-3">
            <h3 className="font-semibold text-white">Score Calculation</h3>
            <div className="p-4 rounded-lg bg-white/5 border border-white/10 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Material & Processing</span>
                <span className="font-mono text-emerald-400">40%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Manufacturing Energy</span>
                <span className="font-mono text-emerald-400">25%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Logistics & Transportation</span>
                <span className="font-mono text-emerald-400">20%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Packaging</span>
                <span className="font-mono text-emerald-400">10%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">End-of-Life & Recycling</span>
                <span className="font-mono text-emerald-400">5%</span>
              </div>
            </div>
          </div>

          <div className="space-y-3 mt-6">
            <h3 className="font-semibold text-white">Score Interpretation</h3>
            <div className="space-y-2">
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
                <p className="font-semibold text-emerald-300">80-100: Excellent</p>
                <p className="text-sm text-gray-400">
                  Very low environmental impact for this category
                </p>
              </div>
              <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
                <p className="font-semibold text-yellow-300">60-79: Good</p>
                <p className="text-sm text-gray-400">
                  Below-average impact; better alternatives may exist
                </p>
              </div>
              <div className="p-3 rounded-lg bg-orange-500/10 border border-orange-500/30">
                <p className="font-semibold text-orange-300">40-59: Fair</p>
                <p className="text-sm text-gray-400">
                  Average or above-average impact; consider alternatives
                </p>
              </div>
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30">
                <p className="font-semibold text-red-300">0-39: High Impact</p>
                <p className="text-sm text-gray-400">
                  Significantly high environmental impact
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Impact Metrics */}
        <section className="space-y-4">
          <h2 className="text-3xl font-bold text-white">Impact Metrics</h2>

          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-white/5 border border-white/10 space-y-2">
              <h3 className="font-semibold text-white">
                📊 Carbon Footprint (kg CO₂e)
              </h3>
              <p className="text-gray-300 text-sm">
                Total greenhouse gas emissions in carbon dioxide equivalents
              </p>
              <ul className="text-sm text-gray-400 space-y-1 ml-4">
                <li>• Material extraction & processing</li>
                <li>• Manufacturing energy</li>
                <li>• Transportation & logistics</li>
                <li>• Packaging production</li>
                <li>• Recycling/disposal</li>
              </ul>
            </div>

            <div className="p-4 rounded-lg bg-white/5 border border-white/10 space-y-2">
              <h3 className="font-semibold text-white">
                💧 Water Usage (Liters)
              </h3>
              <p className="text-gray-300 text-sm">
                Total freshwater consumed in production
              </p>
              <p className="text-gray-400 text-sm mt-2">
                Cotton textiles and electronics are particularly water-intensive.
                Data based on regional average water usage.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-white/5 border border-white/10 space-y-2">
              <h3 className="font-semibold text-white">
                ♻️ Waste Generation (kg)
              </h3>
              <p className="text-gray-300 text-sm">
                Manufacturing and processing waste generated
              </p>
              <p className="text-gray-400 text-sm mt-2">
                Includes processing loss, byproducts, and end-of-life disposal.
              </p>
            </div>
          </div>
        </section>

        {/* Data Confidence */}
        <section className="space-y-4">
          <h2 className="text-3xl font-bold text-white">Data Confidence</h2>
          <p className="text-gray-400">
            Confidence levels indicate the quality and specificity of data used:
          </p>

          <div className="space-y-3">
            <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
              <p className="font-semibold text-emerald-300 mb-2">
                High Confidence (≥85%)
              </p>
              <p className="text-sm text-gray-300">
                Based on detailed product specifications, manufacturer data, or
                specific EPD (Environmental Product Declaration) documents.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
              <p className="font-semibold text-yellow-300 mb-2">
                Medium Confidence (65-85%)
              </p>
              <p className="text-sm text-gray-300">
                Estimated from category-level averages and material composition
                inferred from product description.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-orange-500/10 border border-orange-500/30">
              <p className="font-semibold text-orange-300 mb-2">
                Low Confidence (&lt;65%)
              </p>
              <p className="text-sm text-gray-300">
                Limited specific product data. Estimates based on broader category
                and regional assumptions.
              </p>
            </div>
          </div>
        </section>

        {/* Limitations */}
        <section className="space-y-4">
          <h2 className="text-3xl font-bold text-white">Limitations</h2>
          <p className="text-gray-400">
            Please be aware of these factors that affect accuracy:
          </p>

          <ul className="space-y-2">
            {[
              "Manufacturer-specific processes vary significantly",
              "Regional electricity grid mix not accounted for",
              "Future recycling rates are estimated, not guaranteed",
              "Third-party logistics data is generalized",
              "Production location assumptions based on platform",
              "Material blend percentages estimated from descriptions",
              "Does not include scope 3 supply chain emissions beyond transport"
            ].map((limitation) => (
              <li key={limitation} className="flex gap-3 text-gray-300">
                <span className="text-orange-400 flex-shrink-0">⚠</span>
                <span>{limitation}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Contact */}
        <section className="p-6 rounded-xl bg-white/5 border border-white/10 text-center space-y-3">
          <h3 className="text-xl font-bold text-white">Have Questions?</h3>
          <p className="text-gray-400">
            We're committed to transparency in environmental impact assessment.
            Contact us with feedback or suggestions.
          </p>
          <a
            href="mailto:hello@ecolens.io"
            className="inline-block px-6 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white transition-colors"
          >
            Get in Touch
          </a>
        </section>
      </div>
    </div>
  );
};

export default MethodologyPage;
