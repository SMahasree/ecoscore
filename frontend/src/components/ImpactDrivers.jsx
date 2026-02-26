/**
 * ImpactDrivers Component
 * Shows breakdown of what drives the environmental impact
 */

import React from "react";

const ImpactDrivers = ({ breakdown, percentageBreakdown }) => {
  const driverInfo = [
    {
      key: "material",
      title: "Material Extraction & Processing",
      description: "Carbon from extracting and processing raw materials",
      icon: "⛏️"
    },
    {
      key: "manufacturing",
      title: "Manufacturing",
      description: "Energy and emissions during product manufacturing",
      icon: "🏭"
    },
    {
      key: "logistics",
      title: "Transportation",
      description: "Carbon from shipping and delivery",
      icon: "🚚"
    },
    {
      key: "packaging",
      title: "Packaging",
      description: "Environmental impact of packaging materials",
      icon: "📦"
    },
    {
      key: "eol",
      title: "End-of-Life",
      description: "Recycling or disposal emissions",
      icon: "♻️"
    }
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-white">Impact Drivers Breakdown</h3>

      <div className="grid gap-3">
        {driverInfo.map((driver) => {
          const carbon = breakdown[driver.key]?.carbon || 0;
          const percentage = percentageBreakdown[driver.key] || 0;

          return (
            <div
              key={driver.key}
              className="p-4 rounded-lg bg-white/5 border border-white/10 hover:border-emerald-500/30 transition-all"
            >
              <div className="flex items-start gap-3 mb-2">
                <span className="text-2xl">{driver.icon}</span>
                <div className="flex-1">
                  <h4 className="font-medium text-white">{driver.title}</h4>
                  <p className="text-sm text-gray-400">{driver.description}</p>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300">{carbon.toFixed(2)} kg CO₂e</span>
                  <span className="text-emerald-400 font-medium">{percentage}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs text-gray-300">
        <p>
          <strong>What this means:</strong> The largest driver of impact determines where
          environmental improvements can be made most effectively.
        </p>
      </div>
    </div>
  );
};

export default ImpactDrivers;
