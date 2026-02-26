/**
 * Impact Factors and Category Averages
 * Data sources: USDA LCA Database, EU PEF, ecoinvent 3.8
 */

const categoryDefaults = {
  electronics: {
    name: "Electronics",
    subcategories: ["Mobile Phones", "Laptops", "Tablets", "Smart Watches"],
    avgWeight: 0.5, // kg
    avgCarbon: 45.0, // kg CO₂e (manufacturing dominant)
    avgWater: 150.0, // liters
    avgWaste: 0.8, // kg
    carbonBreakdown: {
      // Percentages
      material: 60, // % of carbon from material extraction/processing
      manufacturing: 25, // % from manufacturing
      logistics: 10, // % from transportation
      packaging: 3, // % from packaging
      endOfLife: 2 // % from recycling/disposal
    },
    logisticsDistance: {
      amazon: 650, // km average delivery distance
      flipkart: 520,
      meesho: 480
    }
  },

  mobilephones: {
    name: "Mobile Phones",
    avgWeight: 0.18,
    avgCarbon: 85.0, // Higher - battery + rare earths
    avgWater: 250.0,
    avgWaste: 1.2,
    carbonBreakdown: {
      material: 65,
      manufacturing: 20,
      logistics: 8,
      packaging: 4,
      endOfLife: 3
    }
  },

  laptops: {
    name: "Laptops",
    avgWeight: 2.0,
    avgCarbon: 300.0, // Highest - semiconductor production
    avgWater: 800.0,
    avgWaste: 3.5,
    carbonBreakdown: {
      material: 70,
      manufacturing: 15,
      logistics: 10,
      packaging: 3,
      endOfLife: 2
    }
  },

  clothing: {
    name: "Clothing",
    subcategories: ["Shirts", "Pants", "Dresses", "Jackets"],
    avgWeight: 0.5,
    avgCarbon: 8.0, // Depends heavily on material
    avgWater: 2000.0, // Cotton is extremely water-intensive
    avgWaste: 0.3,
    carbonBreakdown: {
      material: 75, // Fabric dominates
      manufacturing: 12,
      logistics: 8,
      packaging: 3,
      endOfLife: 2
    }
  },

  footwear: {
    name: "Footwear",
    subcategories: ["Shoes", "Sneakers", "Sandals", "Boots"],
    avgWeight: 0.4,
    avgCarbon: 12.0,
    avgWater: 500.0,
    avgWaste: 0.5,
    carbonBreakdown: {
      material: 70,
      manufacturing: 15,
      logistics: 10,
      packaging: 3,
      endOfLife: 2
    }
  },

  accessories: {
    name: "Accessories",
    subcategories: ["Bags", "Belts", "Watches", "Jewelry"],
    avgWeight: 0.3,
    avgCarbon: 6.0,
    avgWater: 200.0,
    avgWaste: 0.2,
    carbonBreakdown: {
      material: 80,
      manufacturing: 10,
      logistics: 6,
      packaging: 3,
      endOfLife: 1
    }
  },

  homeandkitchen: {
    name: "Home & Kitchen",
    subcategories: ["Cookware", "Dinnerware", "Appliances", "Decor"],
    avgWeight: 2.5,
    avgCarbon: 20.0,
    avgWater: 300.0,
    avgWaste: 1.0,
    carbonBreakdown: {
      material: 60,
      manufacturing: 20,
      logistics: 12,
      packaging: 5,
      endOfLife: 3
    }
  },

  furniture: {
    name: "Furniture",
    subcategories: ["Chairs", "Tables", "Sofas", "Cabinets"],
    avgWeight: 30.0,
    avgCarbon: 60.0, // Shipping large items increases logistics impact
    avgWater: 1000.0,
    avgWaste: 2.0,
    carbonBreakdown: {
      material: 50,
      manufacturing: 20,
      logistics: 20, // Heavier items have higher logistics impact
      packaging: 7,
      endOfLife: 3
    }
  },

  sports: {
    name: "Sports & Outdoors",
    subcategories: ["Equipment", "Apparel", "Footwear"],
    avgWeight: 1.0,
    avgCarbon: 15.0,
    avgWater: 1000.0,
    avgWaste: 0.8,
    carbonBreakdown: {
      material: 70,
      manufacturing: 15,
      logistics: 10,
      packaging: 3,
      endOfLife: 2
    }
  }
};

/**
 * Platform-specific logistics factors
 */
const platformLogistics = {
  amazon: {
    name: "Amazon",
    avgDistanceKm: 650,
    transportSplit: {
      road: 0.7, // 70% by truck
      air: 0.2, // 20% by plane
      lastMile: 0.1 // 10% local delivery
    },
    carbonPerKmPerKg: 0.15 // kg CO₂e per km per kg
  },
  flipkart: {
    name: "Flipkart",
    avgDistanceKm: 520,
    transportSplit: {
      road: 0.8,
      air: 0.1,
      lastMile: 0.1
    },
    carbonPerKmPerKg: 0.15
  },
  meesho: {
    name: "Meesho",
    avgDistanceKm: 480,
    transportSplit: {
      road: 0.85,
      air: 0.05,
      lastMile: 0.1
    },
    carbonPerKmPerKg: 0.15
  }
};

/**
 * End-of-life impact factors (recycling/disposal)
 */
const eolFactors = {
  recyclable: {
    aluminum: 0.95, // 95% emissions reduction if recycled
    steel: 0.85,
    glass: 0.9,
    paper: 0.8
  },
  nonRecyclable: {
    plastic: 0.1, // Only 10% reduction (mostly incineration)
    leather: 0.15,
    complexElectronics: 0.2 // E-waste recovery is limited
  }
};

/**
 * Eco Score calculation weights
 */
const ecoScoreWeights = {
  material: 0.4, // 40%
  energy: 0.25, // 25%
  logistics: 0.2, // 20%
  packaging: 0.1, // 10%
  endOfLife: 0.05 // 5%
};

/**
 * Confidence level calculation
 * Based on data availability and estimation uncertainty
 */
function calculateConfidence(factors) {
  let confidence = 0.95; // Start at 95% (high confidence)

  // Reduce confidence if key data is missing
  if (!factors.weight) confidence -= 0.1;
  if (!factors.material) confidence -= 0.1;
  if (!factors.category) confidence -= 0.05;

  return Math.max(0.5, confidence); // Minimum 50%
}

/**
 * Get category defaults
 */
function getCategoryDefaults(categoryName) {
  const normalized = categoryName
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace("&", "");

  // Try to find in categoryDefaults
  for (const [key, value] of Object.entries(categoryDefaults)) {
    if (key.toLowerCase() === normalized) {
      return value;
    }
  }

  // Fallback to generic electronics if not found
  return categoryDefaults.electronics;
}

/**
 * Get platform logistics
 */
function getPlatformLogistics(platformName) {
  const normalized = platformName.toLowerCase().trim();
  return platformLogistics[normalized] || platformLogistics.amazon;
}

/**
 * Calculate logistics carbon
 */
function calculateLogisticsCarbon(weight, platform, distance) {
  const logistics = getPlatformLogistics(platform);
  const distanceToUse = distance || logistics.avgDistanceKm;

  const carbonFromTransport = weight * distanceToUse * logistics.carbonPerKmPerKg;

  return {
    total: carbonFromTransport,
    breakdown: {
      road: carbonFromTransport * logistics.transportSplit.road * 0.8, // Road is 80% efficient
      air: carbonFromTransport * logistics.transportSplit.air * 2.5, // Air is 2.5x more carbon intensive
      lastMile: carbonFromTransport * logistics.transportSplit.lastMile * 1.2
    }
  };
}

module.exports = {
  categoryDefaults,
  platformLogistics,
  eolFactors,
  ecoScoreWeights,
  calculateConfidence,
  getCategoryDefaults,
  getPlatformLogistics,
  calculateLogisticsCarbon
};
